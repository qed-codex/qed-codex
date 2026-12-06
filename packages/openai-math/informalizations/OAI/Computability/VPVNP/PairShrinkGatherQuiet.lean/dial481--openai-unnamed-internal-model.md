---
{
  "module": "OAI/Computability/VPVNP/PairShrinkGatherQuiet.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkGatherQuiet.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkGatherQuiet.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Choices and external writes of a shrinking-party gather

Operand setup and slice headers only read external memory. Each subsequent
bit copy takes private steps. These trace properties hold for arbitrary
packet contents and values returned by the header probes.

