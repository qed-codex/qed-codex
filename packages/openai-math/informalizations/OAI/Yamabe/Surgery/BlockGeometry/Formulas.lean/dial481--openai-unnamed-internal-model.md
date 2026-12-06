---
{
  "module": "OAI/Yamabe/Surgery/BlockGeometry/Formulas.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Formulas.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Formulas.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Recipes on the limiting strata of the blocks

 Here we set up the pullback formalism
for germs of recipes, and the recipes in toric rectangles.
We also describe the strata and charts of interest, culminating in:

* `Parameters`: fixed choices, including toric data with shrinking overlap
  cutoff, and with the thick seam panels.
* `Parameters.formula`: our prescription by stratum.
* `Assembled`: what it means for a graded family of recipes to realize this
  prescription at all strata. In the next module we verify such a realization
  exists, by gluing.



## Pulling recipe germs


### `CalibrationField`

 A path of recipes as D varies. 

### `CalibrationFamily`

 A sheet for each depth parameter R. 

### `fit_via`

 Transfer a signed fit through a commutative square. 

### `agree_chart`

 Pull a limiting agreement question into coordinates. 

### `quad`

 Quadrant. 

### `Affine`

 A transition on the momentum-angle coordinates; affine in the angles. 

 ### Regularity and bounds 


## Strata and edge charts


### `Edge`

 One edge label (in the raw blocks, not the glued manifold). 

### `half`

 Collar coordinates for the closed blocks. 

### `cut`

 Oriented seam of either edge. 

 ### Classification 


## The formulas on strata


### `Parameters`

 A scenario: compatible choices of data for our block geometry.
We have toric constructions uniformly for all sufficiently large R,
using overlap parameter δ possibly depending on R but converging to 0. 

### `pitch`

 Seam pitch. 

### `face`

 Edge formula (collar coordinates). 

### `piece`

 Sector formula. 

### `bulk`

 Formula on block interiors. 

### `formula`

 The blockwise formulas. 

### `base_pitch`

 Base pitch of the sector's x ray matches. 

### `change_pitch`

 Switch from formulas indexed by width to those indexed by R. 

### `piece_swap`

 Swap the corner formula. 

### `Assembled`

 Successful gluing. The fields characterize agreement with each of the
local formulas, in its own chart coordinates. 

 ### Fixed rectangles 

### `Covered`

 Uniform corner agreement on a rectangle. 
