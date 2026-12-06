---
{
  "module": "OAI/Computability/VPVNP/LiveVirtualPairReadback.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveVirtualPairReadback.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveVirtualPairReadback.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The canonical virtual pair's reset memory in the live shadow array 

### `physicalPairIndex`

 Transport a fixed-program pair index to the actual execution group's auxiliary index type
using equality of the two chain heights. 

### `VirtualPairs.shadow_initial`

 The sparse-copy entry of the actual live machine agrees at every
address with the reset memory of the canonical auxiliary pair. This
includes the seven input arrays, unoccupied sparse slots and unused RAM. 
