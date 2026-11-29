import {loadPyodide} from "./runtime/pyodide.mjs";

async function initialize() {
  const py = await loadPyodide({indexURL:new URL("./runtime/", import.meta.url).href});
  await py.loadPackage(["mistune", "latex2mathml", "nh3"]);
  const source = await fetch(new URL("./informalizations.py",import.meta.url));
  if (!source.ok) throw new Error("Renderer unavailable");
  py.runPython(await source.text());
  // Marshal strings via Python globals, keeping Markdown out of executable source.
  return py;
}

let ready;
self.onmessage = async ({data}) => {
  try {
    const py = await (ready ??= initialize());
    if (data.warmup) {
      postMessage({ready:true});
      return;
    }
    py.globals.set("body", data.body);
    py.globals.set("source_url", data.source);
    const result = py.runPython(`import json
try:
    result = {"html": render_informalization(body, source_url)}
except ValueError as error:
    result = {"error": str(error)}
json.dumps(result)`);
    postMessage({...JSON.parse(result),request:data.request});
  } catch (error) { ready = undefined; postMessage({error:String(error),warmup:data.warmup,request:data.request}); }
};
