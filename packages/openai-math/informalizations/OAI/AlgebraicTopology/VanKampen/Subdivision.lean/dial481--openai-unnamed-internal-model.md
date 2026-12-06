---
{
  "module": "OAI/AlgebraicTopology/VanKampen/Subdivision.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/Subdivision.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/Subdivision.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Subdivision on the interval

First the value along a path within one open set. Then along a continuous map of the whole
interval into the space, construct a function `I → G` parallel for the local transports.


### `AgreesOnOverlaps`

 The overlap condition can be expressed without inclusions or endpoint casts. 

### `segmentPath`

 Straight segment, degenerate and descending cases allowed. 

### `subpathValue`

 Local value. Only needed with weakly increasing endpoints and image inside U. Here `U`
could also be a closed set or any set. 

### `clipped`

 Restriction with domain still the whole interval. 

### `subpathValue_const`

 Invariance under a constant parameter path. 

### `subpathValue_pull`

 Global transports restricted to U agree with the local value. 

### `Parallel`

 Parallel from `0` up to `d`; this doesn't prescribe the initial value. 

### `step`

 Extend a parallel function one interval. 
