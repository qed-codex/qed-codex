---
{
  "module": "OAI/Computability/VPVNP/PairNativeFlowPrefix.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairNativeFlowPrefix.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairNativeFlowPrefix.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# From a tick-only structured flow to a native configuration prefix

The linked guards execute a single local step. An elementary instruction
whose event is a tick also has a local native successor and preserves both
memories. Composing those successors yields the concrete endpoint and the
exact instruction count independently of the behavior at the exit label.


### `Exec.toPrefix_of_ticks`

 Local steps in the structured derivation give a genuine native prefix
from the entry registers to the exit registers. 

### `Exec.toPrefix`

 Specialization used by the operand and cache arithmetic, which supply
their tick count directly. 
