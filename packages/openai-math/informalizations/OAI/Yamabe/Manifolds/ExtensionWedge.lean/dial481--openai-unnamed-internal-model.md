---
{
  "module": "OAI/Yamabe/Manifolds/ExtensionWedge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionWedge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionWedge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Wedges and extension from them

`ParametricOn.extend_open` extends the entire family to an ambient open set near a
wedge point, with no change in the parameter domain. We allow infinitely
many parameters, infinite differentiability and arbitrary normed spaces.

The induction strips one face at a time. For an extension point on the
wrong side of that face, moving along the common inward vector to a sample
on the right side automatically preserves the other inequalities. No
assumption that faces are linearly independent.


### `of_finset`

 Criterion with a finite system of (possibly inactive) constraints. 

### `ParametricOn.extend_open`

 Extend the family near a wedge point. 
