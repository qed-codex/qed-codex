import {sourceAddress} from "./fields.mjs";

const encoder = new TextEncoder();
const attribution = ["source", "license", "license_source", "copyright", "notice", "changes"];
const sessionHint = "qed-signed-in";

function stored(key) {
  try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
}

export async function mount(form, writerSlug) {
  if (form.dataset.mounted) return;
  form.dataset.mounted = "true";
  const {path:module, package:pkg, commit:pin, repo} = form.dataset;
  const fields = form.elements;
  const draftKey = "qed-draft:" + pkg + "/" + module;
  const status = form.querySelector("[role=status]");
  const article = form.querySelector("[data-preview-output]");
  const login = form.querySelector("[data-login]");
  const submit = form.querySelector("[data-submit]");
  const identity = form.querySelector("[data-identity]");
  const caption = form.querySelector(".submission-identity");
  const change = form.querySelector("[data-change]");
  const declared = new Set(Array.from(form.closest("main").querySelectorAll("[data-module-declarations] a"),
    link => new URL(link.href).searchParams.get("n")));
  const declarations = () => (fields.declarations?.value || "").split("\n").map(name => name.trim()).filter(Boolean);
  const callback = /^#contribute=[A-Za-z0-9-]{1,39}$/.test(location.hash);
  let handle = "", submitting = false, submitted = false, worker, generation = 0;

  let timer, pending = -1, visible = -1, rendered, ready = false;

  function updateFields() {
    const third = fields.origin.value === "other-author";
    form.querySelector(".third-party").hidden = !third;
    for (const key of attribution) fields[key].disabled = !third;
    fields.source.required = third;
    for (const key of ["source","license_source"]) {
      const field = fields[key];
      field.setCustomValidity(third && field.value && !sourceAddress(field.value) ? "Enter an absolute HTTP or HTTPS address without credentials." : "");
    }
    for (const key of ["copyright","changes"]) {
      fields[key].setCustomValidity(third && !fields[key].value.trim() ? "Enter the published attribution." : "");
    }
    form.querySelector(".certify span").textContent = third
      ? "This text is published under the licence I selected, and I have copied its notices exactly."
      : "I have the right to submit this under CC BY 4.0.";
    const writer = fields.writer.value;
    const slug = writerSlug(writer);
    fields.writer.setCustomValidity(writer && (!slug || writer !== writer.trim() ||
      /[\p{C}\p{Zl}\p{Zp}]/u.test(writer) || encoder.encode(slug).length > 210) ? "Enter a valid writer name." : "");
    const body = fields.markdown.value;
    fields.markdown.setCustomValidity(body && (!body.trim() || encoder.encode(body).length > 256000)
      ? "Enter Markdown within the 256,000-byte submission limit." : "");
    if (fields.declarations) {
      const unknown = declarations().find(name => !declared.has(name));
      fields.declarations.setCustomValidity(unknown ? "Unknown declaration in this module: " + unknown : "");
    }
    submit.disabled = submitting || submitted || !handle || !form.checkValidity();
  }

  function showIdentity(account) {
    if (account !== handle) { submitted = false; invalidate(); }
    handle = account;
    identity.textContent = account ? "Signed in as @" + account : "";
    login.hidden = Boolean(account);
    caption.hidden = !account;
    submit.hidden = !account;
    try {
      if (account) sessionStorage.setItem(sessionHint, "true");
      else sessionStorage.removeItem(sessionHint);
    } catch {}
    updateFields();
  }

  if (callback) {
    const saved = stored(draftKey);
    if (saved) {
      for (const name of ["writer","origin","declarations",...attribution]) {
        if (fields[name] && typeof saved[name] === "string") fields[name].value = saved[name];
      }
      fields.markdown.value = saved.body || "";
      fields.rights.checked = saved.rights === true;
    }
    history.replaceState(null, "", location.pathname + location.search + "#contribute");
  }
  if (location.hash === "#contribute") form.scrollIntoView();
  function saveDraft(event) {
    const draft = Object.fromEntries(["writer","origin",...attribution].map(key => [key,fields[key].value]));
    Object.assign(draft,{body:fields.markdown.value,declarations:fields.declarations?.value || "", rights:fields.rights.checked});
    try { sessionStorage.setItem(draftKey, JSON.stringify(draft)); }
    catch {
      if (draft.body) {
        event.preventDefault();
        status.textContent = "Copy your draft and clear the Markdown field before signing in. This browser could not save it.";
      }
    }
  }
  change.onclick = saveDraft;
  login.onclick = event => {
    saveDraft(event);
    if (!event.defaultPrevented) location.assign(change.href);
  };

  function paint(result) {
    if (result.error) article.replaceChildren();
    else article.innerHTML = result.html;
    status.textContent = result.error || "Preview ready.";
  }
  function warm() {
    if (worker) return;
    worker = new Worker("/submission/preview.mjs",{type:"module"});
    worker.onmessage = ({data}) => {
      if (data.ready) {
        ready = true;
        if (fields.markdown.value) render();
      } else if (data.warmup && data.error) {
        worker.terminate();
        worker = null;
        ready = false;
        if (visible === generation) status.textContent = "Could not load the preview. Try Preview again.";
      } else if (data.request === generation) {
        rendered = data;
        if (visible === generation) paint(data);
      }
    };
    worker.onerror = () => {
      worker.terminate();
      worker = null;
      ready = false;
      pending = -1;
      if (visible === generation) status.textContent = "Could not load the preview. Try Preview again.";
    };
    worker.postMessage({warmup:true});
  }
  function render() {
    if (!ready || pending === generation || !fields.markdown.validity.valid || !fields.markdown.value) return;
    const file = ["packages",pkg,"informalizations",...module.split("/"),(handle || "preview")+"--"+(writerSlug(fields.writer.value) || "writer")+".md"];
    const source = fields.origin.value === "other-author" && sourceAddress(fields.source.value) ? fields.source.value
      : repo + "/blob/main/" + file.map(part => encodeURIComponent(part).replace(/[!'()*]/g,
        c => "%" + c.charCodeAt(0).toString(16).toUpperCase())).join("/");
    pending = generation;
    worker.postMessage({body:"\n"+fields.markdown.value+"\n",source,request:generation});
  }
  function invalidate() {
    generation++;
    rendered = undefined;
    clearTimeout(timer);
    article.replaceChildren();
    if (worker) timer = setTimeout(render, 200);
  }
  for (const event of ["pointerdown","focusin","preview-warmup"]) form.addEventListener(event, warm, {once:true});
  form.addEventListener("input", event => {
    submitted = false;
    if (["markdown", "writer", "origin", "source"].includes(event.target.name)) {
      invalidate();
      status.textContent = "";
    }
    updateFields();
  });
  form.addEventListener("change", () => {
    submitted = false;
    updateFields();
  });
  fields.origin.addEventListener("change", () => {
    fields.rights.checked = false;
    updateFields();
  });
  form.querySelector("[data-preview]").onclick = () => {
    updateFields();
    if (!fields.markdown.reportValidity() || fields.declarations?.reportValidity() === false) return;
    visible = generation;
    if (rendered) return paint(rendered);
    status.textContent = "Rendering preview…";
    warm();
    render();
  };
  form.onsubmit = async event => {
    event.preventDefault();
    if (submitting || submitted || !handle || !form.reportValidity()) return;
    submitting = true;
    updateFields();
    try {
      const metadata = {pkg,module,pin,login:handle,writer:fields.writer.value,origin:fields.origin.value,declarations:declarations(),rights:fields.rights.checked};
      if (metadata.origin === "other-author") for (const key of attribution) metadata[key] = fields[key].value;
      status.textContent = "Submitting… please wait, do not refresh or close this tab.";
      let response = await fetch("/api/submit",{method:"POST",headers:{"Content-Type":"application/x-qed-note"},
        body:new Blob([JSON.stringify(metadata),"\n",fields.markdown.value])});
      if (response.status === 202) response = await fetch("/api/submit",{method:"POST",
        headers:{"Content-Type":"application/json"},body:JSON.stringify(await response.json())});
      if (response.status === 401) showIdentity("");
      const pr = await response.json();
      if (!response.ok) throw Error(pr.error);
      submitted = true;
      const link = document.createElement("a");
      link.href = pr.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "pull request #" + pr.number;
      status.replaceChildren("Submitted — ", link, " created for maintainer review.");
      try { sessionStorage.removeItem(draftKey); } catch {}
    } catch (error) { status.textContent = error.message || "Could not confirm the submission."; }
    finally { submitting = false; updateFields(); }
  };
  updateFields();
  if (callback || stored(sessionHint)) {
    try {
      const response = await fetch("/api/login?session=1",{cache:"no-store"});
      showIdentity(response.ok ? (await response.json()).login : "");
      if (!handle && callback) status.textContent = "Sign in again to submit your draft.";
    } catch { status.textContent = "Could not verify your sign-in. Your draft is still here."; }
  }
}
