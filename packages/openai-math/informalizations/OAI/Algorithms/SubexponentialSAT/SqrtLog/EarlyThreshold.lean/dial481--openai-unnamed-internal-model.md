---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/EarlyThreshold.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/EarlyThreshold.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/EarlyThreshold.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A paid, fixed native producer of the early high-incidence threshold.
The source is the original ambient count in bank slot 0.  It is never replaced
by the residual count or by the later block-size parameter. 

### `code`

 The only modified public words are 13 and 16.  The arithmetic operations
already include their concrete bit-level implementation and scratch cleanup. 

### `instruction_shape_frame`

 Strengthening of the circuit execution lemma with exact preservation of
every word outside the instruction's destination. 

### `budget_eq`

 This expression charges both clears, copying, the binary logarithm,
binary square root, and both additions. 

### `inputWords`

 The standard isolated input bank contains only the original ambient
binary word.  Padding zero bits is allowed. 
