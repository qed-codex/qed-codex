---
{
  "module": "OAI/Yamabe/Continuation/GaugePuncture.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/GaugePuncture.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/GaugePuncture.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Punctured gauges, topological argument

An elementary approximation argument identifying the homotopy type
of a based gauge group when the bundle on the complement of the base
point is trivial.



An elementary criterion for a finer model of a space of maps to give its
correct homotopy type. We will use it to interpolate gauges in two
different topologies at once.


### `by_blending`

 Approximate the identity of `B` by mapping continuously into the
convex cells `cell b`, then retract into the model `A`. By `small`, this
gives a right homotopy inverse to `i`. It is also a left homotopy inverse:
both maps at `a` lift into the same convex cell at `i a`.


### `EvaluationModel`

 Data expressing values of gauges and matrix fields in one
trivialization over the punctured space, and a second trivialization at
the single base point `b`. Do **not** demand continuity everywhere! It
suffices to have continuity at pairs (field, point) when either the point
is not `b`, or the field is based.


### `EvaluationModel.approximate_in_convex_sets`

 Partition of unity property. 


Puncture-framing identifies the based gauge group, up to homotopy,
by an actual continuous group homomorphism.


### `val_param`

 Matrices depending continuously on a parameter, all based. 

### `window`

 A matrix field is centered and lies pointwise in a small ball around
the target. 

### `model`

 The continuous group homomorphism into the based mapping space
defined by evaluation in punctured coordinates is a homotopy equivalence. 
