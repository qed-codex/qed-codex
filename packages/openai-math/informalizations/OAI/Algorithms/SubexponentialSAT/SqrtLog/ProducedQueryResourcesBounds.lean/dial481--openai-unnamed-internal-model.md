---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/ProducedQueryResourcesBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/ProducedQueryResourcesBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/ProducedQueryResourcesBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Simultaneous Bounds for the actual query and searched packing. Neither
rank, head size, cardinalities of bucket tables, nor running times are
assumptions of this theorem. The alphabet premises describe the output of
the native complete-alphabet enumeration. 

### `eventually_ofPacking_bounds`

 A single input-size cutoff works for all trials, marks, high branches,
searched complete alphabets, and physical padding. 
