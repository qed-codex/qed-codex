---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/UniversalRowAssembly.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/UniversalRowAssembly.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/UniversalRowAssembly.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The fixed global source-row command.  Input preparation, every matrix
entry, position selection, delta comparison, cache copies, source emission,
and final workspace cleanup are executable subcommands. 

### `callerCommand`

 The global dispatcher has nine additional registers. Its high metadata
flags are outside this actual fixed subroutine call. 
