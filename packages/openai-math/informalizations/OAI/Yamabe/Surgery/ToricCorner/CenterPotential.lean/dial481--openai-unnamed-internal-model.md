---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/CenterPotential.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterPotential.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterPotential.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Potentials at a resolved corner

In sector momentum coordinates `(x,y)`, the ray potential `rim` intended for
large `y` is the sum of

* a pin potential in `x`, at a bend-dependent width `width`;
* a log potential in a displaced transverse coordinate `rise` (to allow
  gauge choice in accommodating a shear);
* a linear functional.

The pin already has a linear minus log tail. Thus the bend-dependent width
and linear functional can be chosen so that:

* for large `x` the total linear part becomes symmetric in `x,y`;
* the whole potential is preserved crossing the seam near `x=0`.

This achieves exactly matching strictly convex potentials on the whole
exterior of a (bounded) junction. Extend across the junction by regularized
max with a strict core in the developed plane, exploiting a gap between
asymptotic slopes. Matching of potentials (not just of Hessians) is important
for both the max construction and the scalar companion.

Here we package this extension step in a lemma; the requisite positivity of
the exterior Hessian is shown separately.


### `outerCutoff`

 Height beyond which the rim is visible. 

### `outer`

 Smooth everywhere; rim behavior on both ends. 

### `innerPotential`

 Strict, with small asymptotic slope. 

### `Starts`

 The core starts above the exterior layer on the junction. 

### `potential_good`

 By swap compatibility this half-domain positivity result suffices. 
