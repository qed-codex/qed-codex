---
{
  "module": "OAI/Yamabe/MomentMap/Representation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/Representation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/Representation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The coefficient representation for the companion filling X(3,4,0)

We use the matter representation and moment equations of the companion paper.
Weights are ordered from highest to lowest. Tensor coefficients refer to
orthonormal weight bases. We use conjugate-linearity in the first argument.


### `Weight`

 The trilinear A,B,C summand and the charged A,Sym²B,D± summand. 

### `Axis`

 Three generators in each of A,B,C and one in D. 

### `LieCoordinates`

 The complexified Lie algebra algebra in diagonal, raising and lowering coordinates. 

### `doublet`

 Complexification of the Hermitian action on a defining doublet. 

### `triplet`

 The symmetric-square action in an orthonormal basis. 

### `act`

 Action on the direct sum, extended complex linearly in the generator. 

### `J`

 Tensor product quaternionic structure. On the charged summand it exchanges
the two characters and negates the middle symmetric-square basis vector. 

### `generator`

 Orthonormal Hermitian generators, with axes ordered Z, X, Y. 

### `regular`

 Six occupied weights on the regular equality orbit in an adapted frame. 

### `regular_pairing`

 All off-diagonal real moment components vanish in this support. 

### `regular_omega`

 The complete complex moment reduces to two bilinear residuals. 

### `calibrated`

 The moment value at a unit calibrated spinor in an adapted weight basis. 

### `regular_iff`

 The equations on the six-weight support fix every modulus and the last
two phases. No nonzero-coordinate hypothesis is required. 

### `kappa`

 The regular representative in the companion paper. 
