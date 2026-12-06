---
{
  "module": "OAI/Yamabe/Localization/ProductPoincare.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ProductPoincare.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ProductPoincare.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Poincaré inequalities for localization

* `tensor`: horizontal and (some) vertical one-factor Poincaré bounds imply a product bound.
* `hardy`, `short_trace`: elementary one-dimensional weighted estimates.
* `signEstimate_of_hasPoincare`: the regular-label estimate for the pair of slit product
  blocks, given ordinary Poincaré on one factor.
* `globalize`: Poincaré is local on a connected compact domain.

All functions are bounded, but the bound is irrelevant in the estimates. Everything is
formulated on the ambient space (whole surface, whole coordinate plane) with domains
implemented by measure restrictions.


 ## Elementary convenience API for pairs of bounded measurable functions 

 ## Integral helpers 

 ## Concentration and tensorization 

### `Concentrated`

 Mean square fluctuation at most B. 

### `tensor`

 Poincaré on a product given horizontal and partial vertical estimates. Horizontal
estimates give an integrated bound on horizontal separation. Choose one good vertical fiber
both low-energy and horizontally well-placed, anchor the constant there, and apply triangle. 

 ## One-dimensional weighted estimate

The divergence identity works both for propagation along a short seam
and for weighted Poincaré on a fixed boundary coordinate chart. 

### `short_trace`

 Endpoint trace estimate for seams. 

### `hardy`

 One-dimensional Poincaré charging derivatives times boundary distance. 

 ## Coupling the two block means 

### `majorant`

 Dominate the squared seam trace deviation by a function with bounded integral.
This avoids separately proving trace measurability. 

### `GoodBlock.bootstrap`

 Once a mean is small in absolute terms, the near-zero condition
upgrades the signal squared norm to order of the energy. 

 ## Gluing local Poincaré estimates 

### `OnPatch`

 Poincaré on a patch, allowing the full energy on the RHS. 

### `globalize`

 Overlapping patches can be combined (compare constants/apex values on
the overlap); thus patches containing some chosen point are directed and a cover. 
