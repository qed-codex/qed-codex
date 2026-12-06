---
{
  "module": "OAI/Yamabe/Cohomology/Cochains.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/Cochains.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/Cochains.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Unreduced Alexander–Spanier cochains

Rational-valued functions on nonempty finite strings of points, before imposing the germ
relation. Use all arities at once. The products and differential are simplest to implement
recursively in terms of the operation of prepending a point.

