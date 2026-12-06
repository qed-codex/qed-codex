---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLoopDecode.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLoopDecode.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashInputProgramLoopDecode.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Fixed native decoding of one raw hash digit.  The width and modulus are
runtime data.  A digit is split into its coefficient quotient and original
clause-index remainder; the latter is emitted in the source list's canonical
natural-field syntax.  No expanded clause payload is an input. 
