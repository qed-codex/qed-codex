---
{
  "module": "OAI/Yamabe/TorusCap/BoundaryGauge/Algebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/BoundaryGauge/Algebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/BoundaryGauge/Algebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fourier-mode covariant Poincaré inequality

Algebra used in boundary slice uniqueness. On the space of Fourier pairs,
the derivative ∇ᵢ acts by a skew operator `f • J + S i` where f is the
frequency in direction i, J is an isometric complex structure and S i
doesn't depend on frequency. The energy ∑ ‖∇ᵢX‖²=−⟨X,∆X⟩ is bounded by a
uniform constant times ‖∆X‖². (No commutation assumptions needed.)

Also: Hilbert–Schmidt inner product space via columns in an ONB.


### `uniform`

 Fourier-mode Poincaré inequality. 

### `skew_comm`

 The commutator on endomorphisms is skew after lifting to Hilbert–Schmidt space. 
