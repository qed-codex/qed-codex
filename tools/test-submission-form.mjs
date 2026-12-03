// Run against the real package with only outbound GitHub calls replaced by a fixture.
import assert from "node:assert/strict";
import {execFileSync,spawn} from "node:child_process";
import {once} from "node:events";
import {cp,mkdtemp,readFile,readdir,rm,writeFile} from "node:fs/promises";
import {get} from "node:https";
import {createHash,randomBytes,generateKeyPairSync} from "node:crypto";
import {DatabaseSync} from "node:sqlite";
import {networkInterfaces,tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {setTimeout as sleep} from "node:timers/promises";
import {build} from "esbuild";
import {chromium,firefox,webkit} from "playwright";

const folder = await mkdtemp(join(process.env.QED_TEST_TMP || tmpdir(),"submission-form-"));
const assets = join(folder,"site");
const ip = Object.values(networkInterfaces()).flat().find(a => a.internal && a.family === "IPv4").address;
const port = process.env.QED_TEST_PORT || "18743";
const origin = `https://${ip}:${port}`;
let child, exited;
try {
  await cp(resolve(process.argv[2]),assets,{recursive:true});
  // Check what is shipped before injecting the outbound fixture into the private test copy.
  let records=0;
  for (const entry of await readdir(join(assets,"m","records"),{recursive:true})) {
    if (!entry.endsWith("index.html")) continue;
    const html=await readFile(join(assets,"m","records",entry),"utf8");
    assert.doesNotMatch(html,/href="https:\/\/github\.com\/[^/]+\/[^/]+\/new\/|name="handle"|data-github/);
    assert.equal(html.split('id="contribute"').length,2,entry);
    records++;
  }
  assert.ok(records>0);
  console.log("Checked",records,"static module forms.");
  const script = await readFile(join(assets,"_worker.js"),"utf8");
  await build({stdin:{contents:script},outfile:join(assets,"_worker.js"),bundle:true,format:"esm",
    inject:[resolve("tools/fixtures/submissions/outbound.mjs")]});
  const {privateKey} = generateKeyPairSync("rsa",{modulusLength:2048});
  const bindings = {ORIGIN:origin,ALLOWED_USER_IDS:"248182468",CLIENT_ID:"fixture",CLIENT_SECRET:"fixture",
    REPO_ID:"1",REPO_NODE_ID:"fixture",INSTALLATION_ID:"7",COOKIE_KEY:randomBytes(32).toString("base64url"),
    APP_PKCS8:privateKey.export({format:"der",type:"pkcs8"}).toString("base64url")};
  await writeFile(join(folder,".dev.vars"),Object.entries(bindings).map(([k,v])=>k+"="+v).join("\n"),{mode:0o600});
  execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-subj","/CN=localhost","-days","1",
    "-keyout","key.pem","-out","cert.pem"],{cwd:folder,stdio:"ignore"});
  child = spawn(process.execPath,[resolve("node_modules/wrangler/bin/wrangler.js"),"pages","dev",assets,
    "--ip",ip,"--port",port,"--inspector-port",process.env.QED_TEST_INSPECTOR || "19843",
    "--local-protocol","https","--https-key-path","key.pem","--https-cert-path","cert.pem",
    "--compatibility-date","2026-11-01","--persist-to",join(folder,"state")],
    {cwd:folder,env:{...process.env,WRANGLER_SEND_METRICS:"false"},stdio:"ignore"});
  exited = once(child,"exit");
  let ready = false;
  for (let i=0;i<90 && !ready && child.exitCode===null;i++) {
    ready = await new Promise(done => get(origin+"/proof.json",{rejectUnauthorized:false},r => {
      r.resume(); done(r.statusCode===200);
    }).on("error",()=>done(false)));
    if (!ready) await sleep(500);
  }
  assert.ok(ready,"packaged TLS test server ready");
  const python = process.env.QED_TEST_PYTHON || ".venv/bin/python";
  const samples = JSON.parse(await readFile("site/samples.json","utf8")).filter(s=>s.type==="module");
  const cases = execFileSync(python,["tools/fixtures/submissions/parity.py"],{encoding:"utf8",maxBuffer:8000000})
    .trimEnd().split("\n").map(JSON.parse);
  for (const [i,engine] of [chromium,firefox,webkit].entries()) {
    const browser = await engine.launch();
    try {
      const sample=samples[i];
      const samplePage="/sample/"+sample.package+"/"+sample.id+"/";
      const spec=[
        {record:"/m/records/riemann-hypothesis/20f166eee3fca3f3/",pkg:"riemann-hypothesis",path:"src/Statements.lean",kind:"wrote"},
        {record:"/m/?pkg=mathlib&p=MathlibTest%2FDefEqAbuse.lean",pkg:"mathlib",path:"MathlibTest/DefEqAbuse.lean",kind:"other-author"},
        {record:samplePage,pkg:samples[0].package,path:samples[0].value,kind:"generated"},
      ][i];
      const record=spec.record;
      const disabled=await browser.newContext({javaScriptEnabled:false,ignoreHTTPSErrors:true});
      const staticPage=await disabled.newPage();
      await staticPage.goto(origin+samplePage);
      assert.ok(await staticPage.getByRole("link",{name:"Submit a Markdown file on GitHub"}).isVisible());
      assert.match(await staticPage.getByRole("link",{name:"Submit a Markdown file on GitHub"}).getAttribute("href"),/\/blob\/main\/CONTRIBUTING\.md$/);
      await disabled.close();
      const ctx=await browser.newContext({ignoreHTTPSErrors:true,viewport:{width:320,height:720}});
      const outside=[], invoked=[], runtime=[];
      ctx.on("request",req=>{
        const url=new URL(req.url());
        if (url.origin!==origin) outside.push(url.origin);
        if (url.pathname.startsWith("/submission/runtime/")) runtime.push(url.pathname);
      });
      ctx.on("response",res=>{if(res.headers()["x-submission-function"]) invoked.push(new URL(res.url()).pathname);});
      const manifest=await (await ctx.request.get(origin+"/proof.json")).json();
      for (const path of ["/",record,"/proofs/riemann-hypothesis/","/m/?p=sample","/db/"+manifest.buildId+"/p/1","/pieces/control","/api/preview"]) {
        const res=await ctx.request.get(origin+path);
        assert.equal(res.headers()["x-submission-function"],undefined,path);
        if (!path.includes("control") && !path.includes("/api/")) assert.equal(res.status(),200,path);
      }
      for (const path of ["login?pkg=x&p=y","callback","submit"]) {
        const res=await ctx.request.get(origin+"/api/"+path,{maxRedirects:0});
        assert.equal(res.headers()["x-submission-function"],"1",path);
      }
      await ctx.addInitScript(() => {
        window.previewMessages = [];
        const NativeWorker = window.Worker;
        window.Worker = class extends NativeWorker {
          constructor(url,options) {
            super(url,options);
            if (String(url).includes("/submission/preview.mjs"))
              this.addEventListener("message", event => window.previewMessages.push(event.data));
          }
        };
      });
      const page=await ctx.newPage();
      if (i===2) {
        await page.goto(origin);
        await page.getByRole("searchbox").fill("RowSrc");
        await page.locator("#matches").getByRole("link",{name:/\.RowSrc$/}).click();
      } else await page.goto(origin+record);
      const form=page.locator("form.contribute");
      await form.locator("[data-preview]").waitFor();
      assert.equal(await form.locator('input[name=handle],a[href*="/new/"]').count(),0);
      assert.ok(await form.locator("[data-submit]").isHidden());
      assert.ok(await form.getByRole("button",{name:"Sign in with GitHub to submit"}).isVisible());
      assert.equal(runtime.length,0);
      assert.deepEqual(await page.evaluate(()=>performance.getEntriesByType("resource")
        .map(e=>new URL(e.name).pathname).filter(path=>path.startsWith("/submission/"))),[]);
      const loginUrl=new URL(await form.locator("[data-change]").getAttribute("href"),origin);
      assert.equal(loginUrl.searchParams.get("pkg"),spec.pkg);
      assert.equal(loginUrl.searchParams.get("p"),spec.path);
      await form.getByLabel("Writer (person or model)").fill("Writer");
      await form.getByLabel("Origin",{exact:true}).selectOption(spec.kind);
      if (spec.kind==="other-author") {
        await form.getByLabel("Original source URL").fill("https://example.org/work");
        await form.getByLabel("Licence the source states").selectOption("MIT");
        await form.getByLabel("Where the source states").fill("https://example.org/LICENSE");
        await form.getByLabel("Copyright line").fill("Copyright upstream");
        await form.getByLabel("Source NOTICE").fill("Keep this notice.");
        await form.getByLabel("Changes made").fill("Excerpted.");
      }
      await form.getByLabel("Markdown").fill("A **note** with $x^2$.");
      const declarations=form.locator("[name=declarations]");
      if (await declarations.count()) {
        await declarations.fill("Unknown.typo");
        await form.locator("[data-preview]").click();
        assert.equal(await declarations.evaluate(f=>f.validationMessage),"Unknown declaration in this module: Unknown.typo");
        assert.equal(await form.locator("[data-preview-output]").innerText(),"");
        const name=await page.locator("[data-module-declarations] a").first().textContent();
        await declarations.fill(name);
        assert.equal(await declarations.evaluate(f=>f.validationMessage),"");
      }
      await page.waitForFunction(()=>window.previewMessages.some(m=>m.html?.includes("<math")),null,{timeout:90000});
      assert.ok(runtime.length>0);
      const outsideBeforePreview=outside.length;
      const previewMs=await form.locator("[data-preview]").evaluate(button=>{
        const start=performance.now();
        button.click();
        if (!button.form.querySelector("[data-preview-output] math")) return null;
        return performance.now()-start;
      });
      assert.ok(previewMs!==null && previewMs<100,"Prepared Preview took "+previewMs+" ms");
      console.log(engine.name(),"prepared Preview click to rendered DOM:",previewMs,"ms");
      await form.getByText("Preview ready.",{exact:true}).waitFor({timeout:90000});
      assert.equal(await form.locator("[data-preview-output] math").count(),1);
      assert.equal(await form.locator("[data-preview-output] strong").innerText(),"note");
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const previewMath=await form.locator("[data-preview-output] math").elementHandle();
      await form.getByRole("checkbox").check();
      await form.getByRole("checkbox").uncheck();
      if (await declarations.count()) {
        const original=await declarations.inputValue();
        await declarations.fill("");
        await declarations.fill(original);
      }
      assert.ok(await previewMath.evaluate(math=>math.isConnected));
      assert.equal(await form.locator("[role=status]").textContent(),"Preview ready.");
      const matches=await page.evaluate(async inputs=>{
        const worker=new Worker("/submission/preview.mjs",{type:"module"});
        try {
          let count=0;
          for (const {body,source,expected} of inputs) {
            const output=await new Promise((done,fail)=>{
              worker.onmessage=e=>done(e.data);
              worker.onerror=e=>fail(Error(e.message));
              worker.postMessage({body,source,request:count});
            });
            delete output.request;
            if (JSON.stringify(output)!==JSON.stringify(expected)) throw Error("Renderer mismatch at case "+count);
            count++;
          }
          return count;
        } finally {worker.terminate();}
      },cases);
      assert.equal(matches,cases.length);
      assert.deepEqual(invoked,[]);
      assert.deepEqual(outside.slice(outsideBeforePreview),[]);
      await ctx.route(origin+"/api/login?pkg=*",async route=>{
        const response=await route.fetch({maxRedirects:0});
        assert.equal(response.status(),303);
        const headers=response.headers(), authorize=new URL(headers.location);
        assert.equal(authorize.origin,"https://github.com");
        const callback=new URL(authorize.searchParams.get("redirect_uri"));
        assert.equal(callback.origin,origin);
        callback.searchParams.set("code","fixture");
        callback.searchParams.set("state",authorize.searchParams.get("state"));
        await route.fulfill({status:200,contentType:"text/html",headers:{"set-cookie":headers["set-cookie"]},
          body:'<a href="'+callback.href.replaceAll("&","&amp;")+'">Authorize fixture</a>'});
      });
      await form.getByRole("button",{name:"Sign in with GitHub to submit"}).click();
      await page.getByRole("link",{name:"Authorize fixture"}).click();
      await form.getByText("Signed in as @dial481",{exact:true}).waitFor();
      assert.equal(new URL(page.url()).searchParams.get("p"),spec.path);
      assert.equal(new URL(page.url()).hash,"#contribute");
      assert.ok(await form.evaluate(el=>el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0));
      assert.equal(await form.getByLabel("Origin",{exact:true}).inputValue(),spec.kind);
      if (spec.kind==="other-author") assert.equal(await form.getByLabel("Source NOTICE").inputValue(),"Keep this notice.");
      assert.equal(await form.getByLabel("Markdown").inputValue(),"A **note** with $x^2$.");
      const session=(await ctx.cookies()).find(c=>c.name==="__Host-qed-session");
      assert.ok(session && session.secure && session.httpOnly && session.sameSite==="Lax");
      assert.ok(await form.locator("[data-login]").isHidden());
      assert.ok(await form.locator("[data-change]").isVisible());
      const moduleUrl=page.url();
      if (spec.kind==="other-author") await form.getByLabel("Markdown").fill("long note ".repeat(5000));
      await form.getByRole("checkbox").check();
      await page.evaluate(()=>{
        window.statusLog=[];
        const el=document.querySelector("form.contribute [role=status]");
        new MutationObserver(()=>window.statusLog.push(el.textContent)).observe(el,{childList:true,characterData:true,subtree:true});
      });
      await form.getByRole("button",{name:"Submit informalization"}).click();
      const receipt=form.getByRole("link",{name:/^pull request #\d+$/});
      await receipt.waitFor();
      assert.ok((await page.evaluate(()=>window.statusLog)).includes("Submitting… please wait, do not refresh or close this tab."));
      const number=(await receipt.textContent()).split("#")[1];
      assert.equal(await receipt.getAttribute("href"),"https://example.org/pull/"+number);
      assert.equal(await receipt.getAttribute("target"),"_blank");
      assert.equal(await receipt.getAttribute("rel"),"noopener");
      assert.equal(await form.locator("[role=status]").textContent(),"Submitted — pull request #"+number+" created for maintainer review.");
      assert.equal(await form.locator("[data-submit]").isDisabled(),true);
      await form.getByLabel("Writer (person or model)").fill("Second writer");
      assert.equal(await form.locator("[data-submit]").isDisabled(),false);
      assert.equal(page.url(),moduleUrl);
      assert.equal(await page.evaluate(key=>sessionStorage.getItem(key),"qed-draft:"+spec.pkg+"/"+spec.path),null);
      assert.equal(invoked.filter(path=>path==="/api/submit").length,spec.kind==="other-author" ? 2 : 1);
      if (i===0) {
        const packages=await (await ctx.request.get(origin+"/directory.json")).json();
        const staticKeys=new Set(packages.staticModules);
        const db=new DatabaseSync(resolve(process.argv[2],"..","rh.sqlite3"),{readOnly:true});
        let returns=0;
        try {
          const paths=db.prepare("SELECT path FROM modules WHERE package=? ORDER BY path");
          for (const pkg of Object.keys(packages.proof.packages)) {
            const key=packages.staticModules.find(key=>key.startsWith(pkg+"/"));
            const targets=[];
            if (key) {
              const doc=await (await ctx.request.get(origin+"/m/records/"+key+"/")).text();
              const spine=await page.evaluate(html=>new DOMParser().parseFromString(html,"text/html").querySelector("form.contribute").dataset.path,doc);
              targets.push(spine);
            }
            let dynamic;
            for (const {path} of paths.iterate(pkg)) {
              const dkey=pkg+"/"+createHash("sha256").update(path).digest("hex").slice(0,16);
              if (!staticKeys.has(dkey) && !samples.some(s=>s.package===pkg && s.value===path)) {dynamic=path; break;}
            }
            assert.ok(dynamic,pkg);
            targets.push(dynamic);
            for (const path of targets) {
              const draft="Draft for "+pkg+"/"+path;
              await page.evaluate(({pkg,path,draft})=>sessionStorage.setItem("qed-draft:"+pkg+"/"+path,JSON.stringify({body:draft})),{pkg,path,draft});
              await page.goto(origin+"/m/?"+new URLSearchParams({pkg,p:path})+"#contribute=dial481");
              await form.getByText("Signed in as @dial481",{exact:true}).waitFor();
              assert.equal(await form.getAttribute("data-path"),path);
              assert.equal(await form.getByLabel("Markdown").inputValue(),draft);
              assert.equal(await form.getByRole("link",{name:"Change account"}).count(),1);
              returns++;
            }
          }
        } finally {db.close();}
        console.log("Verified",returns,"static and SQLite module returns across",Object.keys(packages.proof.packages).length,"packages.");
      }
      console.log(engine.name(),matches,"native renderer cases, zero preview invocations, TLS sign-in, restored module draft and submission passed.");
    } finally {await browser.close();}
  }
} finally {
  if (child && child.exitCode===null) {child.kill("SIGTERM"); await exited;}
  await rm(folder,{recursive:true,force:true});
}
