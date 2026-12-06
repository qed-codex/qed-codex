---
{
  "module": "OAI/Computability/VPVNP/RAMTapeSitePostSpec.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSitePostSpec.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSitePostSpec.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Correctness of the physical sort and boundary decisions

For the actual shared sorting fields the checked block determines the
terminal predecessor test. On a passing sorting transcript the physical
last-slot test therefore compares exactly the replayed block with the
edge records. A failed comparator contributes zero regardless of that block.

