---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramEntryBankCache.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramEntryBankCache.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LayoutProgramEntryBankCache.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `CacheWords`

 The persistent cache fields. There is deliberately no condition on the
caller's private accumulator and queue ports212..251. 

### `covered_attach`

 Reattach the two covered-case branches around an actual inner trace. 

### `selected_attach`

 Reattach the row-covered flag after either concrete branch has run. 
