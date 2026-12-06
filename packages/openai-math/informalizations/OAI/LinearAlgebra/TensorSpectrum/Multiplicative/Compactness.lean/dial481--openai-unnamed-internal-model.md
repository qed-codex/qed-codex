---
{
  "module": "OAI/LinearAlgebra/TensorSpectrum/Multiplicative/Compactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/TensorSpectrum/Multiplicative/Compactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/TensorSpectrum/Multiplicative/Compactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compactness for approximate projective eigenstates

An arbitrary product of real lines need not be sequentially compact. This file
therefore uses the finite-intersection property of the compact state set, rather
than selecting an unjustified convergent subsequence of approximate states.


### `eigenstate_of_approximate`

 Coordinatewise residual bounds with a common error parameter are enough to
obtain an exact eigenstate in an arbitrary compact subset of the product space. 
