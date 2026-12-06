---
{
  "module": "OAI/Yamabe/MomentMap/StabilizerDiagonal.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerDiagonal.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerDiagonal.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Equivariance of the companion moment equations

A basis rotation conjugates the chosen simple generator and acts trivially
on the other three factors. The formulas apply to all complex generators.


### `conjugateBlock`

 Conjugation in the defining representation. 

### `raw`

 Homogenize the polynomial identities to keep the determinant explicit. 


# Diagonalizing a nonzero off-diagonal stabilizer component

A Hermitian generator with nonzero off-diagonal entry has positive
eigenvalue λ. The row (x + λ, y), normalized to length one, is a left
eigenvector. Rotation by this row preserves every former diagonal
stabilizer with zero coordinate in the rotated factor.


### `diagonalize`

 Diagonalize exactly one Hermitian component, leaving all others unchanged. 
