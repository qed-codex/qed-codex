---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/PackingAddressSemantics.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/PackingAddressSemantics.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/PackingAddressSemantics.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The emitted storage-address table is the graph of the actual packed
coordinate order. Its lookups produce the existing reordering read plan. 

### `addressRows`

 The physical address emitter increments a unary counter once per key. 

### `storageAddresses`

 This is the reversed table retained by the physical emitter. 

### `mappedRecords_eq_readPlan`

 Reverse queries compensate for the selector's prepending accumulator,
so its actual output is the read plan in original vertex order. 
