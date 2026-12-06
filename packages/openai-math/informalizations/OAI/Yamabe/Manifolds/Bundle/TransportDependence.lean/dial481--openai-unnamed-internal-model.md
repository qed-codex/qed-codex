---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/TransportDependence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransportDependence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransportDependence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth dependence of parallel transport

We want C^n dependence of transport in C^n families of connections
and C^(n+1) families of paths. This is a statement about a bundle map
between the endpoint bundles. By a connectivity argument it suffices
to show it for all short segments. In a local gauge we write transport
in terms of `Velocity.Solver.endpoint`, smooth in the Banach space of
continuous paths. The argument works even for extendible smoothness
on arbitrary parameter spaces.


### `SmoothConnectionOn.smoothBundleMapOn_parallelTransport`

 Smooth dependence on paths. 
