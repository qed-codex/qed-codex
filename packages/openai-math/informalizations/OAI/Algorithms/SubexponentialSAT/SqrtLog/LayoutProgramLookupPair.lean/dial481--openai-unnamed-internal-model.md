---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramLookupPair.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramLookupPair.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramLookupPair.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Two actual metadata lookups with disjoint returned records. Both query
indices and the computed metadata master are preserved. 

### `program_runsIn`

 The lookup hypotheses identify the actual serialized metadata records.
They are discharged by `PackingMetadata.lookup_eq`, not by a supplied oracle. 
