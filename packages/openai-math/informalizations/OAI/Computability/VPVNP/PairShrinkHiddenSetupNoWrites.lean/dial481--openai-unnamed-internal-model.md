---
{
  "module": "OAI/Computability/VPVNP/PairShrinkHiddenSetupNoWrites.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkHiddenSetupNoWrites.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkHiddenSetupNoWrites.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# External memory during shrinking setup

The hidden-field handoff runs locally and its compiled header only reads
external memory. Map entry likewise runs its four reload steps locally
and reads the four level fields and the packed site's count.

