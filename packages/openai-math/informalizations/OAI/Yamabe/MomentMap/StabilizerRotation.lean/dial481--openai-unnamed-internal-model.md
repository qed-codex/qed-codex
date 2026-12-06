---
{
  "module": "OAI/Yamabe/MomentMap/StabilizerRotation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerRotation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerRotation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A common zero has an additional infinitesimal stabilizer

For the companion representation, consider the kernel `t` of the diagonal
action on a nonzero zero of the full moment. Among the Hermitian generators
commuting with `t` there must be a nondiagonal generator killing this vector.
Indeed, the radial extension of the action is totally real and isotropic in
the fixed weight space. Rank-nullity and the weight count imply the claim.


### `hermitian`

 A Hermitian generator, with real diagonal and conjugate off-diagonals. 

### `stabilizer`

 The diagonal infinitesimal stabilizer. 

### `radialAction`

 Add the independent radial direction to the real Hermitian centralizer. 

### `extra_kernel`

 Every nonzero common zero has a stabilizer commuting with the diagonal
kernel and having at least one nonzero off-diagonal component. 


# Special unitary basis changes of one simple factor

To diagonalize a single traceless Hermitian generator it suffices to use a
special unitary matrix with real diagonal. We act on the companion spinor
by this matrix, its symmetric square, or the identity as appropriate.


### `SpecialUnitaryRotation`

 The matrix with rows (a, b) and (-conj b, a). 
