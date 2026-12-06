---
{
  "module": "OAI/Yamabe/Gauge/InteriorRegularity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/InteriorRegularity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/InteriorRegularity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Interior regularity after gauge fixing

When the principal operator applied to a weak solution has the same regularity as
the solution itself, ellipticity improving the regularity by one would allow a
bootstrap. For us ellipticity is restored by *augmenting* the operator with a
gauge fixing row. Thus when that row of a weak solution is smooth, we get interior
smoothness. We use regularity in the interior because our compact manifolds can
have boundary.

This file has variants for solutions to the linearized equation, and for smoother
RHS on closed manifolds.


### `LocalSobolev`

 Interior H^k. 

### `solder`

 Smooth background terms from a valid equation. 

### `exact_boot`

 Nonlinear bootstrap, boundary allowed. 

### `closed_boot`

 Nonlinear bootstrap with smoother RHS. 

### `lin_boot`

 Linear bootstrap at a smooth configuration. 
