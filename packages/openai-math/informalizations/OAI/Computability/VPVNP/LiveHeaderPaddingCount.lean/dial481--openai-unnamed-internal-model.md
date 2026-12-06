---
{
  "module": "OAI/Computability/VPVNP/LiveHeaderPaddingCount.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderPaddingCount.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderPaddingCount.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The specified group count enforces both native padding guards

On evaluation paths the incoming-format check supplies the left cut's
padding. A nonzero outgoing pair count supplies the right exponents' padding,
and a nonzero outgoing tail count supplies a canonical evaluator cut. Unit
paths use the all-zero cuts on both sides.


### `specifiedGroupCount_ne_zero_valid`

 A nonzero mathematical group count forces both scheduled physical padding
scans to accept, for the actual mode selected on those cuts. 
