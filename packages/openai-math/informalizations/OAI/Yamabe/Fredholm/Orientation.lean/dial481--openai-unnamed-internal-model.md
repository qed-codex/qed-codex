---
{
  "module": "OAI/Yamabe/Fredholm/Orientation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/Orientation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/Orientation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sign torsors of orientations

`LinearOrientation V` for a finite-dimensional real vector space `V` is the sign torsor of
orientations (its scalar group is `ℤˣ`). It is covariant under linear
isomorphisms. The convention is that the orientation on a product uses
the first factor's basis **first**. Short exact sequence convention puts
the subspace first and then lifts of the quotient basis. Dimension zero
still has two orientations; the positive orientation corresponds to the
empty basis.

`LinearOrientation` is mathematically `Orientation ℝ V (Fin (finrank ℝ V))`; the
different implementation here keeps universes down and avoids explicit
casts of the carrier type.

We also define these sign torsors when `V` is infinite-dimensional, so
that operations do not need finite-dimensionality proofs in their
signatures. Many lemmas then assume finite-dimensionality.

This module provides definitions; see `OAI.Yamabe.Fredholm.OrientationMaps` for the induced maps.


### `LinearOrientation`

 Orientation sign torsor of a real vector space (intended for
finite-dimensional spaces). 

### `pos`

 A choice of orientation. For a zero-dimensional space, the
orientation of the empty basis; otherwise not canonical. 

### `sign`

 `ℤˣ`-valued sign (intended for nonzero reals). 

### `basis`

 Orientation for which the ordered basis `b` is positive. 

### `map`

 Push-forward of orientations. 

### `fmap`

 Push-forward of orientations by a bijective linear map,
totalized to all linear maps. 

### `basisProd`

 Concatenation of bases. 

### `prod`

 Product orientation: first factor first. 

### `exactSequence`

 Orientation associated to a short exact sequence, with the
subspace first. 

### `complex`

 Complex orientation (intended when `J` squares to minus identity).
Positive ordered basis given in pairs `v, Jv`. 

### `real`

 Standard orientation on the reals. 

### `standard`

 Standard orientation on `ℝⁿ`. 

### `euclidean`

 Standard orientation on Euclidean space. 
