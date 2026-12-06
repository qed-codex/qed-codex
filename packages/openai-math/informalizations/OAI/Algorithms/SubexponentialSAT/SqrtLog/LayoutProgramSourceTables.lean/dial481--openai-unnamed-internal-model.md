---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramSourceTables.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramSourceTables.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramSourceTables.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Exact table shapes and read validity for finite typed interpolation
caches. Flattening is a specification of the arrays produced natively. 

### `tables_valid`

 Each native fixed-width read is in range, including the inner row reads.
The validity proof comes from actual finite cache dimensions. 
