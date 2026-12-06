---
{
  "module": "OAI/Yamabe/Fredholm/ManifoldOrientation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ManifoldOrientation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ManifoldOrientation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Manifold orientations: definitions

For a space `X` with model tangent `E` (in the finite-dimensional manifold
applications), an orientation is a `LinearOrientation E` at each point. `RegularOn`
means that, at each point, pushing these orientations forward to the
point's coordinate chart gives a germ-constant orientation.

Leafwise convention: the orientation is of the leaf tangent; continuity
is required jointly, just as for other geometric data. We also allow any
subset of definition of the orientation, again as for other data (forms,
metrics, ...).

For a map `f : X → Y` between manifolds of equal dimension:

* `Orientation.pullWithin p f s` pulls back the orientation `p` of `Y` to `s` (via
  inverse within derivative, assuming it is everywhere defined and bijective).
* `Orientation.PreservesOrientationOn o p f s` states positivity with respect to the two given
  orientations: the derivative within `s` is an orientation-preserving isomorphism.

All definitions are totalized.


### `cmap`

 Pushforward by a continuous linear isomorphism (given as CLM);
junk when not bijective. 

### `Pos`

 Positivity as an isomorphism of oriented spaces. 

### `sgn`

 The sign of a frame, or zero if degenerate. 

### `Orientation`

 A field of orientations. 

### `PreservesOrientationOn`

 Positive on a set. 

### `const`

 Constant orientation on a vector space. 

### `real`

 Standard orientation of the real line. 

### `prod`

 Product manifold orientation. 

### `pullWithin`

 Pullback via the within derivative. 

### `ofCLM`

 Orientation from a soldering with an oriented vector space. 

### `RegularWithin`

 Continuity (local constancy in charts) within at. 

### `RegularOn`

 Continuity on a set. 
