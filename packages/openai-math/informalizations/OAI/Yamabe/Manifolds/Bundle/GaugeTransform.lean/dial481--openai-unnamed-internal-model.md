---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/GaugeTransform.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/GaugeTransform.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/GaugeTransform.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gauge action and connection pullback

 Some key points:

* `potentialWithin` computes the potential even for an arbitrary (not necessarily smooth)
  connection. Key transformation law `potentialWithin_change`: changing from one smooth
  frame to another transforms potentials by the usual gauge action on a trivial
  bundle; this will give a frame-independent regularity criterion.
* Gauge action is affine (see `gaugeWithin_sub_gaugeWithin`, `gaugeWithin_add`), and respects
  compositions of smooth bundle isomorphisms (`gaugeWithin_gaugeWithin`).
  It commutes with change of structure group (`gaugeWithin_push`) and base change
  (`gaugeWithin_pullWithin`).
* Locally we can always kill the potential at a point: `normal_frame`.


### `gaugeWithin_congr_right`

 Gauge only needs the value of A at a point. 

### `gaugeWithin_inj`

 Equality of connections at a point can be tested after gauge. 

### `one_gaugeWithin`

 Gauge action from trivial bundle. 

### `potentialWithin_change`

 Change of potential. 

### `potentialWithin_gaugeWithin_change`

 Coordinate expression for a gauge transform using arbitrary frames. 

### `normal_frame`

 Normal gauge. 
