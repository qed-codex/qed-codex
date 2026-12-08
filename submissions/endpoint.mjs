import settings from "../site-settings.json" with {type:"json"};
import {login, callback, readCookie, Rejection} from "./auth.mjs";
import {noteFrom, submitNote, finishNote} from "./submission.mjs";
import {handleDeskNext, handleDeskStatus, handleDeskSubmit} from "./desk.mjs";

async function readBody(request, limit) {
  if (request.headers.has("Content-Encoding")) throw new Rejection(415, "Expected an uncompressed request.");
  const length = request.headers.get("Content-Length");
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > limit)) throw new Rejection(413, "Request too large.");
  if (!request.body) throw new Rejection(400, "Missing body.");
  if (length !== null) {
    const bytes = new Uint8Array(await request.arrayBuffer());
    if (bytes.length > limit) throw new Rejection(413, "Request too large.");
    return bytes;
  }
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new Rejection(413, "Request too large.");
    }
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}

function readObject(text) {
  try {
    const fields = JSON.parse(text);
    if (fields && typeof fields === "object" && !Array.isArray(fields)) return fields;
  } catch {}
  throw new Rejection(400, "Invalid submission fields.");
}

export async function dispatch(request, env, send = fetch, context) {
  try {
    const url = new URL(request.url);
    if (url.origin !== env.ORIGIN) throw new Rejection(403, "Unknown origin.");
    if (url.pathname === "/api/login" && request.method === "GET") {
      if (url.search === "?session=1") {
        const {login:handle} = await readCookie(request, env, "session");
        return Response.json({login:handle});
      }
      return await login(env, request);
    }
    if (url.pathname === "/api/callback" && request.method === "GET") return await callback(request, env, send);
    if (url.pathname === "/desk/next") {
      if (request.method !== "POST") throw new Rejection(405, "Unexpected method.");
      return await handleDeskNext(request, env, readBody, readObject, send);
    }
    if (url.pathname === "/desk/submit") {
      if (request.method !== "POST") throw new Rejection(405, "Unexpected method.");
      return await handleDeskSubmit(request, env, readBody, readObject, send);
    }
    if (url.pathname.startsWith("/desk/status/")) {
      if (request.method !== "GET") throw new Rejection(405, "Unexpected method.");
      if (url.search) throw new Rejection(400, "Unexpected query string.");
      const submissionId = url.pathname.slice("/desk/status/".length);
      if (!submissionId || submissionId.includes("/")) throw new Rejection(400, "Invalid submission_id.");
      return await handleDeskStatus(request, env, submissionId, send);
    }
    if (url.pathname !== "/api/submit" || request.method !== "POST") throw new Rejection(405, "Unexpected method.");
    if (request.headers.get("Origin") !== env.ORIGIN || request.headers.get("Sec-Fetch-Site") !== "same-origin") {
      throw new Rejection(403, "Submission must come from this page.");
    }
    const user = await readCookie(request, env, "session");
    const allowed = (env.ALLOWED_USER_IDS || "").split(",").map(id => id.trim());
    const publicTrialComplete = env.ORIGIN === settings.base_url && env.ALLOWED_USER_IDS === "*";
    if (!publicTrialComplete && !(allowed.every(id => /^[1-9][0-9]*$/.test(id)) && allowed.includes(String(user.id)))) {
      throw new Rejection(403, "Submissions are restricted during the trial.");
    }
    if (url.search) throw new Rejection(400, "Reload the module page to submit.");
    const type = request.headers.get("Content-Type")?.split(";")[0];
    if (type === "application/json") {
      const receipt = readObject(new TextDecoder().decode(await readBody(request, 96 * 1024)));
      return Response.json(await finishNote(env,user,receipt,send,context), {status:201});
    }
    if (type !== "application/x-qed-note") {
      throw new Rejection(415, "Expected a Markdown submission.");
    }
    const packet = await readBody(request, 256000 + 8192);
    const split = packet.indexOf(10);
    if (split < 0) throw new Rejection(400, "Missing submission fields.");
    const fields = readObject(new TextDecoder().decode(packet.subarray(0,split)));
    const note = await noteFrom(fields, packet.subarray(split + 1), user, env);
    const result = await submitNote(env,user,note,send,context);
    return Response.json(result,{status:result.ticket ? 202 : 201});
  } catch (error) {
    if (error instanceof Rejection) {
      const payload = {error: error.message};
      const init = {status: error.status};
      if (error.status === 429 && Number.isSafeInteger(error.retryAfterSeconds) && error.retryAfterSeconds > 0) {
        payload.retry_after_seconds = error.retryAfterSeconds;
        init.headers = {"Retry-After": String(error.retryAfterSeconds)};
      }
      return Response.json(payload, init);
    }
    return Response.json({error: "Submission service unavailable."}, {status: 503});
  }
}
