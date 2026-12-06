---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/TemporalGaugeFlat.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeFlat.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeFlat.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Vanishing components and flatness via transport variation

The connection in temporal gauge has no normal component. If curvature
vanishes, its other components equal their initial values, so (in the
spinor-zero case) agreement with the reference at the seam forces size
zero. Both assertions follow from the variation formula: we gauge the
endpoint connection by inverse transport. Thus in a direction for which
the curvature contribution vanishes, this gauged connection agrees with
the pullback by retraction onto the seam.


### `component`

 Read the variation formula in a direction `v` in which curvature
does not contribute. 
