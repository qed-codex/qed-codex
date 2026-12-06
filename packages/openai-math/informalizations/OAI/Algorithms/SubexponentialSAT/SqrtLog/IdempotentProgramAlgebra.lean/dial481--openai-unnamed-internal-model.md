---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramAlgebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramAlgebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramAlgebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A direct H-adic multiplication table.  Entries are small integers computed
from bounded indices. No polynomial division or choice of a polynomial normal
form occurs in these executable definitions. 

### `atomInteger`

 One explicitly indexed coefficient, omitted automatically past `3*t`. 

### `hadicTable`

 Products of `X^a H^s`, with `a < 3`, need only the relations for X^3,X^4. 
