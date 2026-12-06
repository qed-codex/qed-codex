---
{
  "module": "OAI/Yamabe/Localization/BoundaryCompactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/BoundaryCompactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/BoundaryCompactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# limiting parameter extension

Input: a family of solutions on X, in a fixed bundle B.
We have compactness in local frames at interior points from the
small-energy theorem. We have convergence already on the collar
in given local gauges.

We extend the bundle and solution to the ultralimit leaf.
This answers how local limits glue globally (up to change of bundle).
We also extend the given gauges on the collar through the missing leaf.


### `bun`

 Constant bundle. 

### `equation`

 Constant equation. 

### `inputs`

 limiting parameter of configurations: initially over the live set. 

 ## Collar data 

### `CollarLimit`

 The given gauges act into the constant bundle; we know convergence here. 

### `active`

 Behavior of the gauges on the live set.
This holds both in the constant bundle and in the extended bundle. 

### `extend`

 Extension, including extension of the given gauge on the collar. 

 # Boundary-relative Uhlenbeck convergence: conclusion 


# Boundary-relative Uhlenbeck convergence

This file exports the abstract compactness theorem used
for cut manifolds and fixed pieces of varying geometry.


### `Uhlenbeck`

 Smooth solutions with tiny energy, bounded spinor and convergence in
local gauges near the boundary converge modulo gauge near any given compact
set. The gauges can be prescribed on the boundary, up to an initial gauge. 
