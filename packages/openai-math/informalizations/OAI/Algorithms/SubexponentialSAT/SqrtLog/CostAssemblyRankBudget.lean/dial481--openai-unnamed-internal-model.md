---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyRankBudget.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyRankBudget.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyRankBudget.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A single proof-only rank parameter for finitely many nodes or queries.
The maximum is used only in the analysis of attained signatures; it does not
require a runtime row-basis computation or bound the number of stored rows. 

### `finite_rank_budget`

 A finite maximum preserves an exact real-valued rank budget. 

### `scheduled_maxTotalRank_le_real`

 Node- or query-dependent masses and ranks may share one exact cost
parameter whenever every mass obeys the same scheduled budget. 
