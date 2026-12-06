---
{
  "module": "OAI/Yamabe/TorusCap/ComplexAdjoint/Complex.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ComplexAdjoint/Complex.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ComplexAdjoint/Complex.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Complexified gauge algebra in root coordinates

Soft data transverse to the axis live in exactly this space: if the two
transverse connection components are `a1 a2 : GaugeAlgebra`, we combine them into
`ComplexAdjoint.mk a1 a2` (representing `a1 + i a2`). The root coordinates are the
complex-linear extensions of `GaugeAlgebra.root`. In particular, `re`, `im` are
with respect to the original real form, not root-coordinate-wise.


### `ComplexAdjoint`

 Complexification of `GaugeAlgebra`. Instance setup analogous to `Spinor`. 

### `ortho`

 Isometric identification via root coordinates. 

### `root`

 One root (or Cartan) coordinate. 

### `ofFun`

 Assemble from root coordinates. 

### `mk`

 Combine real and imaginary parts. 

### `mkL`

 `mk` as a continuous linear equivalence. 
