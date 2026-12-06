---
{
  "module": "OAI/Computability/VPVNP/LiveHeaderAuxiliaryStored.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderAuxiliaryStored.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderAuxiliaryStored.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Auxiliary source arrays after the nomination handoff

The nomination sweep writes its histogram above the live header allocation.
The outer stage tag lies below all seven source arrays, so their contents
are available at the start of the auxiliary stage.


### `Output.auxiliaryStoredInputArrays`

 The memory passed by the nomination stage contains the six decoded header
arrays and the nominated counters in their public source ranges. 
