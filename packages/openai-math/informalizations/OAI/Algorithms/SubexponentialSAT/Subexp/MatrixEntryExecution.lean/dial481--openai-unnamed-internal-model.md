---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/MatrixEntryExecution.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixEntryExecution.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixEntryExecution.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Execution of the fixed joint-entry program on canonical type and scalar
bytes. All changing dimensions occur only in the runtime input stacks. 

### `program_runsIn`

 Canonical bytes for the actual normalized joint-matrix entry. The theorem
includes the terminal machine state and preserves all ten input stacks. 
