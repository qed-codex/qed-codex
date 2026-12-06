---
{
  "module": "OAI/Yamabe/Sobolev/MixedTrace.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedTrace.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedTrace.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Coordinate invariance for mixed fields

On the torus we have a local composition theorem for profiles at integer
Sobolev level: composition with a submersion is a bounded operator. Near
the boundary of the domain we still have arbitrary finite-order extensions
of coordinate changes. We put the two together to obtain:

* lifting in arbitrary fixed coordinates;
* precomposition with smooth maps of spatial domains having surjective
  differential, including when the image runs along a domain with boundary.


### `Factors`

 Coordinate factorization by finite-order submersion. 

 ### Extending changes of coordinates 

### `IsLocalCoordinateAt.factors`

 A spatial submersion factors smoothly through any good chart, with a
finite-order extension that necessarily has surjective differential. 

### `factors_good`

 Under the equal-dimension hypothesis we can shuttle back into
canonical good coordinates. 

### `unwrap`

 Replace the torus by Euclidean coordinates. 

 ### Coordinates 

### `exists_torus_coord`

 There are smooth coordinates mapping into a torus. 

### `eventually_torus_coord`

 Locality of the coordinate criterion, and injectivity on some neighborhood. 

 ### Profile transfer 

### `Profile.transfer`

 Transfer a profile in coordinates b to coordinates a, given suitable
factorization at finite order. 

### `MixedGerm.lift`

 Extract local lift at one point, in fixed torus coordinates. 

### `MixedRegularityWithin.of_lift`

 A lift in fixed coordinates suffices. 

 ### Spatial pullback 

### `MixedRegularityWithin.pull`

 Spatial pullback along a smooth map, submersive at the base point. 
