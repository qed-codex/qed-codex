---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointSparsify.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointSparsify.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointSparsify.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Appendix A: literal-core branching with disjoint exact-count children. 

### `selected`

 All clauses of the chosen width containing the chosen core. 

### `petals`

 Petals are remainders, with no disjointness requirement between them. 

### `negatedCoreUnits`

 Unit clauses forcing every core literal to be false. 

### `insertedB`

 Only genuinely new clauses are counted as insertion events. 
