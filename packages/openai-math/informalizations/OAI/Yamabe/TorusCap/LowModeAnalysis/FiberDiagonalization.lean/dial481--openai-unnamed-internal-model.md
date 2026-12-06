---
{
  "module": "OAI/Yamabe/TorusCap/LowModeAnalysis/FiberDiagonalization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModeAnalysis/FiberDiagonalization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModeAnalysis/FiberDiagonalization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fiber diagonalization for displacement

Each probe `i` reads a coordinate, diagonalizing the change `L` in the
boundary operator. At resonance we build dual modes: adjoint vectors
to coordinate evaluation, extended to parallel traces. They are actual
eigentraces for the boundary operator at every other reference.


### `L`

 Boundary operator difference at displacement `d`. 

### `dual_mode`

 A trace dual to coordinate evaluation at zero, and its shifted eigenvalue. 
