---
{
  "module": "OAI/Yamabe/Localization/PropagationDefs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PropagationDefs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PropagationDefs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Propagation on two slit product blocks

This is the part of the localization proof that forces the regular equality orbit, as opposed
to either of the two singular orbits. We do this using only integral estimates. There is
a weighted Poincaré inequality on a pair of pants `P` charging only derivatives multiplied by
distance to the edge. We tensorize on each product `P × P`, allowing for the twist surgery:
control is needed on almost every fiber of the first pants and on a positive fraction (the
"safe set") of fibers of the second pants.

The two blocks are coupled by two seams, witnessing compares-the-same and compares-opposite
for the labels. A seam consists of a family of bridges. Each bridge is an interval on each
side and endpoint comparisons between sides. One only needs the measure of the bridges after
restriction and the energy bound in the direction along the bridge.


### `PairBound`

 Uniform upper bound on a pair of functions. No control of that bound as the pinching scale
varies is needed (only used for integrability). 

### `GoodBlock`

 `f` is the sign indicator (≈ 0, +1, or -1), `e` is its control energy.
`c` is a lower bound on the safe-set measure. `near_zero` bounds a quadratic penalty for
deviations far from the sign set in the following simplified form:
if `f` is small, then `f² ≤ C * e`. 

### `GoodSide`

 Each half of a seam. `ρ` is the short scale; one expects the energy << `ρ`. The parameter
`t` runs through (0,ρ); `γ(z,t)` is its location in the corresponding block. No assumptions on
the maps at `t=0`; use traces `w` instead. 

### `GoodBridge`

 Endpoint signs. 

### `SignEstimate`

 Conclusion template: with sufficiently small energy per short scale, control the signal
by energy (so force regular-orbit label almost everywhere as energy tends to zero). 
