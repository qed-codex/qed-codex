---
{
  "module": "OAI/Yamabe/Fredholm/DeterminantOrientation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantOrientation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantOrientation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `DetOrientation`

 Sign torsor of determinant orientations of the real Fredholm operator `L`. 

### `pair`

 A kernel orientation and a cokernel orientation specify a determinant orientation.
Changing either orientation changes the sign. 

### `plus`

 Positive determinant orientation of an invertible operator. 

### `kernelOrientation`

 For surjective operators, identify determinant orientation with kernel orientation. 

### `cast`

 Transport by equality of operators. 

### `map`

 Transport by a quasi-isomorphism `(p,q)` from `L` to `L'`. Diagram

       p
    E ---> E'
    |      |
   L|      |L'
    ↓      ↓
    F ---> F'
       q

should commute with induced kernel and cokernel maps isomorphisms. 

### `complex`

 Complex orientation of an operator intertwining complex structures `J, J'`. 

### `prod`

 Determinant orientation of a direct sum. 

### `ColumnSplitting`

 Split coordinates on the five-term kernel/cokernel sequence when adding columns.
Here `U` identifies with the kernel of `V → coker L` and `D` with its image.
Fields map coordinates into the spaces. 

### `ColumnSplitting.augment`

 Formula in given coordinates. 

### `augment`

 Add columns `C` with oriented finite-dimensional parameter space `V`, obtaining a
determinant orientation of `(x,v) ↦ L x + C v`.

Use any compatible splitting (see `ColumnSplitting`) of

`0 → K → K' → V → Q → Q' → 0`,

where `K,Q` are kernel, cokernel of `L` and primes denote the operator after adding columns.
Write this splitting as `K' = K × U`, `V = U × D`, `Q = D × Q'`. Use the kernel and cokernel
orientations given by ordered products with the orientation on `V` the corresponding product.
Then `augment` matches determinant orientations given by these kernel and cokernel orientations,
up to sign `(-1) ^ (dim Q * dim U)`. 
