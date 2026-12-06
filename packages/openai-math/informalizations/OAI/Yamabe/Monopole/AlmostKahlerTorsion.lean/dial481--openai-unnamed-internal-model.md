---
{
  "module": "OAI/Yamabe/Monopole/AlmostKahlerTorsion.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerTorsion.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerTorsion.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Well-definedness and invariance of torsion sizes

Evaluate an invariant vector formula for the short part. With b = torque
in an adapted frame θ, u = θ⁻¹ Re b, v = θ⁻¹ Im b, we have

  4 short(b)² = ‖b‖² − 2 ω(u,v).

The vectors u,v express the real and imaginary parts of the map on covectors
α ↦ N ∧ α, scalarized by common oriented volume.


### `frame`

 The dual frame to a coframe θ. 

### `wedge_wedgeCoefficients`

 Pairing with a complex one-form in the oriented frame. 

### `vec`

 The real vector corresponding to a chosen real component of the torque. 
