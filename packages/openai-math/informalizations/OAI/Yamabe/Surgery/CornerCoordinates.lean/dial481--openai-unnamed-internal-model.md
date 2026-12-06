---
{
  "module": "OAI/Yamabe/Surgery/CornerCoordinates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CornerCoordinates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CornerCoordinates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Corner combinatorics

Sector labels come in five fans. The exceptional fan is a half-fan.
To develop its normal plane and record its order-two holonomy it is
convenient to develop *twice around* it. The resulting developed sectors
are indexed by twenty petals, forming complete fans.


### `Frame`

 Integral frame in the momentum plane, sending global coordinates
to local sector coordinates. `sign` records the running sign, necessarily
negative after going once around the half-fan. 

### `walk`

 Induct around the given fan. 

### `CornerCoord`

 First and second cuffs, (momentum, angle) in each. 

### `deck`

 Holonomy after once around the exceptional corner. 

### `OnCore`

 The core torus (or its preimage). 
