---
{
  "module": "OAI/Computability/VPVNP/RAMTapeSuccessorDispatch.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSuccessorDispatch.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSuccessorDispatch.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Dispatch on the two end conditions of a site

A fixed finite routine first scans the site's address, preserving its bits.
The two resulting flags select one of four finite continuations.


### `dispatch`

 Scan the address for outgoing and incoming edges, restore it, then enter the continuation
selected by the two flags. 
