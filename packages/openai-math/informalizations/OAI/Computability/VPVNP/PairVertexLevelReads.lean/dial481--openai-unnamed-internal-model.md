---
{
  "module": "OAI/Computability/VPVNP/PairVertexLevelReads.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairVertexLevelReads.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairVertexLevelReads.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Read footprint of the traversal-level locator 

### `trace_reads`

 The boot reads four terminal fields. Each tested level contributes a
read of its start cell at offset 14, and the arithmetic exit has no reads. 

### `trace_worker_reads`

 All reads avoid the terminal control cells at offsets 0 and 31.
The level scalars precede the terminal header, and their word addresses
agree with the natural addresses of their published fields. 
