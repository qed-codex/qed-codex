---
{
  "module": "OAI/Yamabe/Surgery/Hardy/Volume.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/Volume.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/Volume.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Volume decomposition

Pull the metric volume back to the two blocks. The metric has block
area as a local almost Kähler form, so its volume is exactly product
volume. There are two measure issues to check: the missing slit has
zero mass in the model volume, and the image of the faces has zero
mass in the target volume.


### `den_append`

 The block density is evaluation of half-area-square on appended frames. 

### `chart`

 The two parametrizations in basic block order. 

### `U`

 Their open, injective parts. 

### `den_pull`

 Evaluate the pullback density using compatibility of axes. 

### `den_eq`

 Equality on appended frames implies equality of densities. 

### `image_null`

 Discarding faces is safe in the target as well. 
