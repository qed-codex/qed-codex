---
{
  "module": "OAI/Yamabe/Surgery/Drilling/CoreComplete.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CoreComplete.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CoreComplete.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Transfer the terminal base geometry across the cap replacement. 

### `diagonal`

 Piecewise choice in the raw geometry data. 

### `TubeMatch`

 Agreement of a tube's geometry with model geometry. This relation
uses within derivatives to also handle the one-sided tubes. 

### `merge`

 Glue the raw geometries. On the whole tube we pull the tube model; off
the tube pull via the inverse of the left/right inclusion. Even though this
is just a pointwise choice, compatibility lets us characterize the result
on each full side, as needed to get regularity across this division. 

### `RegularWithBoundAt`

 Local conditions to transfer by matching geometries. 

### `extend_to_filling`

 The local core data extend over a compatible filling. 
