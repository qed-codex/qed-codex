---
{
  "module": "OAI/Yamabe/Manifolds/Submanifolds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Submanifolds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Submanifolds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Submanifolds as subtypes with unchanged model

The low-priority subtype `Model` reduces chart targets and
invariants to those on subsets (`leafTarget_subtype`, `inside_subtype`,
`uniqueDiffOnLeaves_subtype`, `diff_restrict`, etc.).

Use `reg_subtype_open` for open subsets and `reg_subtype` for
uniquely differentiable subsets with dense interior in plain manifolds.


 ## Charts 

 ## Differential 

 ## Regularity 

### `reg_subtype_leaf_open`

 Use when `s` is relatively open on each leaf, e.g. a leaf. 
