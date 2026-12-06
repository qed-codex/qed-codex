---
{
  "module": "OAI/Yamabe/Cohomology/TraceConstruction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/TraceConstruction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/TraceConstruction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Construction of the trace

Atlas boxes meet the abstract local-generator hypotheses by the Euclidean
Thom computation and local generator compatibility. This supplies all the trace,
duality and Gysin results.


### `tr_spec`

 Trace normalization and vanishing on coboundaries. 

### `pd`

 Trace pairing detects compactly supported cohomology. 

### `tr_signed`

 Evaluation by signed point count. 

### `tr_gysin`

 Gysin compatibility, tangent first. We only need `i` to identify
with an open subset of the zero fiber (implicit in `ProductCharts`
and injectivity), and support conditions are relative to this fiber. 
