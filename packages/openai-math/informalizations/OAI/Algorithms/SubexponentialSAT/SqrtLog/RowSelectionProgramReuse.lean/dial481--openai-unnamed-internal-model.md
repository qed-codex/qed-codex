---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramReuse.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramReuse.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramReuse.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A fixed cleanup adapter makes signed arithmetic reusable inside loops. 

### `multiplyReuseCommand`

 Reusable signed multiplication: result returns on 0/1 and all other
stacks are empty. The source operands on 0/1 and 2/3 are consumed. 

### `addReuseCommand`

 Reusable signed addition with a linear bound on the total result-word size. 
