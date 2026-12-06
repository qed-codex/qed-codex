---
{
  "module": "OAI/Yamabe/Surgery/SectorEstimates/Block.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/Block.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/Block.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Rectangular witnesses for high-torsion ramps

As the calibration clamp threshold `D` varies, high-torsion points have
to be either *bright* enough to use a Sobolev inequality, or *dark* enough
that the entire set has small volume compared to the current threshold.
This file gives a predicate on surviving points in the block construction:
such a point comes with sector coordinates and a rectangular witness
with controlled metric.

This predicate can be preserved by geometry modifications away from
`safeBlock`. In particular this is designed for ramps to be out of the
way of the arc twist.


### `safeBlock`

 Safe from arc modifications, defined blockwise. 

### `plot`

 Sector coordinates. The side bit tells whether to swap coordinates. 

### `box`

 Rectangle of width `2 * w` about the transverse momentum `y`
(normalized small/large aspect is allowed). 

### `Costs`

 Axis costs, with squared momentum widths as weights. 

### `Size`

 Certifies the rectangle with specified width and transverse position. The
volume-scale dichotomy does not use `S` except as a limit on depth. 

### `Witness`

 A safe ramp rectangle with controlled metric. 

### `SectorBounds`

 This block point is accounted for with a ramp rectangle. 
