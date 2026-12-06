---
{
  "module": "OAI/Yamabe/Monopole/NormalTubeModel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/NormalTubeModel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/NormalTubeModel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Calibration tubes: general construction



Extend equivariant families along compact orbits.



From a polynomial normal formula to an invariant function's two-jet.


### `second`

 If the mixed block of `B` agrees with invariance, then Hessian `= B`. 


Abstract finite-dimensional algebra input for the calibration tubes.


### `Model`

 Data required for the calibration one-forms. 

### `Model.action`

 Compact gauge action. 

### `Model.infinitesimalAction`

 Infinitesimal gauge action. 

### `Model.ad`

 Adjoint. 

### `Model.lieProjection`

 H-projection. 

### `Model.basepoint`

 Basepoints. 

### `Model.symplecticForm`

 Complex symplectic form. 

### `Model.twiceNormalProjection`

 Twice normal projection (to kernel of moment derivative). 

### `Symmetry`

 A symmetry preserving the data. 

### `twist`

 Build symmetries for phase and j. 

### `refl`

 Identity symmetry (pointwise defeq id). 


Construct the correction Φ with prescribed Hessian at the regular basepoint.



Construct θ by pairing the differential of the foot with a moving
tangent vector. Use two independent extensions: the foot and vector.


### `Generator`

 Infinitesimal action of a symmetry curve (e.g. phase rotation). 
