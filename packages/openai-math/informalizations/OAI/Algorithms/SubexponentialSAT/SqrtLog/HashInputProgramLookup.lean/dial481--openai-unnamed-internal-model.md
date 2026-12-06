---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLookup.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLookup.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLookup.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Complete preserving, paid lookup of a source clause by its list position. 

### `fetch_original_runs`

 The source bytes are the original encoded list. The result is exactly the
indexed original payload, including order and repeated literals. 
