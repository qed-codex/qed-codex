---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointReuse/SparseAccumulatorProgram.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointReuse/SparseAccumulatorProgram.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLogSpace/DisjointReuse/SparseAccumulatorProgram.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A fixed finite binary accumulator with actual source traces and local prefixSteps bounds. 

### `command`

 One fixed bit program adds and immediately canonicalizes the accumulator.
The output occupies stack zero; both temporary stacks are empty at return. 

### `prefix_dataBits_le`

 The runtime bound is linear in both input word lengths, so this local
trace-growth estimate is polynomial independently of the number of leaves. 

### `canonical_execution`

 The same actual accumulator execution returns the canonical sum and has
linear all-prefix source-stack space whenever the sum is an `n`-variable count. 
