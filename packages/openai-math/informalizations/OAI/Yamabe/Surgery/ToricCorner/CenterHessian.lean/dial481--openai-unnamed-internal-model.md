---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/CenterHessian.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterHessian.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterHessian.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Elementary calculus of two-jets for computing Hessians. A smooth convex
regularization used in the corner center. Ideal toric data from a strictly convex
potential.


### `Jet`

 Bundle smoothness and explicit expressions for the first two derivatives. 

### `bend`

 Primitive, equal to the identity on `[1, ∞)` and constant on `(-∞, 0]`. 

### `Curved`

 Positive Hessian at a point (on real vectors). 

### `smoothMax`

 Smooth regularized maximum; the second argument should be the outer layer. 

### `curved_smoothMax`

 A strictly convex core and a faster-growing outer layer, which need only be
strictly convex where higher than the core, can be combined via `more`. 

### `geometry`

 Hessian geometry: squared norm of a momentum vector is the Hessian quadratic
form; the scalar companion is the Legendre transform. 

### `geometry_transition`

 Potentials are scalar under coordinate changes of absolute determinant one. 
