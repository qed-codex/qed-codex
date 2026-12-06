---
{
  "module": "OAI/Yamabe/Monopole/Linearization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/Linearization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/Linearization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linearization of the monopole equations

The principal operator is defined relative to a gauge connection and uses
the Levi-Civita spin connection. It agrees with any linearization up to a
zeroth-order term. The whole nonlinear operator (after centering at the
gauge connection) is the principal operator plus a zeroth-order term.


### `dPlusW`

 The self-dual components covariant exterior derivative. 

### `Spinor.diracTerm`

 Spin+gauge connection contribution to the Dirac operator. 

### `linearizationWithin`

 Linearized monopole operator. 

### `principalWithin`

 Principal operator for the monopole equations. 

### `GaugeAlgebra.curvTerm`

 Quadratic term in gauge curvature. 

### `zeroW`

 Zeroth-order term in the monopole equations, after centering at (A,0). 
