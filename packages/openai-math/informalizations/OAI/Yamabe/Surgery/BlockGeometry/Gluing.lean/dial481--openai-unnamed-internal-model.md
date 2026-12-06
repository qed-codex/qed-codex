---
{
  "module": "OAI/Yamabe/Surgery/BlockGeometry/Gluing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Gluing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockGeometry/Gluing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gluing the recipes

Given a Parameters, we realize the prescriptions on all strata
(`Parameters.build`). We also calculate the recipe in certain one-deep
regions (`Assembled.band`).

First we show that each lower-stratum recipe agrees with the
higher-stratum recipe at nearby fixed points of the higher
stratum. The momenta which become positive there separate
from the bottom scales; the recipes simplify to match.

* Corner → edge: matches plain toric.
* Corner → bulk: toric is the product cusp there.
* Edge → bulk: the edge panel is the cusped model there.

For all of these we are checking ambient germ agreement as
R tends to infinity, uniformly with respect to threshold.
This allows the `glue` result of `Germ` to be applied.



## Diagonal toric formula at corners

If we are where the plain formula holds, and shear amount on that ray is
zero, we have a product as germs. The active pin only appears in the ray
coordinate. In particular the second ray (always target) can be used.


### `Parameters.cusp_corner`

 With both momentum coordinates limiting to positive, both profiles
are cusp profiles. 


## Corner formula overlaps with edge formulas

The overlaps are at points where one momentum tends to zero and the other
is standard positive. Here the toric recipe equals a plain (sheared) model,
and this is also what the edge recipe gives.


### `eventually_plain`

 The toric formula is plain for standard positive second momentum. 

### `overlap`

 In sector coordinates (or swapped coordinates), compare with the edge
formula, also tracking the pull through the chart transition. 

 ## Overlaps with bulk 

 ## Glue 

### `build`

 Glue all the local recipes. 


## The reserved band


### `band_below`

 The active interval lies below any positive limiting momentum. 

### `band_face`

 The band reserved for surgery: x region, away from cuffs. 

### `Assembled.band`

 The exact pre-restoration formulas on the active band:
the seam formula handles any compact interior transverse region;
in corner charts, the two joins are special sectors, where the
diagonal plain formula covers the full band. 
