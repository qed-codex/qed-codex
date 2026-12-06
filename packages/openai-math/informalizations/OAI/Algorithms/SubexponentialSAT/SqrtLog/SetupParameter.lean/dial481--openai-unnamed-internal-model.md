---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/SetupParameter.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SetupParameter.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SetupParameter.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `prelude_eval`

 The prelude computes the fourth power with two checked multiplications,
then copies the logarithmic bound into the actual loop counter. 

### `command_eval`

 The complete concrete parameter search, with all prefix arithmetic charged. 

### `bound_cubic`

 In particular the search cost is polynomial in the logarithmic loop bound
and the two actual input word lengths, including arbitrary zero padding. 
