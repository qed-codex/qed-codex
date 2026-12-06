---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutOffsetProgramRun.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutOffsetProgramRun.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutOffsetProgramRun.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `command_eval`

 A fixed command computes the offset and restores its local workspace. The
extra tick in the bound also pays for the standalone program's halt. 

### `program_runsIn`

 A single fixed binary-stack machine computes the offset, retains all three
source words, clears temporary data, and resets its eight Boolean registers. 

### `budget_eq`

 Explicit polynomial in the numerical R and the physical source widths. 
