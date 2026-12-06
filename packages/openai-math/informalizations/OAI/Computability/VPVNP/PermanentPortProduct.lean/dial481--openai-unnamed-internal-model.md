---
{
  "module": "OAI/Computability/VPVNP/PermanentPortProduct.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentPortProduct.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentPortProduct.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Coefficient of a product of equality gadgets

Each copy has three private columns. Once the incoming port choices have been
fixed, the squarefree coefficient factors across copies. A disagreement in a
single copy makes the entire coefficient vanish.


### `coeff_portProduct`

 All incoming port pairs must agree, and each used pair contributes both
of its exit weights. 
