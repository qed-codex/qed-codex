---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/ShearedCoframe.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearedCoframe.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearedCoframe.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# AK recipe on a sheared collar

Given a smooth seam shear with angle a, we want to correct to
the shear-pullback geometry at momentum zero, but keep the
original product form at large absolute momentum. We will do this
using a momentum warp f.

Here we define the two surface calibration factors and give pointwise results.


### `proj`

 Corrected normal projection. 

### `δ`

 Corrected normal angle form. 

### `torsion`

 Correction to weighted torsion, relative to the pin recipe. 


## Exact agreement when the warp is linear

