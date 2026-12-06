---
{
  "module": "OAI/Computability/VPVNP/RAMTapeRoutinePorts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeRoutinePorts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeRoutinePorts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Preserving the caller's other stacks when running a finite routine 

### `FiniteRoutine.onPorts`

 Run an existing routine at the caller's physical port names. The control
states, including the normal return, are copied verbatim. 
