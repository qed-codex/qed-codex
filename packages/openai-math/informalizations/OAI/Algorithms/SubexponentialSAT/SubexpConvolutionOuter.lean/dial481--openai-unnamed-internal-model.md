---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpConvolutionOuter.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpConvolutionOuter.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpConvolutionOuter.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The outer triangular loop of the fixed convolution controller. Each row
copies the preserved right-hand array, consumes one left coefficient, and
executes only the still-relevant output positions. 

### `outerStep_run`

 One actual row of the convolution, including preparation and cleanup. 

### `outerLoop_run`

 Actual execution of all remaining triangular rows. The proof invariant
tracks the remaining value computation and the physical unary counters. 
