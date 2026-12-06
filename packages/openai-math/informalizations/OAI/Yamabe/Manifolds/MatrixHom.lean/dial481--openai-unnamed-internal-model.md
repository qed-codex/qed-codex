---
{
  "module": "OAI/Yamabe/Manifolds/MatrixHom.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MatrixHom.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MatrixHom.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Groups with a faithful matrix representation

`FaithfulMatrixRep G` supplies a faithful smooth representation on a finite-dimensional
inner product space, preserving that inner product. No regularity of the inverse
is required: it follows in the application of a compact Lie group.


### `FaithfulMatrixRep`

 A chosen faithful smooth representation by orthogonal matrices. 

### `SmoothGroupHom.matrix`

 Matrices in the endomorphism algebra. 

### `rep`

 The chosen representation (`modelRep`, explicit group argument). 

### `mat`

 Faithful smooth homomorphism into a finite-dimensional matrix algebra. 

### `MatrixTube`

 A smooth retraction near the compact matrix group, equivariant even with
respect to the orthogonal normalizer. 


# Matrix homomorphisms


### `ofMatrix`

 Orthogonal representation constructor. 
