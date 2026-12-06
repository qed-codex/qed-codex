---
{
  "module": "OAI/Yamabe/Elliptic/FredholmTheory.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FredholmTheory.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FredholmTheory.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Elliptic estimates, kernel and range descriptions, and index formulas for first-order
operators on closed manifolds.


### `FirstOrder.mem_smoothKernel`

 Characterization of smooth kernel. 

### `FirstOrder.regularity_local`

 Interior regularity. 

 ## Injective symbol 

### `FirstOrder.regularity`

 Regularity for a first-order operator with injective symbol. 

### `FirstOrder.smooth_of`

 Smooth regularity. 

### `FirstOrder.smoothKernel_finiteDimensional`

 Smooth kernel is finite-dimensional. 

### `FirstOrder.ker_finiteDimensional`

 Sobolev kernel is finite-dimensional. 

### `FirstOrder.mem_ker`

 Identify Sobolev kernel. 

 ## Bijective symbol 

### `FirstOrder.regularity_bijective`

 Regularity in the square case also at the lowest Sobolev level we consider. 

### `Adjoint.mem_range`

 The image is the L² perpendicular of the smooth adjoint kernel. 

### `Adjoint.solvable_iff`

 Smooth solvability criterion. 

 ## Laplacian 

### `FirstOrder.lap_fredholm`

 A product of two first-order operators is Fredholm of index zero,
assuming a symbol condition: the composite symbol on nonzero covectors
has no nonnegative real eigenvalue. No adjoint hypothesis needed. 
