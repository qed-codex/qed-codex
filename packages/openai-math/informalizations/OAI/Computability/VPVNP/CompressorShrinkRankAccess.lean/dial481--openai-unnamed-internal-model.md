---
{
  "module": "OAI/Computability/VPVNP/CompressorShrinkRankAccess.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkRankAccess.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkRankAccess.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Physical read and write regions for bundle gather and rank

The stored lists prove that every followed ID belongs to the old port range.
The rank scan's owner array is still readable after ranking, which identifies
each scanned key row before the rank was written.

