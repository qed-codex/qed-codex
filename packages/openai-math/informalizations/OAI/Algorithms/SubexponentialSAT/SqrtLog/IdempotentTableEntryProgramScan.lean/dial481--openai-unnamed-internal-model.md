---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentTableEntryProgramScan.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentTableEntryProgramScan.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentTableEntryProgramScan.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A fixed unary scanner. Each complete triple contributes three tokens
to the accumulator; the two output flags encode the remainder modulo three.
No runtime integer arithmetic is an instruction of this machine. 
