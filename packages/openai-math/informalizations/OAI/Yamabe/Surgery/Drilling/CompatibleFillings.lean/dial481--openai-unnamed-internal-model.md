---
{
  "module": "OAI/Yamabe/Surgery/Drilling/CompatibleFillings.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CompatibleFillings.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CompatibleFillings.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Turn the core replacement into a pair of gluings. We have right-side
data (cap, tube) in both spaces, which match in marked coordinates.
Thus cutting out the old cap gives an exterior that works for both.
Its orientation comes from the old gluing; the orientation on the
new space then comes from gluing this to the oriented new cap.

