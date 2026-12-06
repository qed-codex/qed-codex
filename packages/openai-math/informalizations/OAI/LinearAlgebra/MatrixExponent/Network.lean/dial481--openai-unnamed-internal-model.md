---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/Network.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Network.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/Network.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Trivalent bit networks

A bundle is a binary tree of bit positions. Rewiring only permutes the
positions (with changes of parenthesization). Networks are built by
juxtaposing vertex tables and joining wires, summing over their shared
values. Trace allows internal cycles. Size counts vertices and exterior bits.


### `Net`

 The last index counts vertices, excluding exterior wires. 
