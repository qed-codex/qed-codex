---
{
  "module": "OAI/Yamabe/Manifolds/Gram/Smooth.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Gram/Smooth.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Gram/Smooth.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Pointwise smoothness of Gram operations. 

### `IsGram.smooth_transport`

 Metric transport admits a local analytic extension. Use this rather than
a mere `ContDiffWithinAt` when composing to prove Manifolds-smoothness. 
