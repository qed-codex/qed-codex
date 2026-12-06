---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/CRTLocalProgramExecutionInit.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CRTLocalProgramExecutionInit.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/CRTLocalProgramExecutionInit.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Exact initialization and scan-state bridges for the native local CRT
controller. Only finite stack programs occur in these statements. 

### `executionInitialization`

 The initialization code, kept shallow so its trace can be checked
independently of the later arithmetic stages. Definitionally equal to
`initializeLocal` in the final controller. 
