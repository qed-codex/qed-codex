---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/TemporalGaugeCompact.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeCompact.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeCompact.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local compactness at the seam

For solutions on the two pieces, temporalize on the cylindrical regions.
The equations and the boundary condition are still satisfied there.
The guard exactly controls derivatives needed to start bootstrap.
Thus the smoothing theorem applies. In gauges fixing the seam we get
convergence right up to it.


### `transfer`

 Transfer back the gauge and its effect. 
