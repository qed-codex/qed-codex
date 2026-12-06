---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramSupports.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramSupports.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SupportProgramSupports.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Exact finite-set interpretation of the masks emitted by the fixed support
program. No ordering assumption is needed by the moment consumer. 

### `supports`

 Decode only the already generated rows; this does not enumerate a powerset. 

### `primitive_supports`

 The actual primitive execution yields exactly M_J distinct support sets,
each with cardinality less than J, and emits their masks in the same order. 
