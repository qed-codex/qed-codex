---
{
  "module": "OAI/Yamabe/CountTransfer/SummingSectors.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/SummingSectors.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/SummingSectors.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `redundant_piece`

 Use an absolutely valued count on a possibly redundant partition.
Here inhabited overlaps suffice to identify the pieces (on the solution
locus). Reduce to the additivity rule for pairwise disjoint pieces.
All the data are type-indexed; we don't need any quotient of sectors. 

 ## Transporting the active class 

### `VanishingCount`

 All counts at labels other than the active one vanish (if defined). 

### `ActiveCountTwo`

 At the active label one can choose a marking with count 2 if defined,
such that all markings with nonzero count there are equivalent to it. 

 ## Partition on the new filling 

### `transition`

 Change of marking from `i` to `k`. 

### `transition_nullhomotopic`

 For equivalent markings, their transition is null. 

 ## Full-cut count on each piece 

### `Hypotheses.has_degree_two`

 The transport bridge across the two surgeries implies a closed
absolute count of two on the new slope. 
