---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/CenterProperties.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterProperties.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterProperties.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `CenterConditions`

 Center data for a developed corner.

`L` is the common scale; actual widths include a bend-dependent factor.
The construction does not use `exc`, but matching requires globally compatible
frames (i.e., `Match`, not just `Fits`). 
