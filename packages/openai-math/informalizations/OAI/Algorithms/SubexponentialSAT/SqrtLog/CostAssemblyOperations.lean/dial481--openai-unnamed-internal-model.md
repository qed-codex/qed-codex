---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyOperations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyOperations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CostAssemblyOperations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `queryArithmetic`

 Ring/key operations for all supports: stored moments, support weights,
per-head local-jet preparation, output extraction, and explicit mask storage.
`prep` is a cost per bucket assignment and support. 

### `queryArithmetic_le`

 The only exponential resources are support count M and bucket enumeration
E. All other dimensions are bounded by the explicit ordinary parameter S. 
