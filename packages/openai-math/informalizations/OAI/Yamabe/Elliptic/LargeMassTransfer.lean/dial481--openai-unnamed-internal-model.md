---
{
  "module": "OAI/Yamabe/Elliptic/LargeMassTransfer.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassTransfer.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassTransfer.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Transfer of a local solution

Suppose our operators outside and inside a chart are intertwined (in chosen frames).
From uniform right inverses for the second-order operator on the chart model we get a
local solver: operators G(t) : H^m → H^(m+2) right inverting t + D'D near a given point,
and tending to zero in operator norm H^m → H^(m+1).


### `second`

 The principal operator `D'D`. 

### `LocalSolved`

 Local solution near x. `L` will be D'D. 

### `pull`

 Pullback across the chart, followed by a cutoff, as a CLM at any high level. 

### `transfer`

 If the model problem in a chart has uniform right inverses, we can solve locally. 
