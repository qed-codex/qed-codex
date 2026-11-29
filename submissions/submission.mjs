import settings from "../site-settings.json" with {type:"json"};
import {appJWT, base64url, digest, Rejection, signClaim, verifyClaim} from "./auth.mjs";
import {route, source, writerSlug} from "../site/record.mjs";

import {sourceAddress} from "../site/submission/fields.mjs";

const repoCap = 50;
const userCap = 10;
const lockRef = "heads/submission-admission-lock";
const encoder = new TextEncoder();
const sourcesByEnvironment = new WeakMap();

async function packageSources(env) {
  const cached = sourcesByEnvironment.get(env);
  if (cached) return cached;
  const response = await env.ASSETS.fetch(new URL("/submission/sources.json", env.ORIGIN));
  const packages = await success(response);
  sourcesByEnvironment.set(env, packages);
  return packages;
}

function codeSpan(value) {
  const text = value.replace(/[\r\n]/g, " ");
  const runs = text.match(/`+/g) || [];
  const fence = "`".repeat(1 + runs.reduce((max, run) => Math.max(max, run.length), 0));
  return fence + " " + text + " " + fence;
}

function description(meta, pkg, path, excerpt, truncated, packages) {
  const label = {wrote:"Original writing", generated:"Model-generated", "other-author":"Previously published"}[meta.origin];
  const truncate = (value, max) => value.length > max ? value.slice(0, max) + "…" : value;
  const declarations = meta.declarations.map(name => "- " + codeSpan(truncate(name, 120))).join("\n");
  const runs = excerpt.match(/~+/g) || [];
  const fence = "~".repeat(1 + runs.reduce((max, run) => Math.max(max, run.length), 2));
  const moduleURL = settings.base_url + route("module", meta.module, pkg);
  const sourceURL = source({packages}, pkg, meta.module);
  return [
    "**Package & module:** " + codeSpan(pkg) + " · " + codeSpan(meta.module),
    "[Module page](<" + moduleURL + ">) · [Pinned Lean source](<" + sourceURL + ">)",
    "**Contributor:** @" + meta.author,
    "**Writer & origin:** " + codeSpan(truncate(meta.writer, 256)) + " · " + label + " · " + meta.license,
    "**Declarations discussed**\n\n" + (declarations || "None listed"),
    "**Ledger path:** " + codeSpan(path),
    "<details open><summary>Submitted Markdown</summary>",
    fence + "markdown\n" + excerpt + "\n" + fence,
    ...(truncated ? ["Excerpt truncated. The ledger file contains the complete submission."] : []),
    "</details>",
  ].join("\n\n");
}

function checkLimits(nodes, userId, moduleKey, writerSlug, counts) {
  for (const {headRefName:ref} of nodes) {
    if (!ref.startsWith("contrib/")) continue;
    const [, , id, module, writerField] = ref.split("/");
    const own = id === String(userId);
    const refSlug = writerField?.replace(/--[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/, "");
    if (own && module === moduleKey && refSlug === writerSlug) {
      throw new Rejection(429, "You already have an open pull request for this module and writer awaiting review.");
    }
    if (own && ++counts.own >= userCap) {
      throw new Rejection(429, "You already have 10 open pull requests awaiting review. Please wait for review before submitting more.");
    }
    if (++counts.total >= repoCap) {
      throw new Rejection(429, "The submission review queue is temporarily full (50 open pull requests). Please try again after review.");
    }
  }
}

// Check large blobs without allocating a UTF-16 copy of the whole Markdown document.
// The leading byte determines the length and the two boundary bytes exclude overlong
// forms, surrogate code points and values above U+10FFFF (RFC 3629).
function validUtf8(bytes) {
  for (let i=0; i<bytes.length;) {
    const lead = bytes[i++];
    if (lead < 0x80) continue;
    const next = bytes[i++];
    if (lead < 0xc2 || lead > 0xf4 || next >>> 6 !== 2) return false;
    if (lead < 0xe0) continue;
    if (bytes[i++] >>> 6 !== 2) return false;
    if ((lead === 0xe0 && next < 0xa0) || (lead === 0xed && next > 0x9f)) return false;
    if (lead < 0xf0) continue;
    if (bytes[i++] >>> 6 !== 2 || (lead === 0xf0 && next < 0x90) || (lead === 0xf4 && next > 0x8f)) return false;
  }
  return true;
}

const directLimit = 32 * 1024;
const excerptBytes = 8192;
function readMarkdown(bytes) {
  const large = bytes.length > directLimit;
  if (large && !validUtf8(bytes)) throw new Rejection(400,"Invalid UTF-8.");
  let text;
  try {
    text = new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(
      large ? bytes.subarray(0,excerptBytes) : bytes, {stream:large});
  } catch { throw new Rejection(400,"Invalid UTF-8."); }
  // A note can begin with more whitespace than fits in the excerpt.
  if (bytes.includes(13) || (!/\S/.test(text) && (!large || !/\S/.test(new TextDecoder().decode(bytes))))) {
    throw new Rejection(400,"Invalid note.");
  }
  return {text, excerpt:text.slice(0,excerptBytes), truncated:large || text.length>excerptBytes};
}

export async function noteFrom(fields, bytes, user, env) {
  const {pkg, module, writer, origin} = fields;
  const markdown = readMarkdown(bytes);
  // Resolve both the path and package pin from the trusted build.
  const pin = fields.pin;
  if (typeof pkg !== "string" || typeof module !== "string" || !/^[0-9a-f]{40}$/.test(pin)) {
    throw new Rejection(400, "Unknown module or source revision.");
  }
  if (!["wrote","generated","other-author"].includes(origin) || fields.rights !== true ||
      typeof writer !== "string" || writer !== writer.trim() || /[\p{C}\p{Zl}\p{Zp}]/u.test(writer)) throw new Rejection(400, "Invalid note.");
  if (fields.login !== user.login) throw new Rejection(400, "Use the signed-in GitHub login for this preview.");
  const slug = writerSlug(writer);
  if (!slug || encoder.encode(slug).length > 210) throw new Rejection(400, "Invalid writer.");
  const path = `packages/${pkg}/informalizations/${module}/${user.login}--${slug}.md`;
  const declarations = fields.declarations ?? [];
  if (!Array.isArray(declarations) || declarations.length > 64 ||
      !declarations.every(name => typeof name === "string" && name.trim() === name && name.length > 0)) {
    throw new Rejection(400, "Invalid declaration list.");
  }
  const hash = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify([pkg,module,pin])));
  const fingerprint = base64url(hash);
  const [packages, shard] = await Promise.all([packageSources(env),
    env.ASSETS.fetch(new URL("/submission/modules/" + new Uint8Array(hash)[0] + ".txt", env.ORIGIN))]);
  if (!Object.hasOwn(packages,pkg) || packages[pkg].commit !== pin) throw new Rejection(400, "Unknown package revision.");
  if (!shard.ok || !(await shard.text()).includes("\n" + fingerprint + "\n")) {
    throw new Rejection(400, "Unknown module or source revision. Reload the module page.");
  }
  const meta = {module,declarations,author:user.login,writer,origin,source_commit:pin,license:"CC-BY-4.0"};
  if (origin === "other-author") {
    const {license, source, license_source, copyright, notice = "", changes} = fields;
    if (!["CC-BY-4.0","CC0-1.0","Apache-2.0","MIT"].includes(license) ||
        !sourceAddress(source) || !sourceAddress(license_source) || typeof notice !== "string" ||
        ![copyright, changes].every(text => typeof text === "string" && text.trim())) {
      throw new Rejection(400, "Enter the published source, licence, copyright and changes.");
    }
    Object.assign(meta, {license, source, license_source, copyright, notice, changes});
  }
  const prefix = "---\n" + Object.entries(meta).map(([k,v]) => k + ": " + JSON.stringify(v)).join("\n") + "\n---\n\n";
  const front = encoder.encode(prefix);
  const size = front.length + bytes.length + 1;
  if (size > 256000) throw new Rejection(413,"Note exceeds the size limit.");
  const note = {path, size, pkg, module, slug, description:description(meta,pkg,path,markdown.excerpt,markdown.truncated,packages)};
  if (size <= directLimit) return {...note, content:prefix + markdown.text + "\n"};
  // The blob API accepts base64. Reuse the original UTF-8 instead of serializing a large Unicode tree entry.
  const file = new Uint8Array(size);
  file.set(front);
  file.set(bytes,front.length);
  file[size-1] = 10;
  return {...note, base64:file.toBase64()};
}

async function api(send, url, token, method = "GET", body) {
  return send("https://api.github.com" + url, {method,redirect:"manual",
    headers:{Authorization:"Bearer " + token, Accept:"application/vnd.github+json",
      "Content-Type":"application/json","User-Agent":"qed-submissions"},
    body:typeof body === "string" ? body : JSON.stringify(body)});
}

async function success(response) {
  if (!response.ok) throw new Rejection(503, "GitHub could not complete the submission.");
  return response.json();
}

// Cache only a short-lived, single-repository installation grant. Refresh before expiry.
// Request-dependent values (including privacy, branch tips, and PR counts) stay live.
const grants = new WeakMap();

async function installationGrant(env, send) {
  const cached = grants.get(env);
  if (cached && cached.expires > Date.now() + 60_000) return cached;
  const repoId = Number(env.REPO_ID);
  if (!Number.isSafeInteger(repoId) || repoId <= 0 || !/^[1-9]\d*$/.test(env.INSTALLATION_ID)) throw new Error("Invalid installation");
  const installation = await success(await api(send, "/app/installations/" + env.INSTALLATION_ID + "/access_tokens",
    await appJWT(env), "POST", {repository_ids:[repoId],permissions:{contents:"write",pull_requests:"write"}}));
  const grant = {token:installation.token, expires:Date.parse(installation.expires_at)};
  grants.set(env, grant);
  return grant;
}

async function submissionRepository(env, send) {
  if (!env.REPO_NODE_ID) throw new Error("Missing repository node ID");
  const grant = await installationGrant(env, send);
  const graph = async (query, variables) => {
    const response = await api(send, "/graphql", grant.token, "POST", {query, variables});
    if (response.status === 401) grants.delete(env);
    const result = await success(response);
    if (result.errors || !result.data?.node) throw new Rejection(503, "Cannot verify the submission repository.");
    return result.data.node;
  };
  // Identity and REST routing live with the restricted grant. Privacy and main's tip can change.
  const known = grant.repository;
  const repo = await graph(`query($id:ID!) { node(id:$id) { ... on Repository {
    ${known ? "" : "databaseId"} nameWithOwner isPrivate ref(qualifiedName:"refs/heads/main") { target { ... on Commit { oid tree { oid } } } }
  } } }`, {id:env.REPO_NODE_ID});
  const identity = known && known.name === repo.nameWithOwner ? known :
    {id:known?.id ?? repo.databaseId, name:repo.nameWithOwner, nodeId:env.REPO_NODE_ID};
  if (identity.id !== Number(env.REPO_ID) || repo.isPrivate !== (env.ORIGIN !== settings.base_url) ||
      (!repo.isPrivate && "https://github.com/" + identity.name !== settings.repository)) {
    throw new Rejection(403, "Unexpected submission repository.");
  }
  grant.repository = identity;
  const call = async (path, method, body) => {
    const response = await api(send, "/repos/" + identity.name + path, grant.token, method, body);
    if (response.status === 401 || response.status === 301) grants.delete(env);
    return response;
  };
  return {parent:repo.ref.target, call, graph, nodeId:identity.nodeId};
}

function writeTree(repo, note) {
  return repo.call("/git/trees","POST",{base_tree:repo.parent.tree.oid,
    tree:[{path:note.path,mode:"100644",type:"blob",...(note.blob ? {sha:note.blob} : {content:note.content})}]}).then(success);
}

export async function submitNote(env, user, note, send, context) {
  const repo = await submissionRepository(env,send);
  if (note.size <= directLimit) return openSubmission(env,user,note,repo,context);
  // Preparing an immutable blob reserves no ref. Bind its ledger path, PR description and authorship.
  // Base64 contains no JSON delimiters or escapes.
  const blob = await success(await repo.call("/git/blobs","POST",'{"encoding":"base64","content":"' + note.base64 + '"}'));
  if (!/^[0-9a-f]{40}$/.test(blob.sha)) throw new Rejection(503,"Invalid submission blob.");
  const {pkg,module,slug,path,description} = note;
  const ticket = await signClaim(env,"prepared-blob",{repo:env.REPO_ID,uid:user.id,login:user.login,
    blob:blob.sha,pkg,module,slug,path,descriptionHash:await digest(description)},300);
  return {ticket,description};
}

export async function finishNote(env, user, receipt, send, context) {
  if (typeof receipt.ticket !== "string" || typeof receipt.description !== "string") {
    throw new Rejection(400,"Invalid submission receipt.");
  }
  const note = await verifyClaim(env,"prepared-blob",receipt.ticket);
  if (note.repo !== env.REPO_ID || note.uid !== user.id || note.login !== user.login ||
      note.descriptionHash !== await digest(receipt.description)) throw new Rejection(403,"Invalid submission receipt.");
  const repo = await submissionRepository(env,send);
  return openSubmission(env,user,{...note,description:receipt.description},repo,context);
}

async function openSubmission(env, user, note, repo, context) {
  const {parent, call, graph, nodeId} = repo;
  const sha = parent.oid;
  // Project only ref names. REST pull objects also include bodies and nested repositories.
  async function listOpen(after = null, first = 100) {
    const query = `query($id:ID!, $after:String, $first:Int!) {
      node(id:$id) { ... on Repository {
        pullRequests(states:OPEN, first:$first, after:$after, orderBy:{field:CREATED_AT,direction:DESC}) {
          nodes {number headRefName} pageInfo {hasNextPage endCursor}
        }
      } }
    }`;
    return (await graph(query, {id:nodeId,after,first})).pullRequests;
  }
  async function checkAdmission() {
    const moduleKey = await digest(note.pkg + "/" + note.module);
    const counts = {total:0, own:0};
    let cursor = null;
    for (let page = 1; ; page++) {
      const {nodes, pageInfo} = await listOpen(cursor);
      checkLimits(nodes, user.id, moduleKey, note.slug, counts);
      if (!pageInfo.hasNextPage) return moduleKey;
      if (page >= 2 || !pageInfo.endCursor) throw new Rejection(503, "Cannot verify all open submissions.");
      cursor = pageInfo.endCursor;
    }
  }

  async function unlock() {
    if (!(await call("/git/refs/" + lockRef,"DELETE")).ok) throw new Rejection(503,"Admission lock needs reconciliation.");
  }
  const acquire = await call("/git/refs","POST",{ref:"refs/" + lockRef,sha});
  if (acquire.status === 422 || acquire.status === 409) throw new Rejection(409,"Submission admission is busy.");
  await success(acquire);
  let release = true;
  try {
    // GitHub creates the immutable blob inside the tree request. Only admitted notes get a branch.
    const [moduleKey, tree] = await Promise.all([checkAdmission(), writeTree(repo,note)]);
    if (tree.sha === parent.tree.oid) throw new Rejection(409, "This note is already on main.");
    const commit = await success(await call("/git/commits","POST",{message:"Submit informalization for " + note.module,
      author:{name:user.login,email:`${user.id}+${user.login}@users.noreply.github.com`},parents:[sha],tree:tree.sha}));
    // Keep room in each ref component for a full UTF-8 writer slug and a UUID.
    const branch = `contrib/${user.login}/${user.id}/${moduleKey}/${note.slug}--${crypto.randomUUID()}/${commit.sha}`;
    await success(await call("/git/refs","POST",{ref:"refs/heads/" + branch,sha:commit.sha}));
    release = false;
    const pull = await success(await call("/pulls","POST",{title:"Informalization for " + note.module,
      base:"main",head:branch,body:note.description,maintainer_can_modify:false}));
    // Keep admission locked until the new PR is visible to the next submitter.
    async function reconcile() {
      const matches = page => page.nodes.some(p => p.number === pull.number && p.headRefName === branch);
      if (!matches(await listOpen(null,1)) && !matches(await listOpen())) throw new Rejection(503,"PR needs reconciliation.");
      await unlock();
    }
    if (context) context.waitUntil(reconcile());
    else await reconcile();
    return {number:pull.number,url:pull.html_url};
  } finally {
    if (release) await unlock();
  }
}
