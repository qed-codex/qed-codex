---
{
  "module": "OAI/Yamabe/Localization/ClosedLocalization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ClosedLocalization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ClosedLocalization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Closed manifolds: from localization energy to guarded and released islands.

We work at the smooth level. In particular nothing in this file appeals
to a degree transport lemma. We need *all* the guarded solutions to form
an island, not just compactness of the family over one gauge class.
A posteriori guard is simultaneously open and closed among solutions.


 ## Guarded island lemma 

### `compact_mod_gauge`

 Uhlenbeck compactness for a sequence on the path. 

### `isolatedLocusOn_of_clamped`

 A clamp function can pick out an island provided:
* it's invariant and continuous under smooth convergence,
* the prospective island is free and misses the level set,
* clamp implies uniform pointwise spinor bound and small ASD curvature energy. 

 ## Bookkeeping 

### `SmallEnergyHypotheses`

 Input at one point of a closed equation path. 

### `guard_iff_exact`

 At the exactly calibrated geometry, the guarded solutions are precisely
the parallel regular ones; no additional guard estimate on canonical data
is needed to apply the seed theorem. 

### `closing`

 For released equations we can apply the clamp argument with a
constant negative clamp function. This yields compactness of the
_unrestricted_ target-charge solution space on each combined bundle.
The energy estimate also excludes lower charges (on the grid). 

 ## Clamped path 

 ## Putting it together 

### `effective`

 Energy clamping yields the required closed-manifold islands. 
