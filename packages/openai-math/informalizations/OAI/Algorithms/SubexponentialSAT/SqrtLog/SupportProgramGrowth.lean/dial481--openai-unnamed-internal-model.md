---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramGrowth.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramGrowth.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramGrowth.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Each growth stage expands only the currently retained masks, then prunes.
The intermediate candidate list contains at most twice the final support count. 

### `grow`

 Prepending presentation of one breadth-first growth stage. 
