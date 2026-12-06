---
{
  "module": "OAI/Yamabe/Degree/AbsoluteCount.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/AbsoluteCount.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/AbsoluteCount.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Optional absolute degree

A small convenience bundling index/orientability checks into degree transport.


### `absDegree?`

 `some n` means integral (index zero and orientable), absolute degree `n`.
Use when `FredholmEquation` (any index) and `IsolatedLocus`. 

### `zeros`

 Zeros in a region. 
