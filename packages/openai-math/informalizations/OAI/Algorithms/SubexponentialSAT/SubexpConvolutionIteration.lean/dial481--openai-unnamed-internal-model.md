---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpConvolutionIteration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpConvolutionIteration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpConvolutionIteration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Unary runtime-loop execution used by both convolution loops. The body
obligation contains actual executions; the loop invariant concerns physical
stacks and may include decoded coefficient arrays and their lengths. 

### `unaryBudget`

 One branch test per iteration plus the final failing branch. 

### `unaryRun_eval`

 The initial physical peek is included in the bound. The body may change
all registers because the next peek establishes the loop guard anew. 
