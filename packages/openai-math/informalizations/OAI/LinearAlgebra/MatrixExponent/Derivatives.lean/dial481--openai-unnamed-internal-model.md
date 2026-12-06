---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/Derivatives.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Derivatives.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Derivatives.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Partial derivatives at the generic point

Perturb one input by a square-zero variable. Projection to the constant
term is the identity, so every nonzero polynomial maps to a unit. The
perturbation thus extends to rational functions in any characteristic.


### `partialD`

 Formal partial differentiation on the field of rational functions. 
