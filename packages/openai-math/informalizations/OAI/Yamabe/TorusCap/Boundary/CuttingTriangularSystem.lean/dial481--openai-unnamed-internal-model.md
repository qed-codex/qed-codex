---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CuttingTriangularSystem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingTriangularSystem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingTriangularSystem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Triangular equation for cutting open.

Our matching equations on normal jets are triangular: the jump in each jet of residual
is determined by earlier jumps and one tangential jet jump. This module packages the
exactness, lifting and linearization consequences abstractly to keep jet bookkeeping
away from gauge-Fredholm constructions.


 ## Filling a finite vector one coordinate at a time 

 ## Affine calculus helpers 

 ## Triangular system 

### `TriangularSystem`

 `a, b` include original fields/residuals into broken fields/residuals.
`p` reads normal jet and tangential trace jumps. `t` reads higher tangential jet jumps.
`d` reads residual jet jumps. 

 ## Adding boundary rows 

### `attach`

 Differentiated exactness after incorporating the boundary row
(`q` is tangential trace jump, `R` is the full transmission row).
Then `p` is remaining normal jump. 

 ## Clearing normal jumps 

### `shift_along_curve`

 A velocity giving constant shift in a leading jet clears that jet globally. 

### `Correction`

 Infinitesimal inputs clearing each successive normal jet. 

### `Correction.normalize`

 Every group component can normalize the field.

Here the orbit through each `g` has flows of the prescribed velocity;
implemented by multiplication by exponentials.

