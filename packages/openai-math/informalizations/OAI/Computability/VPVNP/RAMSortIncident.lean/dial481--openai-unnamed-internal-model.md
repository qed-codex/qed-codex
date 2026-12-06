---
{
  "module": "OAI/Computability/VPVNP/RAMSortIncident.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMSortIncident.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMSortIncident.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linear addressing of a site's incident fields

The word validator sees a contiguous bit array. Restricting the sender
arrays to a site uses the physical port offsets, including clamped ports.


### `readIncident`

 Extend the finite local bit array by zero at unused addresses. 

### `sortIncident`

 Read the bit at a site’s linear incident address from its shared sender arrays, returning
false beyond the incident layout. 
