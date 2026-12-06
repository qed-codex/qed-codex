---
{
  "module": "OAI/Yamabe/Manifolds/Alternating/Forms.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Alternating/Forms.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Alternating/Forms.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pointwise exterior operations: core definitions

All modules are over ℝ and normed. The type `Alternating E V n` of homogeneous degree n
forms is abbrev for Mathlib's ContinuousAlternatingMap, indexed by Fin n.
Use `Alternating.of0`, `Alternating.of1` to convert vectors or CLMs, with inverses `to0`, `to1`.
`GradedForm E V` is sequences thereof; this variant is convenient for algebra computations
(no cast headaches), or when one actually needs mixed forms.

`Alternating.wedge B α β` pairs V-valued and U-valued forms along a continuous bilinear map B.
There are also `pull` (precompose domain), `map` (postcompose), `contract` (ι, insert as first arg).

This definitions file avoids dependencies even in Manifolds; downstream APIs ideally import
only this much at their public boundary.


### `toGraded`

 Include in mixed forms, as a homogeneous form. 

### `wedgeRaw`

 Raw wedge evaluation, recursively via insertion at the first argument. 

### `scalarWedge`

 Scalar wedge. 
