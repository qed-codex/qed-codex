---
{
  "module": "OAI/Yamabe/AntiSelfDual/CurvatureAlgebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/AntiSelfDual/CurvatureAlgebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/AntiSelfDual/CurvatureAlgebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The zeroth order Weitzenböck action for the anti-self-dual symbol

This file computes the algebraic curvature term for a diagonal curvature
operator and flat twist. A unit sectional curvature acts
* on source: orthogonal projection onto the two directions of the plane;
* on target: under Clifford identification by either plane direction,
  projection complementary to that source projection.

We specialize to tensor sums
* of all planes (round): 3 on source, 4 on self-dual and 0 on scalar;
* of only plane 01 times a scalar (cigar): projects to components 01 on
  source and to last two self-dual coordinates (transverse to the first
  self-dual direction) on target — times that scalar.

We also provide a useful intertwining property: the projections obtained for
plane 01 commute with any infinitesimal rotation in plane 01 (and twist).


### `p`

 Coordinate-axis projection on one-forms. 

### `rot`

 Infinitesimal rotation effect on one-forms, for the generator sending
e_j to e_i (when i and j distinct). 

### `Plane`

 Specification of an infinitesimal element acting by κ times rotation
generator on plane ij, and by U on the twist. We state the consequences for
the induced actions A,B. We only need the target action in composition with
Clifford multiplication by e_i, which suffices by surjectivity. 

 ### Single plane 

 ### Round curvature 

### `roundK`

 Diagonal curvature operator with all sectional curvatures 1. 

 ### Plane 01 

### `sourceP`

 Projection to components 0 and 1. 

### `targetP`

 Projection to self-dual components 1 and 2 (last two). 

### `complementary`

 The complementary projections correspond by either Clifford direction. 

### `cigarK`

 Diagonal curvature operator supported on plane 01. 
