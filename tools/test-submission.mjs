import assert from "node:assert/strict";
import test from "node:test";
import {appJWT, base64url, callback, digest, login, readCookie, setCookie} from "../submissions/auth.mjs";
import settings from "../site-settings.json" with {type:"json"};
import {dispatch} from "../submissions/endpoint.mjs";
import {githubFixture} from "./fixtures/submissions/github.mjs";

// Node 22 predates the typed-array base64 API available in the target runtime.
Uint8Array.prototype.toBase64 ??= function () { return Buffer.from(this.buffer,this.byteOffset,this.byteLength).toString("base64"); };
const rsa = {name:"RSASSA-PKCS1-v1_5",modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"};
const keys = await crypto.subtle.generateKey(rsa,true,["sign","verify"]);
const env = {ORIGIN:"https://example.org",ALLOWED_USER_IDS:"248182468",CLIENT_ID:"fixture",CLIENT_SECRET:"fixture",INSTALLATION_ID:"7",REPO_ID:"1",REPO_NODE_ID:"fixture",
  APP_PKCS8:base64url(await crypto.subtle.exportKey("pkcs8",keys.privateKey)), COOKIE_KEY:base64url(crypto.getRandomValues(new Uint8Array(32)))};
const user = {id:248182468,login:"dial481"};
const fields = {login:user.login,pkg:"riemann-hypothesis",module:"src/Main.lean",writer:"Writer",rights:true,origin:"wrote",body:"A note."};
fields.pin = "a".repeat(40);
const fingerprint = await digest(JSON.stringify([fields.pkg,fields.module,fields.pin]));
env.ASSETS = {fetch:async url => url.pathname === "/submission/sources.json"
  ? Response.json({[fields.pkg]:{url:"https://github.com/fixture/source",commit:fields.pin,repositoryFolder:"lean/"}})
  : new Response(url.pathname.endsWith("/"+Buffer.from(fingerprint,"base64url")[0]+".txt") ? "\n"+fingerprint+"\n" : "")};
const session = (await setCookie(env,"session",user,300)).split(";")[0];
const headers = {Origin:env.ORIGIN,"Sec-Fetch-Site":"same-origin",Cookie:session,"Content-Type":"application/json"};
async function submit(f, changes = {}, head = headers) {
  const {body, ...metadata} = {...fields,...changes};
  const framed = new Headers(head);
  if (framed.get("Content-Type") === "application/json") framed.set("Content-Type","application/x-qed-note");
  const response = await dispatch(new Request(env.ORIGIN + "/api/submit", {method:"POST",headers:framed,
    body:new Blob([JSON.stringify(metadata),"\n",body])}),env,f.send);
  if (response.status !== 202) return response;
  return dispatch(new Request(env.ORIGIN+"/api/submit",{method:"POST",headers:head,body:await response.text()}),env,f.send);
}
const lock = "refs/heads/submission-admission-lock";

test("RS256 App JWT issuer, lifetime and signature",async () => {
  const parts = (await appJWT(env)).split(".");
  const [header,payload] = parts.map(p=>Buffer.from(p,"base64url")).slice(0,2).map(b=>JSON.parse(b));
  assert.equal(header.alg,"RS256");
  assert.equal(payload.iss,env.CLIENT_ID);
  assert.ok(payload.exp-Date.now()/1000 <= 600 && payload.iat < Date.now()/1000);
  assert.ok(await crypto.subtle.verify(rsa,keys.publicKey,Buffer.from(parts[2],"base64url"),new TextEncoder().encode(parts.slice(0,2).join("."))));
});
test("PKCE callback exchanges user token only for identity",async () => {
  const f=githubFixture(env), start=await login(env,new Request(env.ORIGIN + "/api/login?pkg=example&p=src%2FMain.lean"));
  const url=new URL(start.headers.get("Location"));
  assert.equal(url.searchParams.has("scope"),false);
  const authCookie=start.headers.get("Set-Cookie");
  const request=state=>new Request(env.ORIGIN+"/api/callback?code=fixture&state="+state,{headers:{Cookie:authCookie.split(";")[0]}});
  await assert.rejects(callback(request("wrong"),env,f.send));
  assert.equal(f.requests.length,0);
  const result=await callback(request(url.searchParams.get("state")),env,f.send);
  assert.equal(result.headers.get("Location"), env.ORIGIN+"/m/?pkg=example&p=src%2FMain.lean#contribute=dial481");
  assert.equal(f.exchange.client_secret,env.CLIENT_SECRET);
  assert.equal(await digest(f.exchange.code_verifier),url.searchParams.get("code_challenge"));
  const token=result.headers.getSetCookie().find(v=>v.startsWith("__Host-qed-session="));
  assert.match(token,/Path=\/; Secure; HttpOnly; SameSite=Lax/);
  assert.deepEqual(await readCookie(new Request(env.ORIGIN,{headers:{Cookie:token.split(";")[0]}}),env,"session"),user);
  assert.equal(f.requests.length,2);
});
test("invalid, duplicated, expired, wrong-purpose and wrong-origin cookies",async () => {
  const read=(pair,bindings=env)=>readCookie(new Request(env.ORIGIN,{headers:{Cookie:pair}}),bindings,"session");
  for (const pair of ["",session.replace("=", "=z"),session+"; "+session,
    (await setCookie(env,"session",user,-1)).split(";")[0],(await setCookie(env,"oauth",user,90)).split(";")[0].replace("qed-oauth","qed-session")]) {
    await assert.rejects(read(pair));
  }
  await assert.rejects(read(session,{...env,ORIGIN:"https://another.example"}));
});
test("submit requires both origin signals and a session before GitHub",async () => {
  const f=githubFixture(env);
  for (const [key,values] of [["Origin",[null,"null","https://elsewhere.example"]],["Sec-Fetch-Site",[null,"cross-site","same-site","none"]]]) {
    for (const value of values) {
      const h=new Headers(headers);
      if (value===null) h.delete(key); else h.set(key,value);
      assert.equal((await submit(f,{},h)).status,403);
    }
  }
  assert.equal((await submit(f,{},{...headers,Cookie:""})).status,401);
  assert.equal((await submit(f,{},{...headers,"Content-Type":"text/html"})).status,415);
  assert.equal(f.requests.length,0);
});
test("trial admission uses the signed numeric ID and fails closed before calling GitHub",async () => {
  const f = githubFixture(env);
  for (const allowed of [undefined, "", "*", "dial481", "123", "248182468,bad"]) {
    const request = new Request(env.ORIGIN + "/api/submit", {method:"POST",headers,body:"invalid"});
    assert.equal((await dispatch(request,{...env,ALLOWED_USER_IDS:allowed},f.send)).status,403);
  }
  const other = await setCookie(env,"session",{id:1,login:user.login},300);
  assert.equal((await submit(f,{}, {...headers,Cookie:other.split(";")[0]})).status,403);
  assert.equal(f.requests.length,0);
});
test("reject stale receipts, malformed frames, invalid UTF-8 and oversized files before GitHub",async () => {
  const f=githubFixture(env);
  const {body,...metadata}=fields;
  for (const [input,status] of [[Uint8Array.of(255),400],["a\rb",400],["∑".repeat(85400),413]]) {
    assert.equal((await submit(f,{body:input})).status,status);
  }
  const req = new Request(env.ORIGIN+"/api/submit",{method:"POST",headers,body:JSON.stringify({ticket:"old"})});
  assert.equal((await dispatch(req,env,f.send)).status,400);
  assert.equal(f.requests.length,0);
});

test("validate signed-in author, target, body, and byte limits",async () => {
  const f=githubFixture(env);
  for (const change of [{pin:"f".repeat(40)},{pkg:"another-package"},{module:"Unknown.lean"},{login:"different"},{writer:" "},{body:" "},{rights:false}]) assert.equal((await submit(f,change)).status,400);
  for (const n of [256000,512001]) assert.equal((await submit(f,{body:"x".repeat(n)})).status,413);
  assert.equal(f.requests.length,0);
});
test("single author, owner-derived file, single parent and one manual PR",async () => {
  const f=githubFixture(env);
  const response=await submit(f);
  assert.equal(response.status,201);
  assert.equal(response.headers.get("Location"),null);
  assert.deepEqual(await response.json(),{url:"https://example.org/pull/1",number:1});
  assert.deepEqual(f.commits[0].author,{name:user.login,email:user.id+"+"+user.login+"@users.noreply.github.com"});
  assert.deepEqual(f.commits[0].parents,["parent"]);
  assert.equal(f.commits[0].message,"Submit informalization for src/Main.lean");
  assert.equal(Object.hasOwn(f.commits[0],"committer"),false);
  assert.ok(f.tree[0].content.endsWith("\n\nA note.\n"));
  assert.match(f.tree[0].path,/\/dial481--writer\.md$/);
  assert.equal(f.refs.has(lock),false);
  assert.equal(f.pulls.length,1);
  const moduleKey = await digest(fields.pkg + "/" + fields.module);
  const head = f.pulls[0].headRefName;
  assert.equal(head.split("/").slice(0,4).join("/"), "contrib/dial481/248182468/" + moduleKey);
  assert.match(head.split("/")[4], /^writer--[a-f0-9-]{36}$/);
  assert.equal(head.split("/")[5], f.refs.get("refs/heads/" + head));
});
test("two competing submissions for the last slot",async () => {
  const f=githubFixture(env);
  f.pulls.push(...Array.from({length:49},(_,i)=>({headRefName:"contrib/1/"+i})));
  const results=await Promise.all([submit(f),submit(f)]);
  assert.deepEqual(results.map(r=>r.status).sort(),[201,409]);
  assert.equal(f.pulls.length,50);
  const full=await submit(f,{writer:"Second"});
  assert.equal(full.status,429);
  assert.deepEqual(await full.json(),{error:"The submission review queue is temporarily full (50 open pull requests). Please try again after review."});
});
test("per-user and per-module-writer caps",async () => {
  const f=githubFixture(env);
  for (let i=0;i<10;i++) f.pulls.push({headRefName:"contrib/previous-handle/"+user.id+"/"+i});
  const userLimit=await submit(f);
  assert.equal(userLimit.status,429);
  assert.deepEqual(await userLimit.json(),{error:"You already have 10 open pull requests awaiting review. Please wait for review before submitting more."});
  f.pulls.length=0;
  assert.equal((await submit(f)).status,201);
  const duplicate=await submit(f);
  assert.equal(duplicate.status,429);
  assert.deepEqual(await duplicate.json(),{error:"You already have an open pull request for this module and writer awaiting review."});
  assert.equal((await submit(f,{writer:"Second"})).status,201);
  assert.equal(f.commits.length,2);
});
test("closed PR heads survive, reopening a submission creates a fresh branch",async () => {
  const f=githubFixture(env);
  for (const writer of ["Writer","Writer","Second"]) {
    assert.equal((await submit(f,{writer})).status,201);
    f.pulls.length=0;
  }
  assert.equal(f.refs.size,3);
  assert.equal([...f.refs.keys()].filter(k=>k.includes("/writer--")).length,2);
});
test("lost response and delayed visibility keep admission closed",async () => {
  for (const flag of ["loseResponse","hidden"]) {
    const f=githubFixture(env);
    f[flag]=true;
    assert.equal((await submit(f)).status,503);
    assert.ok(f.refs.has(lock));
    assert.equal((await submit(f)).status,409);
    assert.equal(f.pulls.length,1);
  }
});
test("count all pages, stop on incomplete enumeration",async () => {
  const f=githubFixture(env);
  f.pulls.push(...Array.from({length:100},()=>({headRefName:"review/topic"})), ...Array.from({length:50},()=>({headRefName:"contrib/1/topic"})));
  assert.equal((await submit(f)).status,429);
  const many=githubFixture(env);
  many.pulls.push(...Array.from({length:201},()=>({headRefName:"review/topic"})));
  assert.equal((await submit(many)).status,503);
  assert.equal(many.commits.length,0);
  assert.equal(many.requests.filter(([,path])=>path === "/graphql").length,3);
});
test("private staging repository check precedes writes",async () => {
  const f=githubFixture(env); f.isPrivate=false;
  assert.equal((await submit(f)).status,403);
  assert.equal(f.refs.size,0);
});

test("production wildcard requires the configured public repository", async () => {
  const production = {...env, ORIGIN:settings.base_url, ALLOWED_USER_IDS:"*"};
  const f = githubFixture(production);
  const cookie = (await setCookie(production,"session",user,300)).split(";")[0];
  const {body, ...metadata} = fields;
  function upload() {
    return dispatch(new Request(production.ORIGIN + "/api/submit", {
      method:"POST", body:JSON.stringify(metadata)+"\n"+body, headers:{Origin:production.ORIGIN, "Sec-Fetch-Site":"same-origin",
        Cookie:cookie, "Content-Type":"application/x-qed-note"},
    }),production,f.send);
  }
  assert.equal((await upload()).status,403);
  f.isPrivate = false;
  assert.equal((await upload()).status,403);
  assert.equal(f.tree,undefined);
  f.repoName = new URL(settings.repository).pathname.slice(1);
  assert.equal((await upload()).status,201);
});

test("published submissions preserve the licensing fields accepted by the ledger checker", async () => {
  const published = {origin:"other-author", source:"https://example.org/work", license_source:"https://example.org/LICENSE",
    copyright:"Copyright upstream", changes:"Excerpted."};
  const {execFileSync} = await import("node:child_process");
  for (const license of ["CC-BY-4.0","CC0-1.0","Apache-2.0","MIT"]) {
    const f=githubFixture(env);
    const note = {...published,license};
    if (license==="Apache-2.0") note.notice="First line\nSecond line";
    assert.equal((await submit(f,note)).status,201);
    const file=Buffer.from(f.tree[0].content);
    const code="import json,sys; sys.path.insert(0,'tools'); from check_informalization_pr import parse_note; print(json.dumps(parse_note(sys.stdin.buffer.read())))";
    const parsed=JSON.parse(execFileSync(process.env.QED_TEST_PYTHON || ".venv/bin/python",["-c",code],{input:file,encoding:"utf8"}));
    for (const [k,v] of Object.entries(note)) assert.equal(parsed[k],v,k);
    assert.equal(parsed.notice,note.notice || "");
    assert.equal(parsed.author,user.login);
  }
  for (const changed of [{license:"with-permission"},{source:"http:example.org"},{license_source:"https://x:y@example.org"},
    {source:"https://@example.org"},{source:"https://example.org/a b"},{notice:1},{copyright:" "},{changes:""}]) {
    const f=githubFixture(env);
    assert.equal((await submit(f,{...published,license:"MIT",...changed})).status,400);
    assert.equal(f.requests.length,0);
  }
});

test("identity display reads only the authenticated session", async () => {
  const path=env.ORIGIN+"/api/login?session=1";
  const valid=await dispatch(new Request(path,{headers:{Cookie:session}}),env);
  assert.deepEqual(await valid.json(),{login:user.login});
  assert.equal((await dispatch(new Request(path),env)).status,401);
});

test("the on-page upload carries long published notices in the body", async () => {
  const f=githubFixture(env);
  const {body,...metadata}=fields;
  const notice="Keep this notice.\n".repeat(900);
  Object.assign(metadata,{origin:"other-author",license:"MIT",source:"https://example.org/work",
    license_source:"https://example.org/LICENSE",copyright:"Copyright upstream",changes:"none",notice});
  const url=env.ORIGIN+"/api/submit";
  const options={method:"POST",headers:{...headers,"Content-Type":"application/x-qed-note"}};
  assert.equal((await dispatch(new Request(url,{...options,body:"incomplete"}),env,f.send)).status,400);
  const uploaded=await dispatch(new Request(url,{...options,body:JSON.stringify(metadata)+"\n"+body}),env,f.send);
  assert.equal(uploaded.status,201);
  assert.ok(f.tree[0].content.includes("notice: "+JSON.stringify(notice)));

});

test("conversation body uses pinned package metadata and contains fenced, bounded Markdown",async () => {
  const f=githubFixture(env);
  const input="before\n~~~\n</details>\n\n```\nafter\n"+"x".repeat(245000);
  assert.equal((await submit(f,{body:input,declarations:["Example.one","Example.two"]})).status,201);
  const text=f.pulls[0].body;
  for (const part of [fields.pkg,fields.module,"@dial481","Writer","Original writing","CC-BY-4.0","Example.one","Example.two",
    f.tree[0].path,"https://qedcodex.org/m/?pkg=riemann-hypothesis&p=src%2FMain.lean",
    "https://github.com/fixture/source/blob/"+fields.pin+"/lean/src/Main.lean",
    "<details open><summary>Submitted Markdown</summary>","~~~~markdown\nbefore","\n~~~~\n","Excerpt truncated."]) assert.ok(text.includes(part),part);
  assert.ok(text.length<65536 && text.endsWith("</details>"));
  assert.ok(Buffer.from(f.blob,"base64").toString("utf8").endsWith(input+"\n"));
  assert.equal(f.tree[0].sha,"b".repeat(40));
});

test("warm requests reuse the restricted grant and repository identity and still check current privacy",async () => {
  const bindings={...env}, f=githubFixture(bindings);
  const {body,...metadata}=fields;
  const run=()=>dispatch(new Request(env.ORIGIN+"/api/submit",{method:"POST",headers:{...headers,"Content-Type":"application/x-qed-note"},
    body:JSON.stringify(metadata)+"\n"+body}),bindings,f.send);
  assert.equal((await run()).status,201);
  assert.match(f.pulls[0].body,/None listed/);
  f.pulls.length=0;
  assert.equal((await run()).status,201);
  assert.equal(f.requests.filter(([,path])=>path.endsWith("/access_tokens")).length,1);
  assert.equal(f.queries.filter(q=>q.includes("databaseId")).length,1);
  f.isPrivate=false;
  assert.equal((await run()).status,403);
});

test("warm max-size submission CPU excludes waiting for GitHub", async () => {
  const f = githubFixture(env);
  const {body,...metadata} = fields;
  const payload = Buffer.from(JSON.stringify(metadata)+"\n"+"∑".repeat(85000));
  const samples = [[],[]];
  let fixtureMicros = 0;
  const send = async (url, init) => {
    if (url.endsWith("/git/trees")) await new Promise(resolve => setTimeout(resolve,25));
    const start = process.threadCpuUsage();
    const response = f.send(url,init);
    const used = process.threadCpuUsage(start);
    fixtureMicros += used.user + used.system;
    return response;
  };
  for (let i=0; i<31; i++) {
    f.pulls.length = 0;
    fixtureMicros = 0;
    // A browser supplies these bytes and the HTTP server supplies Content-Length.
    const req = new Request(env.ORIGIN+"/api/submit",{method:"POST",body:payload,headers:{...headers,
      "Content-Type":"application/x-qed-note","Content-Length":String(payload.length)}});
    let request = req;
    for (let step=0; step<2; step++) {
      fixtureMicros = 0;
      const start = process.threadCpuUsage();
      const response = await dispatch(request,env,send);
      const {user,system} = process.threadCpuUsage(start);
      assert.equal(response.status,step===0 ? 202 : 201);
      if (i) samples[step].push((user+system-fixtureMicros)/1000);
      if (step===0) request = new Request(req.url,{method:"POST",headers,body:await response.text()});
    }
  }
  for (const [step,times] of samples.entries()) {
    times.sort((a,b)=>a-b);
    const p95 = times[Math.ceil(times.length*0.95)-1];
    console.log("Warm 255,000-byte submit step",step+1,"main-thread CPU (ms): p50",times[14],"p95",p95);
    if (process.env.QED_CHECK_CPU === "1") assert.ok(p95<10,"Warm max-size submission exceeded the 10 ms local CPU target");
  }
});

test("large-note receipt binds the exact description, user and blob before admission",async () => {
  const f=githubFixture(env);
  const {body,...metadata}=fields;
  const request=new Request(env.ORIGIN+"/api/submit",{method:"POST",headers:{...headers,"Content-Type":"application/x-qed-note"},
    body:JSON.stringify(metadata)+"\n"+"x".repeat(48000)});
  const prepared=await dispatch(request,env,f.send);
  assert.equal(prepared.status,202);
  const receipt=await prepared.json();
  assert.equal(f.refs.size,0);
  const finish=(data,h=headers)=>dispatch(new Request(request.url,{method:"POST",headers:h,body:JSON.stringify(data)}),env,f.send);
  assert.equal((await finish({...receipt,description:"changed"})).status,403);
  assert.equal((await finish({...receipt,ticket:receipt.ticket+"x"})).status,401);
  const other=(await setCookie(env,"session",{id:user.id,login:"renamed"},300)).split(";")[0];
  assert.equal((await finish(receipt,{...headers,Cookie:other})).status,403);
  f.parent="updated";
  assert.equal((await finish(receipt)).status,201);
  assert.deepEqual(f.commits[0].parents,["updated"]);
  assert.equal(f.pulls[0].body,receipt.description);
});

test("warm direct submit returns the PR while visibility and unlock complete in the background",async () => {
  const bindings={...env},f=githubFixture(bindings);
  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const {body,...metadata}=fields;
  const send=async (...args)=>{ await delay(220); return f.send(...args); };
  const submitOne=async()=>{
    const pending=[];
    const context={waitUntil:promise=>pending.push(promise)};
    const start=performance.now();
    const result=await dispatch(new Request(env.ORIGIN+"/api/submit",{method:"POST",headers:{...headers,"Content-Type":"application/x-qed-note"},
      body:JSON.stringify(metadata)+"\n"+body}),bindings,send,context);
    const elapsed=performance.now()-start;
    assert.equal(result.status,201);
    assert.equal(pending.length,1);
    assert.ok(f.refs.has(lock));
    await Promise.all(pending);
    assert.equal(f.refs.has(lock),false);
    f.pulls.length=0;
    return elapsed;
  };
  await submitOne();
  const ms=await submitOne();
  console.log("Warm one-POST response with 220 ms synthetic GitHub calls:",Math.round(ms),"ms");
});

test("large uploads preserve UTF-8 and reject malformed sequences beyond the PR excerpt",async () => {
  const prefix=Buffer.alloc(40000,0x78);
  for (const tail of [[0xc0,0x80],[0xdf],[0xe0,0x9f,0xbf],[0xed,0xa0,0x80],[0xe1,0x80],
    [0xf0,0x8f,0xbf,0xbf],[0xf4,0x90,0x80,0x80],[0xf5,0x81,0x81,0x81],[0xf3,0x80,0x80],[13]]) {
    const f=githubFixture(env);
    assert.equal((await submit(f,{body:Buffer.concat([prefix,Buffer.from(tail)])})).status,400);
    assert.equal(f.requests.length,0);
  }
  const f=githubFixture(env);
  const body=" ".repeat(40000)+"é∑🙂\ufeff";
  assert.equal((await submit(f,{body})).status,201);
  assert.ok(Buffer.from(f.blob,"base64").toString("utf8").endsWith(body+"\n"));
});

test("an installation grant less than a minute from expiry is refreshed on the next submission",async () => {
  const bindings={...env}, f=githubFixture(bindings);
  f.grantLifetime=30000;
  const {body,...metadata}=fields;
  for (let n=0; n<2; n++) {
    f.pulls.length=0;
    const req=new Request(env.ORIGIN+"/api/submit",{method:"POST",headers:{...headers,"Content-Type":"application/x-qed-note"},
      body:JSON.stringify(metadata)+"\n"+body});
    assert.equal((await dispatch(req,bindings,f.send)).status,201);
  }
  assert.equal(f.requests.filter(([,path])=>path.endsWith("/access_tokens")).length,2);
});
