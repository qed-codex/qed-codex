---
{
  "module": "OAI/Computability/VPVNP/LivePublicCounterOperands.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LivePublicCounterOperands.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LivePublicCounterOperands.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The auxiliary public table in the live linker's operand format 

### `actualPrefix`

 The length and packed word of the supplied universal-machine program's literal prefix. 

### `operands`

 Positions 7 and 12 come from the input prefix. Every other operand uses geometry arithmetic. 

### `fixed_runs`

 Physical execution of the auxiliary table loader, with a fixed program independent of its own prefix. 
