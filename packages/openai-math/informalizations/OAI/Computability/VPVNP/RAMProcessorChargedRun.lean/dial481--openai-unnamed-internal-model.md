---
{
  "module": "OAI/Computability/VPVNP/RAMProcessorChargedRun.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMProcessorChargedRun.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMProcessorChargedRun.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linking the per-instruction call simulation to the bucket loop

The startup unit is charged before execution. A site with no remaining
credit rejects at startup. Successful startup resets the registers and log,
and the segment simulation then follows the real instruction table.


### `startRuns_of_segments`

 Fold the concrete call induction through both startup labels. 
