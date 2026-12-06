---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/SurfaceConvertedData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceConvertedData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceConvertedData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Conversion of a pants end to a cusp

Modify the hyperbolic geodesic collar within a fixed width in momentum,
through profiles of exactly zero weighted torsion. The partner function `V`
interpolates monotonically between the pin inner end and hyperbolic outer end;
this ensures positivity of `U=V'/p`. All profiles agree exactly on overlap zones.


### `converted`

 Convert between hyperbolic outside `2*convertWidth` and pin inside
`convertWidth` (or cusp for `s ≤ 0`). Valid for `s < convertWidth` and
either `s>0` or `p≠0`. 
