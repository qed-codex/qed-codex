---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/CollarConditions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarConditions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarConditions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Geometry along the thick part of an open seam

Part of the `M` geometry of the block manifold in `B`. In a standard
face chart (normal cuff coordinates × transverse pants), we seek an
almost-Kähler recipe for small positive pin widths. We need two such
recipes per seam, agreeing as germs across the seam. They should
match the block-interior and toric geometry, and have bounded weights
and tiny weighted torsion.

Here is the interface common to either side of a seam.


### `cusped`

 Exact model overlapping block interior. 

### `static`

 Product model with pin of width `s`, before shear and rotation. 

### `CalibrationBoundsAt`

 Smooth validity and the estimates. Constants: weight bound `B`,
general local bound `C`, small weighted-torsion tolerance `η`.

Here `w` will be a recipe at some fixed width. In particular
we need regularity as a *constant* family in the eventual threshold
parameter, not jointly over widths. 

### `CollarConditions`

 Valid locally at each interior transverse point as pin width
`s → 0+`, with signed normal momentum near zero.
Exact outside depth 0.6 (for overlap, including arc band). 
