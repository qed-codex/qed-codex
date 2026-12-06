---
{
  "module": "OAI/Yamabe/Surgery/FrameHolonomy/BlockPaths.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FrameHolonomy/BlockPaths.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FrameHolonomy/BlockPaths.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Horizontal sections, I: individual blocks

The central object below is `HorizontalSection`, a system of four horizontal frames on
a pants-product block. We prepare two ingredients:

* `Radial` contractions of hexagons, their edges and products;
* the `hat` rule for extending frames over unwrapped cuffs.

We then prove the existence of `HorizontalSection`, analyze its transitions, and extend
to cuffs. In particular `HorizontalSection.cornerSection` lives on a product of two unwrapped
cuff charts.



## Radial interpolation criterion

`Radial a b` says there is a continuous contraction on `a` that immediately
enters `b`. Every set sandwiched between `a` and `b` has the same property.



## Hexagon radial contractions


### `dotSeamChart`

 Chosen points on ears, used as frame anchors. 

### `halfOpen`

 Interior of a half, away from ears too. 

### `radial_hex`

 Generic interpolation in a hexagon. It suffices to check any extra
constraint for points in the side with the right Klein coordinates. 

### `coreOffEdge`

 Healthy bases: away from the potential drilling arc.
We can use this same dense connected set even on undrilled faces. 


## A half-interval extension rule

We compute frames over an unwrapped circular coordinate directly from
the two frames on its halves. The input `r : Fin 3 → G` prescribes left
jumps between those frames.


### `band`

 Closed band around a front (`b=false`) or rear (`b=true`) center. 

### `cell`

 Deterministic choice of band; ties go to the front. 

### `period`

 Period weight for cuff `i`. 

### `hat_band`

 Formula on every closed band. Adjacent formulas match if the
jumps at the two possible overlap endpoints are correct. 


## Horizontal extension on unwrapped cuffs


### `ribbon`

 Valid cuff arguments inside a closed block. 

### `horizontal_hat`

 The extension is horizontal, provided both frames are horizontal on
their (closed, overlapping) patches, and have the prescribed jumps. 


## Four horizontal frames on a block

Choose frames over the four products of halves, normalizing them to
agree at a common anchor. Analyze their jumps on overlaps. Extend
the frames over unwrapped cuffs.


### `BetweenCoreProducts`

 Domains on a block include its interior and might arbitrarily
include or exclude points of its boundary. 

### `HorizontalSection`

 Four normalized frames for the given transport. 

### `swap`

 Reverse the order of the pants factors. 

 ### Jumps 

 ### Cuff frames 

 ### Descent on a block 

### `horizontal_cover`

 Horizontal sections can be constructed on members of a finite
relatively closed cover. 
