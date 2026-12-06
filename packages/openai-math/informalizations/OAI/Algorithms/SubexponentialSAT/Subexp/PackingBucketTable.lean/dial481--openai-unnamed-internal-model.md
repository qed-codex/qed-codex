---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/PackingBucketTable.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/PackingBucketTable.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/PackingBucketTable.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The fixed all-key bucket/minimum controller. 

### `callback_arithmetic`

 The actual subroutine costs fit one uniform bound in the encoded table
and query lengths. The minimum never exceeds its current unary cap. 
