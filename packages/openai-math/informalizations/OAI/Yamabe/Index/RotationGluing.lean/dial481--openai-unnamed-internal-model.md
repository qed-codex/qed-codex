---
{
  "module": "OAI/Yamabe/Index/RotationGluing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/RotationGluing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/RotationGluing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `north`

 Over the north hemisphere, conjugate the block rotation using `A`
on the first summand. At r=0 this is independent of `A`. 

### `south`

 Over the south hemisphere, first change frame using `B⁻¹` on the
second summand, then rotate, then use `B` on the first. 

### `south_glue`

 Compatibility equation, abstracted slightly: transition on the first
input summand is `T`, on the second `U`, while on output summands they are
`V` and `W`, with `T=WA, V=BT, U=BW`. 

### `smoothOn_north`

 Smoothness over north patch U. No regularity assumption on A off overlap. 

### `smoothOn_south`

 Smoothness over south patch V. No regularity assumption on A off overlap. 

### `gamma`

 The gauge part of the `combinedClutch` clutch map. 

### `glue`

 Compatibility of the north and south maps with both source and
target clutch maps (take `R` to be source resp. target representation). 

### `varTest`

 Rotate the sum of two clutch symbols. 
