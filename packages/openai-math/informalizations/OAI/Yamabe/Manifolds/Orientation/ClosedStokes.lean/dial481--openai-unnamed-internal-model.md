---
{
  "module": "OAI/Yamabe/Manifolds/Orientation/ClosedStokes.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Orientation/ClosedStokes.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Orientation/ClosedStokes.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The interior local case of Stokes

For a compactly supported form on a vector space, the integral of
the exterior derivative vanishes. We use ordinary integration by
parts to set the integral of the full gradient to zero, then alternate.


 # Stokes' theorem without boundary 

### `cutoff_split`

 A variant of cutoff adapted to splitting an integral. 

### `local_zero`

 The local no-boundary case. Choose positive coordinates mapping
onto an open subset of the model space. 
