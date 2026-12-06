---
{
  "module": "OAI/Yamabe/Uhlenbeck/LocalCompactnessDefs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LocalCompactnessDefs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LocalCompactnessDefs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Two local estimates control convergence modulo gauge on balls and extension over a puncture.


### `SmallEnergySolution`

 Inputs on a ball or punctured ball. Energy here is normalized
using the component norm on the anti-self-dual curvature.
Thus the integrand is twice the ordinary ASD squared norm. 

### `InGauge`

 Gauge relating the inputs to some better-controlled fields. 

### `Estimates`

 local small energy estimates for augmented systems. 

### `Estimates.cloud`

 Compactness: in suitable gauges locally, smooth extension over the ultrafilter. 

### `Estimates.puncture`

 Removability: in suitable gauge locally, smooth extension across a puncture. 

### `eps`

 The local regularity threshold. 
