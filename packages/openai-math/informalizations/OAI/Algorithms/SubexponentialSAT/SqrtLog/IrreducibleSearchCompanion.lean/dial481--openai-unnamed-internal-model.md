---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/IrreducibleSearchCompanion.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IrreducibleSearchCompanion.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IrreducibleSearchCompanion.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Explicit companion recurrence for the supplied monic polynomial

This module supplies the structure constants needed by the dynamic ring
program. It executes only coefficient-vector operations; polynomial
remainder is used solely to state and prove its meaning.


### `cacheVector`

 Materialize every coefficient before the next companion step. 
