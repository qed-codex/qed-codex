---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpScanPrimitives.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpScanPrimitives.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpScanPrimitives.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Concrete stack operations used by the serialized coefficient scanner. 

### `takeWord`

 Copy the runtime width, consume exactly that many source bits, and restore
their order in the destination. The control table does not contain the width. 

### `zeroFillProgram`

 Push four zero bits for each item of the runtime counter. 
