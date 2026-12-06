---
{
  "module": "OAI/Computability/VPVNP/EvaluatorTallySafety.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/EvaluatorTallySafety.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/EvaluatorTallySafety.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # All-branch clock and storage bounds for unary evaluator scans

The two counters move one mark per iteration, then the used index is
discarded. Only the callback needs a separate bound on its internal banks.


### `loop_bounded`

 The tally scan meets the same clock bound on all paths, including
rejecting ones, and preserves the given storage bound at every instruction. 
