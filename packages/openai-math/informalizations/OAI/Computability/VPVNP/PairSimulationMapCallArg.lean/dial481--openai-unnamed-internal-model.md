---
{
  "module": "OAI/Computability/VPVNP/PairSimulationMapCallArg.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationMapCallArg.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationMapCallArg.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Word fields of the private motif-call descriptor

Every map initializer reads a fixed set of addresses and widths. Its callers
use this same field order to compile their descriptor writes.


### `Arg`

 A fixed descriptor with no derived ends, offsets, or per-copy selector sequence. 
