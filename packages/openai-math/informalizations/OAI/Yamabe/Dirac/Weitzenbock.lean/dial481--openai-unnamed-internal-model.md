---
{
  "module": "OAI/Yamabe/Dirac/Weitzenbock.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Weitzenbock.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Weitzenbock.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Weitzenböck formulas


 ## Parallel contraction 

### `cov_contract`

 First differentiate with respect to the *outer* connection, with an
arbitrary one-form a on the inside. 

### `EquivariantSymbol.covDW_contract`

 Symbol contraction is parallel. 

 ## Squaring 

### `weitzenbock_mixed`

 Mixed connections: inner Dirac with possibly non-Levi-Civita twist,
outer with compatible connection. The correction is bilinear in the
connection difference (no derivatives) and covariant derivative. 

### `weitzenbock`

 Dirac square: negative Laplacian plus Clifford curvature term. 

### `CliffordAction.weitzenbock`

 Global Dirac square for a smooth connection. 

 ## Spin curvature 

### `lichnerowicz`

 Lichnerowicz contraction for spin curvature. Applies also in a larger
structure group: take just the spin part of its Lie action as w.
No equivariance hypothesis on w is needed here. 
