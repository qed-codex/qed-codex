---
{
  "module": "OAI/Yamabe/Localization/QuaternionOffsets.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/QuaternionOffsets.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/QuaternionOffsets.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Quaternion offsets

Central calculations with the `Sp1` elements needed in constructing the
canonical `Pin`-invariant spinor and the core model's special rotations.


### `r`

 1/√2 

### `offset`

 Offset of the calibration representative for the canonical spinor.

`(k, (j-k)/√2, (j+k)/√2, 1)`. 

### `diag_mul_offset`

 Conjugation negates the torus direction in each factor. 

### `j_mul_offset`

 Offset turns diagonal j to the inverse j-rotor of the calibration representative. 

### `sheet`

 Deck element in adapted frame. 

### `switch`

 Spin lift of S taking `(x₀,x₁,x₂,x₃)` to `(-x₀,x₂,x₁,x₃)`. 

### `switch_mul_i`

 Its positive-spin projection conjugates i to -j. 
