---
{
  "module": "OAI/Yamabe/Surgery/Drilling/CapChart.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CapChart.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/CapChart.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The exceptional chart has a deck involution combining a half-turn in the normal plane with a half-
period translation on the torus.



Coordinates at the exceptional corner. `CornerChart` and `DoubleCornerChart` express topological
compatibility with the ambient manifold (single-valued charts and double-
cover charts, respectively).


### `AmbientCapPoint`

 Ambient cap coordinates. 

### `deck`

 Deck involution in the raw half-corner model. 

### `doubleAngle`

 Double the first short angle. 

### `halfBack`

 Change to adapted cap coordinates, on the double cover.
`k` is the normal scale. 

### `capped`

 Adapted cap chart. Choose either preimage for `dbl`; on the
region in use this is independent. 

### `CornerChart`

 `c` is a chart up to radius `r`. 

### `DoubleCornerChart`

 `raw` is a half-corner double-cover chart up to radius `r`. 
