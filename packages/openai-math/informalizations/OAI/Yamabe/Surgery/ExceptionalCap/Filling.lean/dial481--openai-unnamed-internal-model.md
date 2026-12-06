---
{
  "module": "OAI/Yamabe/Surgery/ExceptionalCap/Filling.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ExceptionalCap/Filling.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ExceptionalCap/Filling.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The closed manifold X(3,4,0)

The two glued products of pairs of pants form `blockManifold`. Replacing the
tube around the arc torus with slope `μ + λ` gives `arcFilling`. The surgery
below replaces the exceptional corner with a cap of slope `3τ + 4c`.

The manifold is fixed as the scale of the collar around the corner varies.


### `surgery`

 Fill the corner by the `p=3` cap instead of the `p=2` cap. 

### `operation`

 The actual corner surgery. 

### `filledManifold`

 The closed manifold X(3,4,0). 
