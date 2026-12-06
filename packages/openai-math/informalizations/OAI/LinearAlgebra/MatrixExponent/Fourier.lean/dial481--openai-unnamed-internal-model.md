---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/Fourier.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Fourier.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Fourier.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Characteristic-independent Fourier separation

Only phases of absolute value below `3 * M` occur. Either `5 * M` or
`5 * M - 1` is invertible in the coefficient field. Use a primitive root
of that order and pad the average with zero to keep exactly `5 * M` copies.

