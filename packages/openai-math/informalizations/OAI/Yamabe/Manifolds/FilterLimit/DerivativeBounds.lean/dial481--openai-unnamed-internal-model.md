---
{
  "module": "OAI/Yamabe/Manifolds/FilterLimit/DerivativeBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/DerivativeBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/DerivativeBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth convergence from derivative bounds

On locally convex sets in finite-dimensional spaces, pointwise convergence plus
locally uniform derivative bounds through order n+1 implies locally uniform convergence
through order n. This file proves it for the joint filters on the product of the parameter
space and the spatial domain.

* `taylor_of_tendsto`: proposed locally uniform limits of derivatives do form a Taylor
  series for the pointwise limit.
* `tendsto_iterated_of_bounded`: when given bounds instead, along ultrafilters get
  locally uniform limits by compactness and equicontinuity; deduce convergence for
  the original filter by uniqueness of derivatives.


### `mvt_eventually`

 Apply the mean-value estimate uniformly in parameters. 

### `hasFDerivWithinAt_of_tendsto`

 Joint convergence of derivatives at one point plus pointwise convergence of functions
nearby yields a derivative of the limit, up to the boundary. 

### `tendsto_prod_of_bounded_deriv`

 Local joint bound on derivatives upgrades pointwise convergence to joint. 

### `continuousOn_of_tendsto`

 If a family converges jointly toward a limiting function at each point of a set,
the limiting function is continuous there (regardless of regularity of the family). 

 ### Taylor series 

### `taylor_of_tendsto`

 Joint limits of a family of Taylor series form a Taylor series for the limit. 

### `tendsto_limUnder_of_bound`

 Ultrafilter convergence in a proper normed space from an eventual bound. 

### `tendsto_iterated_of_bounded`

 Smooth convergence through order `n` from pointwise convergence and locally uniform
bounds through order `n+1`. 
