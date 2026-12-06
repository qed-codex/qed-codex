---
{
  "module": "OAI/Yamabe/Surgery/BlockGeometry/Compatibility.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Compatibility.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Compatibility.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Geometry positioned on the raw blocks

This package is used between the toric/seam construction and work on the arc.
Agreement across each seam means agreement (including the threshold family)
as germs on the ambient extensions. Thus, after descent, the unsigned
almost-Kähler data are smooth also around all corner tori. Here we retain a
signed area choice on each block.


### `BlockFamily`

 A path of block fields; first argument is the threshold parameter D. 

### `BoundsAt`

 Family smoothness and bounds at a point. 

### `UniformBounds`

 Complete pre-twist block package (band/product assumptions separately).
All constants independent of D and R; R is here supplied as a probe depth. 
