---
{
  "module": "OAI/Yamabe/Gauge/OrbitRegularization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/OrbitRegularization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/OrbitRegularization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Orbit regularization

Given a linear gauge-fixing row Fredholm along an orbit and a dense space of
"smooth" values, we can arrange for the row to be smooth. Also in families,
and linearly for kernel smoothness.


### `orbit_hit_with`

 Find arbitrarily small gauges rendering a row smooth.
Accepts an optional boundary condition. 

### `orbit_hit_dirichlet`

 In the Dirichlet case: bijective after pairing a model vertical derivative
with the trace, actual derivative differs by compact. 

### `orbit_exact`

 Linear variant. To show kernel is pure gauge it suffices to check kernel elements
with smooth row. 

### `orbit_columns`

 Find converging gauges so that the rows vary in a finite-dimensional smooth
direction. 
