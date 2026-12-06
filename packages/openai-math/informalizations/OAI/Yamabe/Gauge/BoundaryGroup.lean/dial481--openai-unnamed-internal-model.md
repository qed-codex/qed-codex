---
{
  "module": "OAI/Yamabe/Gauge/BoundaryGroup.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/BoundaryGroup.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/BoundaryGroup.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Boundary gauge group

We use Sobolev gauge transformations on the boundary torus at trace regularity
`H^(m-1/2)`, in a trivialization. This group contains actual maps for pointwise
formulas. Smoothness of operations, exponential and logarithm reduces to
Nemytskii estimates. We avoid local patching by using a global matrix embedding
of the fiber and a tubular-neighborhood retract.


### `GaugeTrace`

 Boundary gauge transformations at `H^(m-1/2)`. Use at high `m`. 

### `matrix`

 Regard as a matrix-valued trace map. 

### `retract`

 Retraction from matrices, smooth near gauge matrices. 

### `ofSmooth`

 Include smooth gauges. 

 ## Group 

 ## Evaluation 

 ## Lie group 

 ## Density 

### `dense_smooth`

 Smooth gauges are dense in the trace boundary group. Approximate in the ambient
trace space, then project back by the pointwise tubular neighborhood retract. 
