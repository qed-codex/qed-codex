---
{
  "module": "OAI/Computability/VPVNP/PairRefreshHookWrites.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshHookWrites.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshHookWrites.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The accepted refresh hook leaves external RAM intact

The row locator and older-half reader change only private state. The selected
action updates private scratch and the label histogram. Their complete
chronological trace therefore replays on the same external memory.

