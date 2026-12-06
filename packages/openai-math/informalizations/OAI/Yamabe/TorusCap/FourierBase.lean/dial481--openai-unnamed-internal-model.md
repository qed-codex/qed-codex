---
{
  "module": "OAI/Yamabe/TorusCap/FourierBase.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierBase.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierBase.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Full boundary Hessian

Along the cut T³, add back the normal connection direction to form
the tangential operator of the augmented equations. Its Hessian block
couples divergence with negative gradient, in addition to the physical
Hessian (curl plus spin Dirac). Here divergence has sign +∑ ∇ᵢ wᵢ.


### `sym`

 Symbol along the i-th physical axis of the boundary (skew). 

### `ad`

 Linearized gauge action on the full fiber. 

### `nabla`

 Covariant derivative at the axial reference. 

### `boundaryHessian`

 Augmented tangential Hessian at the axial reference. 

### `FullTrace`

 Full trace space. 

### `grad`

 Covariant gradient at the reference on the trace torus; see
`TangentialTrace.grad_a` and `TangentialTrace.grad_v`. 
