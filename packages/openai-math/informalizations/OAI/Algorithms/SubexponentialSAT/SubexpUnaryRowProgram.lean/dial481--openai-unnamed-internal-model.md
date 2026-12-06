---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpUnaryRowProgram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpUnaryRowProgram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpUnaryRowProgram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

+# Actual unary-validity table rows

Each scalar rank is padded to the modulus word's width, then tested by the
checked unary-validity program with the actual chunk-width word. The callback
preserves the rank, fuel, modulus, and chunk width, and emits one Boolean bit.

