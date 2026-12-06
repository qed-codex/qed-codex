---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/Labels.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/Labels.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/Labels.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local corner sector labels

The estimates use only sector coordinates (positive quadrant), side decorations,
and the developed linear coordinates supplied by the topology.


### `PitchClass`

 Depth class for interpolation along a sector ray. 

### `Seam`

 Source sector accommodates the metric angular shear. 

### `Sector`

 Label on one quadrant. x-ray means pinning in x, i.e. ray x=0.

`frame` maps quadrant column momenta into the global developed plane at
a non-exceptional corner only (give any frame if `exc`).


### `Bend.crossZ`

 The transition across x=0 to the adjacent quadrant, in corresponding
coordinate order (pin x, transverse y). 
