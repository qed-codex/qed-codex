---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpinData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpinData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpinData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Interpolating a Dehn twist

Rank-one coframe on a pair of cylinders. Coordinates (p,t,u,θ).
Compared to the hyperbolic cylinder coframe, rotates the first cylinder
(shears dt) with cutoff b on the second.


### `rotate`

 Full rotation. 

### `db`

 Cutoff derivative on the second cylinder, pulled to both. 

### `spin`

 Explicit coframe and torsion. G' = p g'. 
