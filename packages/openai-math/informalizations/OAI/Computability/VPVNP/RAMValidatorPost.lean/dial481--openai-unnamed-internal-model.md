---
{
  "module": "OAI/Computability/VPVNP/RAMValidatorPost.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMValidatorPost.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMValidatorPost.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Deterministic memory pass of the site validator

After a successful bucket simulation, the site fills its sorting buffer from
its header and the returned reports. It runs the bitonic layers on the incident
bit vector and checks every read and the outgoing last physical slot.


### `checkSiteMemory`

 This computation accesses just the local header, reports, and incident
array. Its result includes the work on malformed sorting fields. 

### `checkSiteMemory_work`

 The memory pass runs only after the bucket simulation succeeded. Its
bound needs no validity hypothesis on the sorting or successor bits. 
