---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/ProgramTapeReplay.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/ProgramTapeReplay.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/ProgramTapeReplay.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Exact-time replay under replacement of syntactically untouched tapes. 

### `AvoidsInstr`

 Even a peek is excluded: this is a no-read and no-write condition. 

### `eval_rebase`

 Same finite execution length, same registers, and the same visible output tapes. 
