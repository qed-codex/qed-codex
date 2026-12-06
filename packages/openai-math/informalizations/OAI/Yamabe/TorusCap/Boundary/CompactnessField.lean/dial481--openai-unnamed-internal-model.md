---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CompactnessField.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessField.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessField.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The tangential field on a collar

Normalize time on each half to distance from boundary. Derive
the evolution for the tangential component of a solution in
temporal gauge; also recover the desired smoothness from rapid
decay of this field.


### `len`

 The half-collar length. 

### `span`

 Normalized time interval. 

### `side`

 False on the left half, true on the right. 

### `field`

 Normalized tangential field. 

### `quad`

 Nonlinearity of the evolution equation. 

### `temporal_first`

 Rewrite the first-order part on temporal fields. 

### `TemporalBounds.evol`

 Evolution of the normalized tangential field. 

### `smooth_of_decay`

 Rapid decay of normalized tangential fields suffices. 
