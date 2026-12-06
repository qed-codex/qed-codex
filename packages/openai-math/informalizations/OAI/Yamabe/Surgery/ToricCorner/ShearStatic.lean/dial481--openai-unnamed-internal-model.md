---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ShearStatic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearStatic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearStatic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The overlap of the toric metric with the seam chart. One has a static pin across the seam
and (after accounting for a transverse shear) a cusp metric in the other direction. The shear
itself is turned off outside a fixed multiple of the pin width. We take that multiple larger
than certain constants used for ramp estimates.


### `wave`

 Wave using which one turns off a shear outside a pinning collar. The
transition is supported in the normal interval from `2 * ExceptionalProfile.cut` to
`3 * ExceptionalProfile.cut`, measured in units of pin width. 

### `shearShift`

 Scaled wave in original momentum units. 

### `Seam.plain`

 Static-width ray model for the overlap with a seam chart. 
