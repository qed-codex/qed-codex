---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CompactnessSmooth.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessSmooth.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessSmooth.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth limit from rapid decay

For a family of solutions of a first-order evolution equation with
quadratic nonlinearity on the three-torus, deduce compactness in
all orders (in `FilterLimit` form) from uniform rapid decay of the spatial
Hartley coefficients.

At each high Sobolev level, compact containment follows from decay.
We obtain continuity and a strong ODE via pointwise evaluations.
All time derivatives then follow inductively, using
`SmoothOn_succ_of_interval` to obtain extendible smoothness at time zero.


### `Rapid`

 Conditions for an all-orders bootstrap on a closed interval. 

### `field`

 Pointwise ultralimit at level s. 

### `rhs`

 Sobolev-level evolution vector field. 

### `rapid_smooth`

 If all coefficient decay bounds hold uniformly on shorter intervals,
an ultralimit is smooth up to time zero. 
