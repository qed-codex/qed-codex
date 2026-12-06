---
{
  "module": "OAI/Yamabe/Monopole/OrbitSharp.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OrbitSharp.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OrbitSharp.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Equality in the sharp moment inequality reduces to three possible supports for the spinor. The
proof splits its coordinates into two matrices and four triplets and analyzes the constraints
using cross products.



Three-dimensional linear algebra for symmetric-square coordinates.
The bilinear pairing has matrix with antidiagonal entries `+1, -1, +1`.
The cross product uses the same pairing.


 Weight coordinates, and expansion of the moment coefficients. 

 Rotating a dependent pair of triplets, and rotating an isotropic line to highest weight. 

 Canonical trilinear shape from the vanishing C-moments. 

### `a`

 Each canonical shape has only three possibly occupied trilinear coordinates:
a in (+, -, +), b in (-, +, +), c in (+, +, -), with `a*b=0`. 

### `RotationInvariantFamily`

 Any nonempty turn-closed family of constrained spinors. 

### `CoordinateNormalForm.turnB`

 In ruling A (`b=0`), a B turn can be compensated by a C turn. 

### `CoordinateNormalForm.turnA`

 In ruling B (`a=0`), an A turn can be compensated by a C turn. 

 The remaining moments in canonical trilinear shape. 

 Rotation to normal forms. 

 Sharp constrained B-moment inequality and equality support. 

### `sharp`

 Sharp inequality for the moment map. 

### `singular`

 `k` selects whether the +, + slot carries positive or negative D weight. 
