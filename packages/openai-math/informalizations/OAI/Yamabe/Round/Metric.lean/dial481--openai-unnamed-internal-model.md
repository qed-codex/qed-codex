---
{
  "module": "OAI/Yamabe/Round/Metric.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Round/Metric.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Round/Metric.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Euclidean metric induced on the unit four-sphere

In Mathlib's standard chart at `p`, the pole of stereographic projection is
`-p`. The equatorial plane is identified isometrically with coordinate space.
The factors of four come from the normalization of Mathlib's projection.


### `axis`

 Standard coordinate directions. 

### `invChart`

 Ambient coordinates of a point specified in the standard chart at `p`. 

### `roundMetric`

 The coordinate metric is the pullback of the Euclidean inner product
by the actual inverse chart of the unit sphere followed by its inclusion. 

### `radial`

 Reciprocal of the stereographic denominator. 

### `invChart_conformal`

 The inverse chart is conformal, with squared length factor
`16 / (‖x‖² + 4)²`. This holds for all directions. 
