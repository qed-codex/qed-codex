---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CollarRestrictionMaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarRestrictionMaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CollarRestrictionMaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gluing configurations

For linear fields, pack both on X and on the halves using the solder.
Packing commutes with restriction since the solder itself restricts.
This reduces gluing to the analogous lemma for sections of an associated
bundle to the structure group.

Then the affine gluing criterion follows by subtracting the restrictions
of a global reference.

