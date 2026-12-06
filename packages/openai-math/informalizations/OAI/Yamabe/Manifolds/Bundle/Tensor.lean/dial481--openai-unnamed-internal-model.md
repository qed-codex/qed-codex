---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Tensor.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Tensor.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Tensor.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Covariant tensor derivative of a bundle-valued form

* `VectorConnection.alt_apply` and `Bundle.covariantDerivativeWithin_alternatingTensors_apply`: Leibniz rule for evaluation.
* `Bundle.covariantDerivativeWithin_alternatingTensors_contract`: contraction.
* `Bundle.covariantExteriorWithin_eq_alternatize`: covariant exterior derivative via alternation,
  using any torsion-free tangent connection.

No completeness assumptions needed.


### `covariantExteriorWithin_eq_alternatize`

 The covariant exterior derivative is the alternation of the covariant derivative
for any torsion-free tangent connection. More precisely, this is a pointwise
statement requiring only symmetry of the tangent connection-form at that point. 

### `covariantDerivativeWithin_alternatingTensors_apply`

 Covariant Leibniz rule, differentiating a tensor applied to sections. 

### `covariantDerivativeWithin_alternatingTensors_eq_of_apply`

 Test a proposed value of ∇a against regular tuples of sections. 
