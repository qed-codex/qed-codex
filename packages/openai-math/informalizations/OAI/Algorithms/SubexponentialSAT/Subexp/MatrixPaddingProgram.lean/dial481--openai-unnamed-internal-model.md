---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/MatrixPaddingProgram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixPaddingProgram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixPaddingProgram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Append a runtime number of explicit zero scalar frames to a coefficient
row. This is an actual fixed program; the repeated block is constructed from
the supplied canonical zero word before invoking the block-copy routine. 
