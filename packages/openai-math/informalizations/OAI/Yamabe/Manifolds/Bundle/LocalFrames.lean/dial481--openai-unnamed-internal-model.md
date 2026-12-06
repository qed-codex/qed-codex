---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/LocalFrames.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/LocalFrames.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/LocalFrames.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Principal bundles in local frames

A choice of reference element in each fiber identifies sections with
group-valued functions. These reference elements need not vary continuously.
The frame `σ = P.frame x` near `x` gives a fiber coordinate `(σ y)⁻¹ * a`
for the element `a` above `y`.

`P.Regular n` imposes normalization at the chart centers and compatibility
of the local frames to order `n`. In these coordinates, bundle maps act by
left multiplication.


### `instance [One G] : One (Bundle X G)`

 Trivial bundle. 

### `pull`

 Strict pullback. 

### `push`

 Change of structure group (when ρ is a homomorphism). 

### `prod`

 Product bundle, same base X. 

### `rebase`

 Arbitrary fiber-wise equivariant bijection, transporting the frame choice. 

### `SmoothFrameWithin`

 Local regularity of frame. 

### `SmoothBundleMapWithin`

 Local regularity of a bundle homomorphism P→Q. It acts by left multiplication by g. 

### `RegularWithin`

 The germ at x (within s) of a C^n principal bundle. Says that y's
nearby have normalized frame at y and that the x-based frame satisfies
`SmoothFrameWithin` at y. At x itself we just need normalization, since `SmoothFrameWithin` of
`P.frame x` at x is automatic. 
