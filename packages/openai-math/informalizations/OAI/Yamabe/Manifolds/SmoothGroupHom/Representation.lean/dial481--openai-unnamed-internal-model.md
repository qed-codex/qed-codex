---
{
  "module": "OAI/Yamabe/Manifolds/SmoothGroupHom/Representation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothGroupHom/Representation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothGroupHom/Representation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth linear representations

We encode a representation of a smooth group on a real normed vector space
by a smooth homomorphism to GL. This file contains some basic constructors.
Completeness or finite dimension are not needed.

* `SmoothGroupHom.trivialGL G E`
* `SmoothGroupHom.conjGL ρ e`: move along a continuous linear equivalence
* `SmoothGroupHom.prodGL ρ σ`: direct sum (prod norm)
* `SmoothGroupHom.arrowGL ρ σ`: continuous linear maps
* `SmoothGroupHom.piGL ρ`: finite product

See `OAI.Yamabe.Manifolds.SmoothGroupHom.RepresentationDerivative` for formulas expressing their differentials.


### `trivialGL`

 Trivial representation. 

### `conjGL`

 Transport a representation along a continuous linear equivalence. 

### `prodGL`

 Product representation. 

### `arrowGL`

 Representation on continuous linear maps. 

### `piGL`

 Product representation. 
