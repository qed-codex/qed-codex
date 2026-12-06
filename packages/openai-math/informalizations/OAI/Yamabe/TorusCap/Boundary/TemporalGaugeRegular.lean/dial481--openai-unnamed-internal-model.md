---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/TemporalGaugeRegular.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeRegular.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeRegular.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Temporal gauge gauges and parallel transport

All gauge statements are on the fixed closed slab. The bundle is trivial
there. Working within the slab, including all its boundary points, suffices.

* `tempGauge` depends with no loss of derivatives.
* It preserves rotations and equals identity at the seam.

These are consequences of parallel transport. The additional crucial
property of temporal gauge (killing the normal component) is treated
separately.

