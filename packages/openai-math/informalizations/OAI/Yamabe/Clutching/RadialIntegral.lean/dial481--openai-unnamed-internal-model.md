---
{
  "module": "OAI/Yamabe/Clutching/RadialIntegral.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/RadialIntegral.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/RadialIntegral.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Radial Chern–Weil calculation

Coordinate calculation for normalization of the charge on a generating
clutch. We work directly with the formula for curvature (`cutF`) from the
cutoff connection in quaternion coordinates. Computes the radial integral,
the moving frame, and logarithmic derivative pieces used there.


### `radial`

 Half radial Chern–Weil numerator (in the moving frame) of the cut-off pure-gauge unit clutch. 

### `cutF`

 Pure imaginary quaternion formula for the curvature of
`A = χ(‖x‖) * (u⁻¹ du)` via Maurer–Cartan. 
