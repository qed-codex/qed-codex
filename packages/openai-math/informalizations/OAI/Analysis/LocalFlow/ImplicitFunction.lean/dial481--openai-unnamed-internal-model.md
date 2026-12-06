---
{
  "module": "OAI/Analysis/LocalFlow/ImplicitFunction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/ImplicitFunction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/ImplicitFunction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A smooth local inverse and an implicit function with identity partial derivative. 

### `exists_smooth_implicit_function`

 Near a zero of `f`, the equation `f (x, y) = 0` determines `y` smoothly and
uniquely as a function of `x` if the partial derivative in `y` is the identity. 
