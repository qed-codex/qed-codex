---
{
  "module": "OAI/Computability/VPVNP/CompressorBundleGatherFootprint.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorBundleGatherFootprint.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorBundleGatherFootprint.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Physical addresses of the fixed shrinking key gather

Each cursor reads one initialized ID slot, follows that actual ID to a
classifier key and writes exactly the corresponding gathered-key slot.
Unused padding in the ID rectangle has no effect on the footprint.

