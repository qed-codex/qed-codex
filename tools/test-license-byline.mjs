import {readDirectoryProof} from "./read-directory-proof.mjs";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {declarationPage, escape, modulePage, wantedPage} from "../site/record.mjs";

const proof = readDirectoryProof();
proof.repository = "https://github.com/qed-codex/qed-codex";
const data = {facts:[{path:"src/Main.lean",package:"riemann-hypothesis"}],links:[],members:[],disputes:[]};
for (const license of ["CC-BY-4.0","with-permission","Apache-2.0","MIT","CC0-1.0"]) {
  const copyright = ["MIT","Apache-2.0"].includes(license) ? "Copyright Example & collaborators" : null;
  data.informalizations = [{writer:"Example",author:"dial481",kind:null,entry_type:"informalization",license,copyright,source_url:"https://example.org/original",
    declarations_json:"[]",agrees_with_json:"{}",informalization_html:"<p>Body.</p>"}];
  const html = modulePage(proof,data);
  const byline = html.match(/<article class="informalization"[^>]*><p class="meta">([\s\S]*?)<\/p>/)[1];
  if (license === "with-permission") {
    assert.match(byline,/Reused with permission from <a href="https:\/\/example\.org\/original">Example<\/a>/);
    assert.match(byline,/imported by <a href="https:\/\/github\.com\/dial481">@dial481<\/a>/);
    assert.match(byline,/author not affiliated with QED Codex/);
    assert.ok(!byline.includes("submitted by"));
    assert.match(html,/class="status">no informalization</);
  } else assert.ok(byline.includes('href="/LICENSES/'+license+'.txt"'));
  if (copyright) assert.ok(byline.includes("Copyright Example &amp; collaborators"));
}
console.log("Five entry license bylines passed.");

const entry = data.informalizations[0];
const source = {...entry, writer:"Source writer", entry_type:"source-documentation"};
const alone = modulePage(proof,{...data, informalizations:[source]});
assert.match(alone,/class="status">no informalization</);
assert.ok(alone.indexOf("From the source") < alone.indexOf("Source writer"));
assert.ok(alone.indexOf("Source writer") < alone.indexOf(">Informalizations<"));
const mixed = modulePage(proof,{...data, informalizations:[source, entry]});
assert.match(mixed,/class="status">one informalization</);
assert.ok(mixed.indexOf(">Informalizations<") < mixed.indexOf("<strong>Example</strong>"));

const statement = {...entry, writer:"Permission writer", kind:"human", license:"with-permission"};
const withStatement = modulePage(proof,{...data, informalizations:[statement, entry]});
assert.match(withStatement,/class="status">one informalization</);
assert.ok(withStatement.indexOf("<h2>Reused with permission</h2>") < withStatement.indexOf("Permission writer"));
assert.ok(withStatement.indexOf("Permission writer") < withStatement.indexOf("<h2>Informalizations</h2>"));

const block = "  Alpha.Beta_a/b\n\n\t<code> & </pre>\n";
const fenced = "<pre><code>" + escape(block) + "</code></pre>";
const inline = "<p><code>Alpha.Beta_a/b</code></p>";
for (const item of [source, entry]) {
  const body = fenced + inline + fenced;
  const html = modulePage(proof, {...data, informalizations:[{...item, informalization_html:body}]});
  // Exact serialized contents check both the text (including whitespace) and the absence of child tags.
  assert.deepEqual(html.match(/<pre>[\s\S]*?<\/pre>/g), [fenced, fenced]);
  assert.match(html, /<p><code class="identifier"><span>Alpha\.<\/span><wbr>/);
}
console.log("Fenced text, escaping and inline identifiers passed for contributed and source entries.");

const published = {...entry, origin:"other-author",license:"MIT",license_source:"https://example.org/terms",
  copyright:"none in the source", notice:"<original>\nSecond line", changes:"Excerpted."};
const publishedPage = modulePage(proof,{...data,informalizations:[published]});
assert.match(publishedPage,/href="\/LICENSES\/MIT.txt">MIT</);
assert.match(publishedPage,/no copyright line in the source/);
assert.match(publishedPage,/href="https:\/\/example.org\/terms">licence stated at</);
assert.match(publishedPage,/Changes: Excerpted\./);
assert.ok(publishedPage.includes("<details><summary>NOTICE</summary><pre>&lt;original&gt;\nSecond line</pre></details>"));

const rtEntry = {...entry, origin:"dragoman-roundtrip", kind:"ai", roundtrip_json:JSON.stringify({
  grader_revision:"4193f440a716e6c6", rebuild_sha256:"a".repeat(64),
  reformalizer:"deepseek/deepseek-v4.1-flash-1017", verified:2, undecided:1, wrong:0, total:3,
})};
const rtHtml = modulePage(proof, {...data, informalizations:[rtEntry]});
assert.match(rtHtml, /Dragoman round-trip \(2\/3 rebuilt, 1 undecided · reader deepseek\/deepseek-v4\.1-flash-1017 · rebuild aaaaaaaaaaaa\)/);
assert.ok(!rtHtml.includes("roundtrip-notice"));

const rtNotRebuiltEntry = {...entry, origin:"dragoman-roundtrip", kind:"ai", roundtrip_json:JSON.stringify({
  grader_revision:"4193f440a716e6c6", rebuild_sha256:"b".repeat(64),
  reformalizer:"deepseek/deepseek-v4.1-flash-1017", verified:2, undecided:0, wrong:1, total:3,
})};
const rtNotRebuiltHtml = modulePage(proof, {...data, informalizations:[rtNotRebuiltEntry]});
assert.match(rtNotRebuiltHtml, /Dragoman round-trip \(2\/3 rebuilt, 1 not rebuilt · reader deepseek\/deepseek-v4\.1-flash-1017 · rebuild bbbbbbbbbbbb\)/);
assert.ok(!rtNotRebuiltHtml.includes("1 wrong"));
assert.ok(rtNotRebuiltHtml.includes('<p class="roundtrip-notice">We asked an AI to rebuild these statements in Lean from this text, and some attempts failed. That doesn&#39;t necessarily mean the text is wrong.</p>'));
assert.ok(!rtNotRebuiltHtml.includes("We checked 100 pages like this one at random"));

const deepseekNotice = '<p class="roundtrip-notice">An AI wrote this explanation. We checked 100 pages like this one at random, and 20 had an error, usually in a proof step. Check anything important against the Lean source.</p>';
const deepseekRhZeroWrong = {...rtEntry, writer:"deepseek/deepseek-v4.1-flash-1017"};
const deepseekRhZeroWrongHtml = modulePage(proof, {...data, informalizations:[deepseekRhZeroWrong]});
assert.ok(deepseekRhZeroWrongHtml.includes(deepseekNotice));
assert.ok(!deepseekRhZeroWrongHtml.includes("We asked an AI to rebuild"));

const deepseekRhWithWrong = {...rtNotRebuiltEntry, writer:"deepseek/deepseek-v4.1-flash-1017"};
const deepseekRhWithWrongHtml = modulePage(proof, {...data, informalizations:[deepseekRhWithWrong]});
assert.ok(deepseekRhWithWrongHtml.includes(deepseekNotice));
assert.ok(!deepseekRhWithWrongHtml.includes("We asked an AI to rebuild"));

const grhData = {...data, facts:[{path:"src/Main.lean",package:"grh-readable"}]};
const grhWrongHtml = modulePage(proof, {...grhData, informalizations:[{...rtNotRebuiltEntry, writer:"deepseek/deepseek-v4.1-flash-1017"}]});
assert.ok(grhWrongHtml.includes('<p class="roundtrip-notice">We asked an AI to rebuild these statements in Lean from this text, and some attempts failed. That doesn&#39;t necessarily mean the text is wrong.</p>'));
assert.ok(!grhWrongHtml.includes("We checked 100 pages like this one at random"));
console.log("Dragoman round-trip 3A byline passed.");

const highDensityHtml = modulePage(proof, {...data, informalizations:[{...entry, prose_density:94}]});
assert.match(highDensityHtml, /Prose density: 94%/);
assert.ok(!highDensityHtml.includes("identifier-heavy"));

const lowDensityHtml = modulePage(proof, {...data, informalizations:[{...entry, prose_density:76}]});
assert.match(lowDensityHtml, /Prose density: 76% \(identifier-heavy\)/);

const noDensityHtml = modulePage(proof, {...data, informalizations:[{...entry, prose_density:null}]});
assert.ok(!noDensityHtml.includes("Prose density:"));
console.log("Prose density byline passed.");

const wantedDefault = wantedPage(proof, [{rank:1, package:"riemann-hypothesis", path:"src/Main.lean", cut:10, spine_rank:1}], 1, 1);
assert.ok(wantedDefault.includes("Mathlib library modules are excluded; Most Wanted ranks proof-specific modules only."));
const wantedPkg = wantedPage(proof, [{rank:1, package:"zeta23", path:"Zeta23/Main.lean", cut:null, spine_rank:null}], 1, 1, "zeta23");
assert.ok(wantedPkg.includes("Mathlib library modules are excluded; Most Wanted ranks proof-specific modules only."));
console.log("Most Wanted disclaimer passed.");

const declBase = {
  package: "riemann-hypothesis",
  name: "RH.Demo.mainTheorem",
  path: "src/Demo.lean",
  start: 10,
  end: 20,
  kind: "theorem",
  kernel_mask: 1,
  signature: "theorem RH.Demo.mainTheorem : ∀ x : ℝ, 0 < x → x > 0",
};
const declWithSig = declarationPage(proof, {declarations: [declBase], sites: [], peers: [], outside: []});
const expectedDeclBlock =
  '<details open class="lean-signature"><summary>Lean signature (kernel-elaborated)</summary>' +
  "<pre><code>theorem RH.Demo.mainTheorem : ∀ x : ℝ, 0 &lt; x → x &gt; 0</code></pre></details>";
assert.ok(declWithSig.includes("</h1>" + expectedDeclBlock + '<p class="path">'));

const declNoSig = declarationPage(proof, {declarations: [{...declBase, signature: null}], sites: [], peers: [], outside: []});
assert.ok(!declNoSig.includes("lean-signature"));

const sigMembers = [
  {name: "RH.Demo.mainTheorem", signature: "theorem RH.Demo.mainTheorem : True"},
  {name: "RH.Demo.Alpha.shared", signature: "lemma RH.Demo.Alpha.shared : 1 < 2"},
  {name: "RH.Demo.Beta.shared", signature: null},
  {name: "RH.Demo.noSig", signature: null},
];
const sigNote = {
  ...entry,
  declarations_json: JSON.stringify(sigMembers.map(m => m.name)),
  informalization_html:
    "<h2>Overview of <code>RH.Demo.mainTheorem</code></h2><p>Full name match.</p>" +
    "<h3>Short suffix <code>mainTheorem</code></h3><p>Unique suffix match.</p>" +
    "<h3>Ambiguous <code>shared</code></h3><p>Must not inject.</p>" +
    "<h3>Disambiguated <code>Alpha.shared</code></h3><p>Unique two-part suffix.</p>" +
    "<h3>Missing <code>noSig</code></h3><p>Null signature must not inject.</p>",
};
const modWithSig = modulePage(proof, {...data, members: sigMembers, informalizations: [sigNote]});
const expectedMainModBlock =
  '<details class="lean-signature"><summary>Lean signature</summary>' +
  "<pre><code>theorem RH.Demo.mainTheorem : True</code></pre></details>";
const expectedAlphaModBlock =
  '<details class="lean-signature"><summary>Lean signature</summary>' +
  "<pre><code>lemma RH.Demo.Alpha.shared : 1 &lt; 2</code></pre></details>";
assert.ok(modWithSig.includes("</h2>" + expectedMainModBlock + "<p>Full name match.</p>"));
assert.ok(modWithSig.includes("</h3>" + expectedMainModBlock + "<p>Unique suffix match.</p>"));
assert.ok(modWithSig.includes("</h3><p>Must not inject.</p>"));
assert.ok(modWithSig.includes("</h3>" + expectedAlphaModBlock + "<p>Unique two-part suffix.</p>"));
assert.ok(modWithSig.includes("</h3><p>Null signature must not inject.</p>"));
const declListHtml = modWithSig.match(/data-module-declarations>([\s\S]*?)<\/div>/)[1];
assert.ok(declListHtml.includes(expectedMainModBlock));
assert.ok(declListHtml.includes(expectedAlphaModBlock));
assert.equal((declListHtml.match(/class="lean-signature"/g) || []).length, 2);

const modNoSig = modulePage(proof, {
  ...data,
  members: sigMembers.map(m => ({...m, signature: null})),
  informalizations: [sigNote],
});
assert.ok(!modNoSig.includes("lean-signature"));

const grhSigHtml = modulePage(proof, {
  ...grhData,
  members: [],
  signatures: [{name: "New.prod_euler_factor_ne_zero", signature: "theorem New.prod_euler_factor_ne_zero : True"}],
  informalizations: [{...entry, informalization_html: "<h2>D1. <code>New.prod_euler_factor_ne_zero</code></h2><p>Body.</p>"}],
});
assert.ok(grhSigHtml.includes('</h2><details class="lean-signature"><summary>Lean signature</summary><pre><code>theorem New.prod_euler_factor_ne_zero : True</code></pre></details><p>Body.</p>'));
console.log("Lean signature rendering passed.");
