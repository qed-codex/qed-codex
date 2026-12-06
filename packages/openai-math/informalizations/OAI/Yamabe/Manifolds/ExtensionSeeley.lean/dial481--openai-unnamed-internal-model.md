---
{
  "module": "OAI/Yamabe/Manifolds/ExtensionSeeley.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionSeeley.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ExtensionSeeley.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The local extension engine

To extend across one planar face, keep the function on the positive side;
on the negative side (height `t < 0`) take
`∑ i, weight i • χ(b² t) • f (sample b x)`
with `b = node i ≤ -1`, cutoff `χ`, and sample obtained by moving in the
inward direction to height `b t`. Here `f` can belong to a parametric family.

As `t → 0`, the cutoff condition `|b² t| ≤ 1` implies that `b t → 0`
uniformly: the dependence on the input is *germ local*. Compose the jet of
`(x,r) ↦ χ(r) • f x` with affine maps `x ↦ (sample b x, b² t)`, so we have
local bounds growing only polynomially in `b`. The weights are summable
against such growth. At the face the cutoff is flat; the affine pullbacks
give the original jet after summation, because the weights reproduce the
value at `1` for every polynomial in `b`. Off the face the sums are locally
finite; no completeness of the codomain is needed.

See `Face.parametric_reflect` for a statement with the geometric domain conditions.



# A signed measure on a discrete sequence of negative numbers

Choose nodes ≤ −1 escaping to −∞ and weights integrating all monomials
to 1. Add finite blocks successively, correcting one degree at a time;
dilate the nodes so contribution to *lower* absolute moments is tiny.


### `hasSum_moment`

 Exact moment identities of every order. 


# Affine samples across a face


### `Face`

 Signed height and an inward vector along which to reflect. 

### `small_height`

 The shrinking support mechanism: as the extension point approaches
the face, even the samples of very high dilation stay local. 

### `hasSum_multi`

 Integrate a multilinear map on a line by expansion and moments. 

### `Face.hasSum_pull`

 Across the samples, integration of any fixed covariant tensor gives itself. 


# The cutoff and its jet

We give the cutoff an extra independent variable. The cut-off family has a
jointly continuous jet; all later differentiations reduce to affine pullback.


### `cut_bound`

 Bounds uniform in the cutoff variable. 


# Extension across one face


### `reflect`

 Reflection extension. 

### `parametric_reflect`

 Extend across one face, with an explicit germ-local formula. 
