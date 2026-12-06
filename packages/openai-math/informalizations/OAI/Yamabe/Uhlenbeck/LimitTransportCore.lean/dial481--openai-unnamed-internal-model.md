---
{
  "module": "OAI/Yamabe/Uhlenbeck/LimitTransportCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LimitTransportCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LimitTransportCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Two connections related by a gauge transformation off
the limit leaf. Where both connections extend, so does the gauge.
Proof: fix its limit at one basepoint (by compactness), and parallel
transport in a contracting neighborhood.


### `sm_cloud`

 For a map from a cloud into a space, continuity suffices. 

### `center`

 Extend the gauge value at the center continuously in bundle coordinates. 

### `contract`

 A contracting neighborhood, preserving cloud coordinate.
We enforce endpoint identities everywhere, since they are used as
pullback maps for bundles. 

### `regular_near`

 The local regularity hypotheses persist near the missing point. 
