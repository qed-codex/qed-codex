---
{
  "module": "OAI/Yamabe/Continuation/TransportCharts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/TransportCharts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/TransportCharts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Segments in convex coordinate charts

Join points by pulling back straight segments in the model space. The resulting
family of paths will be used to compare parallel transport.


### `ConvexChart`

 A coordinate chart and a ball within it. 

### `image`

 Chart domain. 

### `closedBallImage`

 Closed testing ball. 

### `openBallImage`

 Open testing ball. 

### `pairs`

 Sampling pairs for the convex chart. 

### `pairsThrough`

 Pairs whose edge hits q. 

### `segmentImage`

 The entire coordinate line through z and w, as long as it's in the chart. 

### `Within`

 The tests at this pair depend only on what happens on K. 

### `large_pairs`

 Constrain all segments to a compactum in X minus finite D at small cost. 
