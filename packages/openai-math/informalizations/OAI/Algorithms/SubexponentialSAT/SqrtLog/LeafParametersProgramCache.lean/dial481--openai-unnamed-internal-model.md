---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafParametersProgramCache.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafParametersProgramCache.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafParametersProgramCache.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `output_values`

 These are exactly the three true-unary tapes consumed by the integer
cache bootstrap, plus the preserved binary Qr metadata. 

### `command_eval`

 Concrete binary and unary cache preparation. The binary intermediate
table is retained in every port except the three declared unary outputs. 
