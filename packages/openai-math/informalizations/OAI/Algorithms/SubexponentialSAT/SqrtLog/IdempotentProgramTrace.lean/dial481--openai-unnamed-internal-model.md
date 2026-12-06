---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramTrace.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramTrace.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/IdempotentProgramTrace.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A fixed four-register Newton instruction stream and its exact execution
relation. Registers contain coefficient arrays at the intended instantiation.
This is an arithmetic-register trace, not yet a native Boolean-stack trace. 

### `liftCode`

 Only the constant seven-instruction block is copied; expressions do not
expand recursively with the Newton iteration count. 

### `liftCode_result`

 Exact code-word correspondence, independent of any semantic decoder. 
