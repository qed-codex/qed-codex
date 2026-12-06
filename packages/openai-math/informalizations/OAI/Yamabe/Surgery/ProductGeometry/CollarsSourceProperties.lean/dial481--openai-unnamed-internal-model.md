---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/CollarsSourceProperties.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarsSourceProperties.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarsSourceProperties.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Interface: thick seam recipe from shear

Intermediate input for the seam system. The shear side of a seam:
common requirements, explicit coframe on toric overlap, agreement
with shear-pullback product at zero. The rotation side will match it.


### `ShearLaw`

 At overlap with the toric region. `d` is minus the angular twist. 
