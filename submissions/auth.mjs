const utf8 = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);

export function base64url(bytes) {
  const arr = new Uint8Array(bytes);
  let bin = "";
  for (let i = 0; i < arr.length; i += 8192) {
    bin += String.fromCharCode(...arr.subarray(i, i + 8192));
  }
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function decode(value) {
  return Uint8Array.from(atob(value.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0));
}

const json64 = value => base64url(utf8.encode(JSON.stringify(value)));
export const digest = async value => base64url(await crypto.subtle.digest("SHA-256", utf8.encode(value)));

export class Rejection extends Error {
  constructor(status, message, options = {}) {
    super(message);
    this.status = status;
    if (Number.isSafeInteger(options.retryAfterSeconds) && options.retryAfterSeconds > 0) {
      this.retryAfterSeconds = options.retryAfterSeconds;
    }
  }
}

// Keep only the most recent key for each purpose. A binding change imports a new key.
function cachedImport(load) {
  let previous, key;
  return async secret => {
    if (key && previous === secret) return key;
    const imported = await load(secret);
    previous = secret;
    key = imported;
    return key;
  };
}

const cookieKey = cachedImport(async secret => {
  const bytes = decode(secret);
  if (bytes.length !== 32) throw new Error("Invalid cookie key");
  return crypto.subtle.importKey("raw", bytes, {name:"HMAC", hash:"SHA-256"}, false, ["sign", "verify"]);
});

export async function signClaim(env, purpose, data, seconds) {
  const body = json64({purpose, aud:env.ORIGIN, exp:now() + seconds, data});
  const mac = await crypto.subtle.sign("HMAC", await cookieKey(env.COOKIE_KEY), utf8.encode(body));
  return body + "." + base64url(mac);
}

export async function setCookie(env, purpose, data, seconds) {
  return cookie(purpose, await signClaim(env,purpose,data,seconds), seconds);
}

export function cookie(purpose, value, seconds) {
  return `__Host-qed-${purpose}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${seconds}`;
}

export async function readCookie(request, env, purpose) {
  const prefix = "__Host-qed-" + purpose + "=";
  const entries = (request.headers.get("Cookie") || "").split(";").map(x => x.trim()).filter(x => x.startsWith(prefix));
  return verifyClaim(env, purpose, entries.length === 1 ? entries[0].slice(prefix.length) : "");
}

export async function verifyClaim(env, purpose, encoded) {
  if (typeof encoded === "string" && encoded.length <= 4096 && /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(encoded)) {
    const [body, signature] = encoded.split(".");
    if (await crypto.subtle.verify("HMAC", await cookieKey(env.COOKIE_KEY), decode(signature), utf8.encode(body))) {
      const claim = JSON.parse(new TextDecoder().decode(decode(body)));
      if (claim.purpose === purpose && claim.aud === env.ORIGIN && claim.exp > now()) return claim.data;
    }
  }
  throw new Rejection(401, "Sign in again.");
}

const alg = {name:"RSASSA-PKCS1-v1_5", hash:"SHA-256"};
const rsaKey = cachedImport(secret => crypto.subtle.importKey("pkcs8", decode(secret), alg, false, ["sign"]));

export async function appJWT(env) {
  const key = await rsaKey(env.APP_PKCS8);
  const body = json64({alg:"RS256",typ:"JWT"}) + "." + json64({iss:env.CLIENT_ID,iat:now()-60,exp:now()+480});
  return body + "." + base64url(await crypto.subtle.sign(alg, key, utf8.encode(body)));
}

function redirect(location) {
  return new Response(null, {status:303, headers:{Location:location}});
}

export async function login(env, request) {
  const params = new URL(request.url).searchParams;
  const pkg = params.get("pkg"), path = params.get("p");
  if (!pkg || pkg.length > 100 || !path || path.length > 600) throw new Rejection(400, "Open sign-in from a module.");
  const state = base64url(crypto.getRandomValues(new Uint8Array(24)));
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
  const url = new URL("https://github.com/login/oauth/authorize");
  url.search = new URLSearchParams({client_id:env.CLIENT_ID, redirect_uri:env.ORIGIN + "/api/callback",
    state, code_challenge:await digest(verifier), code_challenge_method:"S256"});
  const res = redirect(url.href);
  res.headers.append("Set-Cookie", await setCookie(env, "oauth", {state, verifier, pkg, path}, 300));
  return res;
}

export async function callback(request, env, send) {
  const params = new URL(request.url).searchParams;
  const flow = await readCookie(request, env, "oauth");
  if (flow.state !== params.get("state") || !params.get("code")) throw new Rejection(403, "Sign-in state mismatch.");
  const token = await send("https://github.com/login/oauth/access_token", {method:"POST", redirect:"manual",
    headers:{Accept:"application/json","Content-Type":"application/json"},
    body:JSON.stringify({client_id:env.CLIENT_ID,client_secret:env.CLIENT_SECRET,code:params.get("code"),
      redirect_uri:env.ORIGIN + "/api/callback",code_verifier:flow.verifier})});
  const credentials = token.ok && await token.json();
  if (!credentials.access_token) throw new Rejection(401, "Sign in again.");
  const response = await send("https://api.github.com/user", {redirect:"manual",
    headers:{Authorization:"Bearer " + credentials.access_token, "User-Agent":"qed-submissions"}});
  const user = response.ok && await response.json();
  if (user.type !== "User" || !Number.isSafeInteger(user.id) || user.id <= 0 ||
      typeof user.login !== "string" || user.login.length > 39 || !/^[a-z\d]+(?:-[a-z\d]+)*$/i.test(user.login)) {
    throw new Rejection(401, "Sign in again.");
  }
  const result = redirect(env.ORIGIN + "/m/?" + new URLSearchParams({pkg:flow.pkg,p:flow.path}) +
    "#contribute=" + encodeURIComponent(user.login));
  result.headers.append("Set-Cookie", cookie("oauth", "", 0));
  result.headers.append("Set-Cookie", await setCookie(env, "session", {id:user.id,login:user.login}, 1800));
  return result;
}
