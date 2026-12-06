---
{
  "module": "OAI/Computability/VPVNP/RAMTapeStackScan.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeStackScan.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeStackScan.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Seeking an addressed bit stack

The finite counter counts delimiters. Every saved cell, including an internal
blank, takes exactly three physical transitions and two scratch cells.


### `seek_run`

 The target stack follows the explicitly listed prefix of stacks. 
