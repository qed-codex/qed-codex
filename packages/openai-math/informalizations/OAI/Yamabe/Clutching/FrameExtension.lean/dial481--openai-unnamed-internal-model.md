---
{
  "module": "OAI/Yamabe/Clutching/FrameExtension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/FrameExtension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/FrameExtension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Extending a frame from half a tube

Given a frame on the positive half tube and some reference frame on the full
tube, we extend the given frame to the full tube. Reduce to Lie-group-valued
maps by the reference frame. Divide by values at time zero. Then near time
zero we can take log of the given map. Use half-line extension for vector-valued
functions followed by exp. The result extends the given map near time zero,
so glue with the given map on the positive half tube.


### `extend_by_homotopy`

 Combine with homotopy invariance to produce the reference frame. 
