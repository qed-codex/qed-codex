---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/BucketProgramCostPolynomial.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/BucketProgramCostPolynomial.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/BucketProgramCostPolynomial.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 One absolute polynomial bound suitable for the final uniform runtime
assembly. The exponential factor is explicitly squared: it is not hidden
inside the polynomial in dimensions and coefficient bit lengths. 

### `uniformTotal`

 The exact cost expression after bounding each ordinary size parameter
by s; N remains the separate number of Boolean assignments. 

### `total_coarse`

 D is the actual serialized number of rows, not a rank surrogate. 

### `signedTotal_coarse`

 Fixed degree six in ordinary input sizes, and exactly a quadratic
Boolean-enumeration factor. This includes actual signed preprocessing. 
