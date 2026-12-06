---
{
  "module": "OAI/Computability/VPVNP/RAMTapeStackAccess.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeStackAccess.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeStackAccess.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A literal stack operation at any address

The machine returns to the beginning of the packed stack bank with empty
scratch. The exact cost depends on the number of preceding cells, not on
the value stored in the addressed stack.


### `packed`

 The primary tape's complete representation of a finite stack bank. 

### `before`

 Stack fields before the selected ordinal in the packed bank. 

### `later`

 Stack fields after the selected ordinal in the packed bank. 
