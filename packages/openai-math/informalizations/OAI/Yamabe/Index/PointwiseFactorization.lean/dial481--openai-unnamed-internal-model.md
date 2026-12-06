---
{
  "module": "OAI/Yamabe/Index/PointwiseFactorization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/PointwiseFactorization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/PointwiseFactorization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Factoring a gauge factor's adjoint action

Together with the trivial line, the Lie algebra of any simple node
identifies with ℍ. The adjoint action factors into left and right actions,
interchanged by quaternion conjugation. The latter extends even outside
the local frame.


### `IsAdjointAction`

 Coordinate formulae for a CLM arising from gauge action on the Lie algebra. 

### `reflection`

 Flip imaginary coordinates. 


# Pointwise factorization of the gauge action

Factor the action on each summand using the adjoint representation and the two
copies of the matter representation.


### `FiberAdjointFormula`

 Adjoint formula at combined elements. 
