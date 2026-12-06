---
{
  "module": "OAI/LinearAlgebra/PositiveDeterminant.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/PositiveDeterminant.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/PositiveDeterminant.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Paths in the positive determinant locus

A positive-determinant endomorphism of a finite-dimensional real space can be
joined to the identity by successively enlarging the subspace it fixes. When
the codimension is at least two, three shears suffice to fix one more vector.
In codimension one the map itself is a rank-one perturbation of the identity.
Passing to coordinates gives the same path connectedness result for matrices.


### `joinedIn_one`

 Any positive-determinant endomorphism can be joined to the identity
through endomorphisms of positive determinant. 

### `isPathConnected`

 The positive-determinant endomorphisms form a path-connected set. 

### `isPathConnected_matrix`

 The real square matrices with positive determinant form a path-connected set. 
