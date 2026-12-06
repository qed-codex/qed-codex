---
{
  "module": "OAI/Yamabe/Localization/CollarGauge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CollarGauge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CollarGauge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Cylindrical gauge calculus for SeamRestriction

GaugeConvergence: gauge-adjusted convergence on an open cuff.


### `GaugeConvergence.uncut`

 Carry cylindrical convergence to cap near seam, using actual transports
of cylinder gauges. Thus seeds the cap patch. 

### `exists_shift`

 Multiplier aligning cuff gauges to cap gauges on seam.
If the cap patch transitions by fixed base adjustment `b`,
and `k` marks its limiting solution, this multiplies by exactly
their composite trace (extended normally constant). 

### `GaugeConvergence.shadow_eq`

 With gauge sequences aligned on seam, the two limits have same trace. 
