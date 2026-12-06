---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendUniform.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendUniform.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafQueryFrontendUniform.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `frontend_eval_input_bound`

 The actual frontend has a bound depending only on its physical input query
and the fixed formula width. No intermediate state or computed padding witness
occurs in this bound. 

### `frontend_time_le`

 The input bound applies to every occurrence of the frontend in a larger
execution, by uniqueness of its deterministic instruction count. 
