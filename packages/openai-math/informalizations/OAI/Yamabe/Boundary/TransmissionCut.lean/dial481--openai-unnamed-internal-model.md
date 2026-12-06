---
{
  "module": "OAI/Yamabe/Boundary/TransmissionCut.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TransmissionCut.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TransmissionCut.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Three operators (whole, left, right) compatible with cutting,
exactly flat in the product collar.


### `CompatibleOperators`

 Three operators compatible with cutting. 

### `flat_jump`

 The jump of a residual sees only the normal coefficient
once lower field jumps vanish. 

### `CompatibleOperators.one_jump`

 Dirac with jump boundary condition. 

### `CompatibleOperators.two_jump`

 Laplacian with full jump boundary conditions. 

### `CompatibleOperators.dirichlet`

 Dirichlet index via Laplace Poisson lifts, converting jump
conditions into trace conditions at no cost in index. 

### `CompatibleOperators.transmission`

 Transmission index via Dirac Poisson lifts. Convert jump condition
to the given boundary condition. 
