---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanServiceBasic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanServiceBasic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanServiceBasic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Shared native coefficient-ring ABI. All service programs have fixed size. 

### `ServiceStore`

 Public ports are result0, modulus5, operands8/9, degree11, width12,
base scalar zero17, and cached k-major table22. Other fields are private work. 
