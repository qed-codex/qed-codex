---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyHighMask.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyHighMask.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyHighMask.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Guard success for the actual forward mask computed from all supplied raw
scopes.  The high cutoff counts raw entries, including harmless overcounts. 

### `eventually_forwardHighMask_guards`

 The large-input cutoff is uniform in every raw scope family and mark.
Only their explicit polylogarithmic upper resource bounds are supplied by
the caller; half-retention and all nondegeneracy guards are derived here. 
