---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/StripConnection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/StripConnection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/StripConnection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The derivative of a connection in PT gauge

Over a strip of paths parametrized by T, PT from time a to time t
identifies the endpoint pullback bundles. In this temporal gauge,
the time derivative of the slice connection is F_{t,space}.


### `sliceParallelTransport`

 At slice t, the pulled connection transported back to slice a. 

### `forcedTransport`

 Integrand in the PT variation formula. 

### `SmoothConnectionOn.sliceParallelTransport_deriv`

 In PT gauge, the connection on each slice differentiates in time
to the temporal-spatial curvature. 
