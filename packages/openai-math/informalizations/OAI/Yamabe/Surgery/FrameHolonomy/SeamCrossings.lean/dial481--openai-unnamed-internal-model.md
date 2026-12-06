---
{
  "module": "OAI/Yamabe/Surgery/FrameHolonomy/SeamCrossings.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FrameHolonomy/SeamCrossings.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FrameHolonomy/SeamCrossings.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Horizontal sections, II: transitions across seams

Work with an abstract `QuotientMaps`, which provides maps from the two blocks
and equations they satisfy at the seams. Compare frames across each
seam over two ranges:

* the awning (thick front bases);
* each collar of the base.

This gives the seam weights (`BlockSections.seam`) and the jump formula for the
frames in the collars (`BlockSections.cornerSection_jump`).



## Pushing out of thin collars

To compare across a seam we first work outside the region of cuff rotations.
Here we check that a suitable thick part of the front half is connected,
and select launch points for comparing across each collar.


### `thick`

 Front interior avoiding all edges, at depth at least `ρ` in every cuff. 

### `launch`

 Launch base on a cuff, raw angle 0. 

### `off_edge_zero`

 The edge to be drilled is met only on cuffs 1 and 2, at half angle. 


## Crossing over thick regions

We isolate here just the seam formulas needed to compute transitions.
They concern two overlapping ranges:

* Over thick front bases (the "awning"), no rotation; the image base
  is in a known half. Use the real lift of the shear.
* Down each cuff collar, use continuous lifts of the rotations.

This section handles the first range.


### `source`

 Source point in a glued face, fiber coordinate `a`, base `x`. 

### `target`

 Point in the matched face with the given coordinates there. 

### `aw`

 Target fiber angle on the awning. 

### `destFiber`

 Target fiber angle on the collar, with base angle `b`. 

### `destBase`

 Target base angle on the collar. 

### `QuotientMaps`

 Projection of blocks and exterior inclusions used in the jump calculation. 

### `seam`

 Transition constant across a seam, based on the awning. 

### `match_ratio`

 Compare frames over two parameterizations into paired blocks. 

### `visible`

 Inclusion at a glued pair in an open face, by checking avoidance of
the drilled arc on the relevant side. 


## Crossing in collars

Extend the transition calculation through the cuff rotations and down
to the corners. For an arc seam we restrict to angles avoiding the arc.
The interval of angles can drift as we traverse a rotation; nevertheless
the comparison region remains connected.


### `Slit`

 Does this collar need a slit for a drilling arc? 

### `arcAngle`

 Base angle on the arc side (irrelevant on seams without the arc). 

### `corr`

 Correction at target base cuff `k`. 


## Reading off the weights

