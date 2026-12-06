---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/CorrectionVectorProgram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/CorrectionVectorProgram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/CorrectionVectorProgram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Fixed control for all Q correction coefficients, in increasing position
order.  Every coefficient is computed by the actual zero-extended entry
program, negated in the prime field, and embedded as a source-field quartet. 
