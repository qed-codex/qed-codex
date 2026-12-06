---
{
  "module": "OAI/Yamabe/TorusCap/FourierExpansion.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierExpansion.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierExpansion.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Physical-space interpretation of the block symbols

The differential operators are constant-coefficient, so follow by the
Hartley coefficient derivative formula and linearity. For `TangentialTrace.grad` we
first construct a bounded map by its block symbol using the first-order
estimate, then identify it by Fourier uniqueness.

