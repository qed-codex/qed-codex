---
{
  "module": "OAI/Yamabe/Manifolds/MatrixTube.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MatrixTube.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MatrixTube.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Matrix tube

For a faithful orthogonal representation of a compact Lie group, we
produce a smooth retraction from a neighborhood of the group in the
matrix algebra. Equivariance includes orthogonal normalizers.

We choose an auxiliary Euclidean metric on the matrix algebra invariant
under linear isometries (for the operator norm), and apply the compact
orbit tube theorem. This approach also works in a general finite-dimensional
normed space with an isometric representation.


### `image_eq_of_isometry`

 Compact isometric invariance: inclusion implies equality. 

### `retract`

 Tube about a free compact orbit, equivariant under all linear isometries
preserving it. 

### `ofInjective`

 Equivariant smooth projection back to the group. 

### `FaithfulMatrixRep.tube`

 Equivariant projection for the chosen faithful matrix representation. 
