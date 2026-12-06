---
{
  "module": "OAI/Yamabe/Gauge/Smoothing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Smoothing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Smoothing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Smoothing for Sobolev monopoles modulo gauge on a compact four-manifold.
Manifolds, bundles, equations are smooth. No topological or index requirements.
Proof: apply submersion theorem (adding smooth columns) to gauge row along the orbit.
Then bootstrap by augmented ellipticity.


### `smooth_of_relift`

 A weak solution (high Sobolev) becomes smooth after arbitrarily small gauge.
More generally the rhs may be nonzero and smoother in every gauge,
e.g. solutions of a lower-order perturbed equation. 

### `ker_le_of_smoothExact`

 Exactness over smooth sections implies exactness in the middle of the Sobolev
tangent complex. 

### `converge_smooth`

 Upgrade convergence to every Sobolev order via small gauges. 
