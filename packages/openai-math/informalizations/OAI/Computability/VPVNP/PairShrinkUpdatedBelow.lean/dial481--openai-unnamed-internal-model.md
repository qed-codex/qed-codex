---
{
  "module": "OAI/Computability/VPVNP/PairShrinkUpdatedBelow.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkUpdatedBelow.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairShrinkUpdatedBelow.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Retaining saved scratch below a shrinking job's staging area

The packet witness fixes the geometry of the row writes. Their destinations
and lengths apply to any saved scratch, even when its contents and stack
boundary differ from those of the witness.


### `Job.updated_below`

 Applying the job's writes to arbitrary saved scratch preserves each address below staging. 
