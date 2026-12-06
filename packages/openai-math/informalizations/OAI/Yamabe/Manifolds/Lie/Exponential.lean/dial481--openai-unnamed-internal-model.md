---
{
  "module": "OAI/Yamabe/Manifolds/Lie/Exponential.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Lie/Exponential.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Lie/Exponential.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exponential calculus and the differential of a smooth homomorphism

We prove `SmoothGroupHom.map_exp` without integrating vector fields: linearize,
raise to powers, and pass to the limit. A similar argument gives
the Lie product formula (`Lie.exp_trotter`).


### `hasFDerivAt_log_mul_exp`

 The local group law has derivative addition. 
