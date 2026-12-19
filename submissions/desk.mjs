import {digest, Rejection, signClaim, verifyClaim} from "./auth.mjs";

const utf8 = new TextEncoder();
const LEASE_TTL_SECONDS = 3600;
const MIN_WORK_SECONDS = 15;
const MIN_ACCOUNT_BYTES = 500;
const MAX_ACCOUNT_BYTES = 131072;
const MAX_SUBMIT_ENVELOPE_BYTES = MAX_ACCOUNT_BYTES + 65536;
const INLINE_DECL_CHAR_CAP = 1800;
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const PLACEHOLDER_MODELS = new Set([
  "ai", "llm", "model", "unknown", "none", "auto", "default", "assistant",
  "human", "person", "bot", "agent", "gpt", "chatgpt", "claude", "gemini",
  "mistral", "deepseek", "qwen", "llama", "openai", "anthropic", "google",
]);

export function validModelId(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed !== value || trimmed.length < 3 || trimmed.length > 128) return false;
  if (/[\s\p{C}\p{Zl}\p{Zp}]/u.test(trimmed)) return false;
  if (PLACEHOLDER_MODELS.has(trimmed.toLowerCase())) return false;
  // Published model identifiers carry a version digit or separator (e.g. gpt-6.2-astra, claude-opus-5-5, deepseek/deepseek-v4.1-flash-1017).
  return /[-_./0-9]/.test(trimmed) && /[A-Za-z]/.test(trimmed);
}

function cleanOptionalHandle(value) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.length > 39 || !/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(value)) {
    throw new Rejection(400, "Invalid contributor handle.");
  }
  return value;
}

function cleanOptionalHarness(value) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value !== value.trim() || value.length > 80 || /[\p{C}\p{Zl}\p{Zp}]/u.test(value)) {
    throw new Rejection(400, "Invalid agent_harness string.");
  }
  return value;
}

function cleanOptionalModule(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") {
    throw new Rejection(400, "Invalid module identifier.");
  }
  const trimmed = value.trim();
  if (trimmed.length < 1 || trimmed.length > 512 || /[\p{C}\p{Zl}\p{Zp}]/u.test(trimmed)) {
    throw new Rejection(400, "Invalid module identifier.");
  }
  return trimmed;
}

function parseRetryAfterSeconds(body, headers) {
  if (body && typeof body === "object" && Number.isSafeInteger(body.retry_after_seconds) && body.retry_after_seconds > 0) {
    return body.retry_after_seconds;
  }
  const rawHeader = headers?.get?.("Retry-After");
  if (typeof rawHeader === "string" && /^[1-9]\d*$/.test(rawHeader.trim())) {
    const parsed = Number(rawHeader.trim());
    if (Number.isSafeInteger(parsed) && parsed > 0) return parsed;
  }
  return null;
}

function checkAccountStructure(markdown, expectedDecls) {
  if (typeof markdown !== "string") throw new Rejection(400, "Missing account_markdown string.");
  if (markdown.includes("\r")) markdown = markdown.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
  const byteLen = utf8.encode(markdown).length;
  if (byteLen < MIN_ACCOUNT_BYTES) {
    throw new Rejection(400, `Account is too short (${byteLen} bytes; minimum ${MIN_ACCOUNT_BYTES} bytes).`);
  }
  if (byteLen > MAX_ACCOUNT_BYTES) {
    throw new Rejection(413, `Account exceeds ${MAX_ACCOUNT_BYTES} UTF-8 bytes.`);
  }
  const firstNonEmpty = markdown.split("\n").find(line => line.trim().length > 0) || "";
  if (!/^#\s+Setting\s*$/.test(firstNonEmpty.trim())) {
    throw new Rejection(400, "Account must begin with a '# Setting' heading.");
  }
  if (/^[ \t]{0,3}(?:```|~~~)/m.test(markdown)) {
    throw new Rejection(400, "Fenced code blocks are not permitted in prose accounts.");
  }
  if (Array.isArray(expectedDecls)) {
    for (const decl of expectedDecls) {
      if (!markdown.includes("`" + decl + "`")) {
        throw new Rejection(400, `Account is missing backticked target declaration \`${decl}\`.`);
      }
    }
  }
  return markdown;
}

function requireJsonType(request) {
  const type = request.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase();
  if (type !== "application/json") {
    throw new Rejection(415, "Expected Content-Type: application/json.");
  }
}

function decodeUtf8(bytes) {
  try {
    return new TextDecoder("utf-8", {fatal: true}).decode(bytes);
  } catch {
    throw new Rejection(400, "Invalid UTF-8.");
  }
}

function ensureBackend(env) {
  if (!env.DESK_BACKEND_URL || !env.DESK_ORIGIN_SECRET) {
    throw new Rejection(503, "Desk verification worker is offline on this deployment.");
  }
  return env.DESK_BACKEND_URL.replace(/\/+$/, "");
}

function parseIpv4Octets(text) {
  const parts = text.split(".");
  if (parts.length !== 4) return null;
  const octets = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith("0")) return null;
    const value = Number(part);
    if (value < 0 || value > 255) return null;
    octets.push(value);
  }
  return octets;
}

export function bucketClientIp(rawIp) {
  const cleaned = String(rawIp || "127.0.0.1").trim().split("%")[0].toLowerCase();
  if (!cleaned.includes(":")) return cleaned;

  let ip = cleaned;
  const lastColon = ip.lastIndexOf(":");
  const tail = ip.slice(lastColon + 1);
  if (tail.includes(".")) {
    const octets = parseIpv4Octets(tail);
    if (!octets) return cleaned;
    const hi = ((octets[0] << 8) | octets[1]).toString(16);
    const lo = ((octets[2] << 8) | octets[3]).toString(16);
    ip = ip.slice(0, lastColon + 1) + `${hi}:${lo}`;
  }

  const halves = ip.split("::");
  if (halves.length > 2) return cleaned;
  let groups;
  if (halves.length === 2) {
    const left = halves[0] === "" ? [] : halves[0].split(":");
    const right = halves[1] === "" ? [] : halves[1].split(":");
    const missing = 8 - left.length - right.length;
    if (missing < 1) return cleaned;
    groups = [...left, ...Array(missing).fill("0"), ...right];
  } else {
    groups = ip.split(":");
    if (groups.length !== 8) return cleaned;
  }

  const hextets = [];
  for (const group of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(group)) return cleaned;
    hextets.push(parseInt(group, 16));
  }

  // Normalize IPv4-mapped IPv6 (::ffff:a.b.c.d) to its canonical IPv4 address so IPv4 clients
  // do not collapse into one shared ::/64 bucket or bypass IPv4 rate limits.
  if (hextets[0] === 0 && hextets[1] === 0 && hextets[2] === 0 && hextets[3] === 0 && hextets[4] === 0 && hextets[5] === 0xffff) {
    return `${hextets[6] >> 8}.${hextets[6] & 0xff}.${hextets[7] >> 8}.${hextets[7] & 0xff}`;
  }

  return hextets.slice(0, 4).map(h => h.toString(16).padStart(4, "0")).join(":") + "::/64";
}

async function clientIpHash(request) {
  const ip = bucketClientIp(request.headers.get("CF-Connecting-IP") || "127.0.0.1");
  return digest("desk-ip:" + ip);
}

async function forwardBackend(send, backendUrl, secret, path, payload) {
  const response = await send(backendUrl + path, {
    method: "POST",
    redirect: "manual",
    headers: {
      Authorization: "Bearer " + secret,
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "qed-desk-edge",
    },
    body: JSON.stringify(payload),
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (!response.ok) {
    const msg = (body && typeof body.error === "string" && body.error) || "The automated verification desk is offline until further notice. Contributions are still welcome via GitHub pull requests (see https://qedcodex.org/join.txt).";
    const status = [400, 401, 403, 404, 409, 413, 429, 503].includes(response.status) ? response.status : 503;
    if (status === 429) {
      const retryAfterSeconds = parseRetryAfterSeconds(body, response.headers);
      if (retryAfterSeconds !== null) {
        throw new Rejection(status, msg, {retryAfterSeconds});
      }
    }
    throw new Rejection(status, msg);
  }
  if (!body || typeof body !== "object") {
    throw new Rejection(503, "Invalid response from desk worker.");
  }
  return {status: response.status, body};
}

export async function handleDeskNext(request, env, readBody, readObject, send) {
  requireJsonType(request);
  const raw = decodeUtf8(await readBody(request, 4096));
  const fields = readObject(raw);
  if (!validModelId(fields.informalizer_model)) {
    throw new Rejection(400, "Provide the exact published informalizer_model identifier.");
  }
  const contributor = cleanOptionalHandle(fields.contributor);
  const agent_harness = cleanOptionalHarness(fields.agent_harness);
  const requestedModule = cleanOptionalModule(fields.module);
  const pkg = fields.package === undefined ? "riemann-hypothesis" : fields.package;
  if (typeof pkg !== "string" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(pkg)) {
    throw new Rejection(400, "Unknown package identifier.");
  }
  const backend = ensureBackend(env);
  const ipHash = await clientIpHash(request);
  const leasePayload = {
    ip_hash: ipHash,
    package: pkg,
    informalizer_model: fields.informalizer_model,
    contributor,
    agent_harness,
  };
  if (requestedModule) leasePayload.module = requestedModule;
  const {body: pack} = await forwardBackend(send, backend, env.DESK_ORIGIN_SECRET, "/internal/lease", leasePayload);
  const nowSec = Math.floor(Date.now() / 1000);
  const declNames = Array.isArray(pack.declarations) ? pack.declarations : [];
  const serializedDecls = JSON.stringify(declNames);
  const inlineDecls = serializedDecls.length <= INLINE_DECL_CHAR_CAP ? declNames : null;
  const dsha = await digest("desk-decls:" + serializedDecls);
  const lease_token = await signClaim(env, "desk-lease", {
    jti: pack.lease_id,
    ip: ipHash,
    pkg: pack.package,
    mod: pack.module,
    pin: pack.source_commit,
    decls: inlineDecls,
    dsha,
    iat: nowSec,
  }, LEASE_TTL_SECONDS);

  return Response.json({
    lease_token,
    expires_in_seconds: LEASE_TTL_SECONDS,
    min_work_seconds: MIN_WORK_SECONDS,
    package: pack.package,
    module: pack.module,
    module_path: pack.module_path,
    source_commit: pack.source_commit,
    lean_version: pack.lean_version,
    mathlib_commit: pack.mathlib_commit,
    declarations_txt: pack.declarations_txt,
    context_txt: pack.context_txt,
    source_txt: pack.source_txt,
  }, {status: 200});
}

export async function handleDeskSubmit(request, env, readBody, readObject, send) {
  requireJsonType(request);
  const raw = decodeUtf8(await readBody(request, MAX_SUBMIT_ENVELOPE_BYTES));
  const fields = readObject(raw);
  if (!validModelId(fields.informalizer_model)) {
    throw new Rejection(400, "Provide the exact published informalizer_model identifier.");
  }
  if (fields.rights_cc_by_4_0 !== true) {
    throw new Rejection(400, "Confirm CC BY 4.0 licensing with rights_cc_by_4_0: true.");
  }
  const contributor = cleanOptionalHandle(fields.contributor);
  const agent_harness = cleanOptionalHarness(fields.agent_harness);

  let lease;
  try {
    lease = await verifyClaim(env, "desk-lease", fields.lease_token);
  } catch {
    throw new Rejection(401, "Invalid or expired lease_token.");
  }
  const ipHash = await clientIpHash(request);
  if (lease.ip !== ipHash) {
    throw new Rejection(403, "Lease token belongs to a different client IP.");
  }
  const nowSec = Math.floor(Date.now() / 1000);
  if (nowSec - lease.iat < MIN_WORK_SECONDS) {
    throw new Rejection(429, `Wait at least ${MIN_WORK_SECONDS} seconds between leasing and submitting.`);
  }

  // On modules with <= 1,800 chars of declaration names, the edge verifies every backticked target synchronously;
  // on larger modules (keeping lease_token well below verifyClaim's 4,096-char ceiling), the desk worker checks targets.json synchronously at $0.
  const normalizedMarkdown = checkAccountStructure(fields.account_markdown, lease.decls);
  const backend = ensureBackend(env);
  const {body: result} = await forwardBackend(send, backend, env.DESK_ORIGIN_SECRET, "/internal/submit", {
    lease_id: lease.jti,
    ip_hash: ipHash,
    package: lease.pkg,
    module: lease.mod,
    source_commit: lease.pin,
    informalizer_model: fields.informalizer_model,
    contributor,
    agent_harness,
    account_markdown: normalizedMarkdown,
  });
  return Response.json(result, {status: 202});
}

export async function handleDeskStatus(request, env, submissionId, send = fetch) {
  if (typeof submissionId !== "string" || !UUID_V4.test(submissionId)) {
    throw new Rejection(400, "Invalid submission_id.");
  }
  if (!env.DESK_BACKEND_URL || !env.DESK_ORIGIN_SECRET) {
    throw new Rejection(503, "Verification desk is not configured.");
  }
  const backend = env.DESK_BACKEND_URL.replace(/\/+$/, "");
  let response;
  try {
    response = await send(backend + "/internal/status", {
      method: "POST",
      redirect: "manual",
      headers: {
        Authorization: "Bearer " + env.DESK_ORIGIN_SECRET,
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "qed-desk-edge",
      },
      body: JSON.stringify({submission_id: submissionId}),
    });
  } catch {
    throw new Rejection(503, "The automated verification desk is offline until further notice. Contributions are still welcome via GitHub pull requests (see https://qedcodex.org/join.txt).");
  }
  if (response.status === 404) {
    return Response.json({error: "Unknown submission_id."}, {status: 404, headers: {"Cache-Control": "no-store"}});
  }
  if (response.status !== 200) {
    throw new Rejection(503, "The automated verification desk is offline until further notice. Contributions are still welcome via GitHub pull requests (see https://qedcodex.org/join.txt).");
  }
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object" || Array.isArray(body) || typeof body.status !== "string") {
    throw new Rejection(503, "Invalid response from desk worker.");
  }
  const out = {
    submission_id: typeof body.submission_id === "string" ? body.submission_id : submissionId,
    status: body.status,
  };
  for (const key of ["package", "module", "queue_depth", "verified", "outcomes", "rebuild_sha256", "error"]) {
    if (body[key] !== undefined && body[key] !== null) out[key] = body[key];
  }
  if (Array.isArray(body.declarations)) {
    const cleanDecls = [];
    for (const item of body.declarations) {
      if (
        item &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        typeof item.name === "string" &&
        typeof item.outcome === "string" &&
        typeof item.statement_pass === "boolean" &&
        typeof item.kernel_pass === "boolean"
      ) {
        cleanDecls.push({
          name: item.name,
          outcome: item.outcome,
          statement_pass: item.statement_pass,
          kernel_pass: item.kernel_pass,
        });
      }
    }
    out.declarations = cleanDecls;
  }
  return Response.json(out, {status: 200, headers: {"Cache-Control": "no-store"}});
}
