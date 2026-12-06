---
{
  "module": "OAI/Computability/VPVNP/CompressorShrinkSetupFootprint.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkSetupFootprint.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkSetupFootprint.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Addresses accessed while preparing a shrinking state's bundle lists

The preliminary placement and classification read their old input columns.
Their writes, as well as all counter clears and bounded appends, lie in the
new shrinking arena. This permits each native segment to run with the
scheduler control memory overlaid below the data.

