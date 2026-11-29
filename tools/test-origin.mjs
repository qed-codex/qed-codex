import assert from "node:assert/strict";
import {chromium,firefox,webkit} from "playwright";

const base = new URL(process.argv[2]);
assert(["localhost","127.0.0.1"].includes(base.hostname));
for (const [engine,driver] of Object.entries({chromium,firefox,webkit})) {
  const browser = await driver.launch({executablePath:process.env[engine.toUpperCase()+"_EXECUTABLE"]});
  try {
    for (const origin of ["wrote","generated","other-author"]) {
      const page = await browser.newPage();
      const outside = [];
      page.on("request",r => { if (/github\.com\/[^/]+\/[^/]+\/new\//.test(r.url())) outside.push(r.url()); });
      await page.route("**/api/login?session=1", r=>r.fulfill({json:{login:"fixture-reader"}}));
      await page.goto(new URL("/sample/riemann-hypothesis/rowsrc/",base).href);
      const permSection = page.locator("section").filter({has:page.getByRole("heading",{name:"Reused with permission",exact:true})});
      const permEntry = new URL(await permSection.getByRole("link",{name:"Permalink",exact:true}).first().getAttribute("href"),base);
      assert.equal(permEntry.hash,"#informalization-dial481--andrew-o-desky");
      assert.equal(await page.locator(permEntry.hash).locator(".meta strong").count(),0);
      const contribSection = page.locator("section").filter({has:page.getByRole("heading",{name:"Informalizations",exact:true})});
      const permanent = contribSection.getByRole("link",{name:"Permalink",exact:true});
      const entry = new URL(await permanent.first().getAttribute("href"),base);
      assert.equal(entry.hash,"#informalization-dial481--codex-gpt-6-2-astra");
      await page.goto(entry.href);
      const record = page.locator(entry.hash);
      await record.waitFor();
      await page.waitForFunction(id => Math.abs(document.getElementById(id).getBoundingClientRect().top)<2,entry.hash.slice(1));
      assert.equal(await record.locator(".meta strong").innerText(),"Codex (GPT-6.2 Astra)");
      const form = page.locator(".contribute"), submit = form.getByRole("button",{name:"Submit informalization"});
      assert(await submit.isHidden());
      assert.equal(await form.locator("select:visible").count(),1);
      assert.equal(await form.locator('input[name="handle"], a[href*="/new/"]').count(),0);
      await page.evaluate(()=>sessionStorage.setItem("qed-signed-in","true"));
      await page.reload();
      await form.getByText("Signed in as @fixture-reader",{exact:true}).waitFor();
      await form.getByLabel("Markdown").fill("A **local** draft.");
      const decl = form.getByLabel("Declarations discussed",{exact:false});
      await decl.fill("Misspelled.name");
      await form.locator("[data-preview]").click();
      assert.equal(await decl.evaluate(field=>field.validationMessage),"Unknown declaration in this module: Misspelled.name");
      const known = await page.locator("[data-module-declarations] a").first().textContent();
      await decl.fill(known);
      assert.equal(await decl.evaluate(field=>field.validationMessage),"");
      await form.getByLabel("Writer (person or model)").fill("Écrivain 一");
      await form.getByLabel("Origin",{exact:true}).selectOption(origin);
      assert.equal(await form.getByLabel("Original source URL").isVisible(),origin==="other-author");
      if (origin === "generated") {
        for (const width of [320,390,440,640,1280]) {
          await page.setViewportSize({width,height:820});
          const room = await form.locator("select[name=origin]").evaluate(async select => {
            await document.fonts.ready;
            const style = getComputedStyle(select);
            const ctx = document.createElement("canvas").getContext("2d");
            ctx.font = style.fontSize + " " + style.fontFamily;
            const available = select.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd);
            return available - ctx.measureText(select.selectedOptions[0].text).width;
          });
          assert.ok(room >= 2, engine+" at "+width+"px leaves "+room+"px after the label and arrow allowance");
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        }
      }
      await form.getByRole("checkbox", {name: origin==="other-author" ? "This text is published under the licence I selected, and I have copied its notices exactly." : "I have the right to submit this under CC BY 4.0."}).check();
      if (origin==="other-author") {
        assert(await submit.isDisabled());
        await form.getByLabel("Licence the source states").selectOption("MIT");
        await form.getByLabel("Where the source states the licence").fill("https://example.org/LICENSE");
        await form.getByLabel("Copyright line exactly").fill("none in the source");
        await form.getByLabel("Changes made").fill("none");
        await form.getByLabel("Original source URL").fill("https://example.org/work");
      }
      // Capture the Blob in the browser before WebKit hands the request to Playwright.
      const uploads = [];
      await page.exposeFunction("recordUpload", body => uploads.push(body));
      await page.evaluate(() => {
        const original = window.fetch;
        window.fetch = async (url, options) => {
          if (url === "/api/submit") await window.recordUpload(await options.body.text());
          return original(url, options);
        };
      });
      const prURL = base.origin+"/pull/1";
      await page.route("**/api/submit", route =>
        route.fulfill({status:201,json:{number:1,url:prURL}}));
      const moduleURL = page.url();
      await submit.click();
      const receipt = form.getByRole("link",{name:"pull request #1"});
      await receipt.waitFor();
      assert.equal(await receipt.getAttribute("href"),prURL);
      assert.equal(page.url(),moduleURL);
      assert.equal(uploads.length,1);
      const [header,body] = uploads[0].split("\n");
      assert.equal(body,"A **local** draft.");
      const metadata = JSON.parse(header);
      assert.equal(metadata.login,"fixture-reader");
      assert.equal(metadata.origin,origin);
      assert.deepEqual(metadata.declarations,[known]);
      assert.equal(metadata.writer,"Écrivain 一");
      if (origin==="other-author") {
        assert.equal(metadata.license,"MIT");
        assert.equal(metadata.source,"https://example.org/work");
        assert.equal(metadata.notice,"");
      }
      assert.deepEqual(outside,[]);
      await page.close();
    }
    console.log(engine,browser.version(),"passed three form origins");
  } finally {await browser.close();}
}
