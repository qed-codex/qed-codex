---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramIndex.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramIndex.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RowSelectionProgramIndex.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Runtime, self-delimiting natural-index alphabet. The range control is the
existing unary loop, with one delimiter inserted in each emitted payload. 

### `encodeTuple`

 A length-m function into Fin a, serialized as m self-delimiting natural fields. 

### `tupleRows`

 The actual row order emitted by the fixed tuple generator. 
