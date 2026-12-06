---
{
  "module": "OAI/Computability/VPVNP/CompressorRefreshStageSupport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshStageSupport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshStageSupport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Memory operands of the installed expander-refresh workers

The worker recipes only read the six inputs from the current level. The
admission grid and supply weights in the selected motif are fixed literals.


### `InputReads`

 At the given public words, state and memory, evaluating the six refresh level inputs reads
only addresses satisfying the supplied predicate. 
