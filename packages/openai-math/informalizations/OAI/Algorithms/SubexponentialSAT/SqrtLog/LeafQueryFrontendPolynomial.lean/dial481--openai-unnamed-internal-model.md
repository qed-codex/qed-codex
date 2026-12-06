---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendPolynomial.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendPolynomial.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendPolynomial.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `inputBudget_polynomial`

 One fixed polynomial bounds the complete frontend from its physical input
capacity, uniformly over queries and fixed-width choices. 

### `frontend_time_polynomial`

 Every actual native frontend run satisfies the same ordinary-polynomial
bound; no intermediate state, computed parameter, or free statistics input is
assumed in this theorem. 
