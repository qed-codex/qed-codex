---
{
  "module": "OAI/Yamabe/Surgery/HardyPoint/Bounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/HardyPoint/Bounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/HardyPoint/Bounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Bounds for transferring the Hardy estimate to product coordinates. 


# Hardy bound: transferring from product/collar coordinates

For each factor we want a crude upper bound on that summand of the metric
(times depth squared). The reference is the fixed pants metric.

* For factors with a bound by the fixed metric already, just lose a
  global constant (bounded depth).
* In a cuff collar at momentum p, it suffices to have a bound of order 1/p²
  in the standard coordinates: the fixed metric is uniformly nondegenerate
  in this frame. The conclusion includes p = 0 with no need for a bound there.
* Combine these observations in product coordinates, cuff coordinates on one
  factor only, or cuff coordinates on both factors.


### `cuff_bound`

 The cuff metric is bounded below by 1/1000 times the coordinate norm square.
Transfer a normal-direction estimate to all vectors on the cuff side. 
