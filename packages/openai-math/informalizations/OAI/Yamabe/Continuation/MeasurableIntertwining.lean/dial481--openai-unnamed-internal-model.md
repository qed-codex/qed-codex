---
{
  "module": "OAI/Yamabe/Continuation/MeasurableIntertwining.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/MeasurableIntertwining.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/MeasurableIntertwining.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Intertwining in measure

A distance by matching data on a measure space, up to action by a compact group and
a small exceptional set. At distance zero a single match works almost everywhere.


### `MatchingRule`

 A pointwise approximate matching criterion for data terms `A`, with sample space
`S` and matching group `G`. 

### `ApproximateMatch`

 Match at cost e: tolerance e, exceptional set of outer measure ≤ e. 

### `matchingDistance`

 Matching cost. 

### `ae_intertwinesWithin_of_zero`

 Cost zero gives one match working almost everywhere. 

### `MatchingRule.exists_pivots`

 Pick countably many pivots so distances to them detect all points at which one argument
lies in one of countably many separable families, assuming continuity on each family. 

### `glue_ae`

 Glue regular versions. 
