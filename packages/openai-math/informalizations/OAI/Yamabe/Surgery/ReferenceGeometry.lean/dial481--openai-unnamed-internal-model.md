---
{
  "module": "OAI/Yamabe/Surgery/ReferenceGeometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ReferenceGeometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ReferenceGeometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Reference geometry geometry

A closed family before drilling; ramp/Hardy hypotheses packaged by Energy's
`HybridGeometry.GeometricEstimates`, etc. Includes exceptional corner profile and presentation.


### `ReferenceConstants`

 Reference geometry constants, allowed to depend on tolerance but uniform in scale. 

### `ReferenceGeometry`

 Data promised for large `R`, with bound `B` fixed before tolerance `η`.
The family is parametrized by threshold `D`, used from maxDepth down to 1.01.
Guard scale = exp(-D * R), slack = exp(-ε * R).

This promise describes the geometry globally, and the exceptional chart
on a ball of radius uniform in `R`, large compared to the exp(-R) pin core. 
