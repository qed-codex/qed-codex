---
{
  "module": "OAI/Yamabe/Boundary/TorusJetDefs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetDefs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetDefs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Tangential Fourier coefficients encode the trace of each normal derivative on the three-torus.


### `prependNormal`

 Prepend normal coordinate to a tangential triple. 

### `Bulk`

 Bulk field space (local shorthand). 

### `Edge`

 Trace space. Same as `Yamabe.Boundary.Trace`. 

### `RapidDecay`

 Fourier coefficients yielding smooth fields. 

### `row`

 Tangential Hartley coefficient `k` on the slice of normal coordinate `t`.
Well-defined even at low regularity `m ≥ 1`, when the field needn't be continuous. 

### `traceCoefficient`

 Tangential coefficients of the normal jet component of order `i`. 

### `traceL`

 Trace operator for the `i`th normal derivative.
Used only in range `i < m`. 

### `HasJointExtension`

 Right inverse property for the joint trace (one column at a time),
preserving smoothness. 
