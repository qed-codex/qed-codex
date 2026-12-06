---
{
  "module": "OAI/Computability/VPVNP/QueryTape.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/QueryTape.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/QueryTape.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Scanning the input tape of the universal coefficient machine

Moving the head preserves the input. After scanning the program prefix, the cell
at offset `i` contains the symbol encoding the `i`th payload bit.


### `atPosition`

 Input tape with its head at cell `pos`, counting from the first input bit. 
