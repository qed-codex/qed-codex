---
{
  "module": "OAI/Computability/VPVNP/RankQueryStackActivate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RankQueryStackActivate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RankQueryStackActivate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Installing the six computed child words as the next live Schur query 

### `querySlot`

 Live-frame slot for one of the six encoded query words, numbered one through six. 

### `machine`

 Copy the six pending query words into the live frame using a temporary stack. 

### `machine_runs`

 Enter the pending child, preserving the full auxiliary register bank and
all ten encoded histories. 
