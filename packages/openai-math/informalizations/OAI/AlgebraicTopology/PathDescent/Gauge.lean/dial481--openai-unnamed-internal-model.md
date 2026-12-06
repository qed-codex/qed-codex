---
{
  "module": "OAI/AlgebraicTopology/PathDescent/Gauge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Gauge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Gauge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


A gauge acts on transport from x to y by multiplying on the left by v(x) and on the right by
the inverse of v(y). Homotopic maps induce pullbacks related by such a gauge, obtained by
evaluating transport on the homotopy paths.


### `pathClass`

 An arrow representing a path (in general not relatively-based, so endpoints included below). 

### `evalPath`

 Evaluate a path (idiomatic wrapper to write endpoints or param paths). 
