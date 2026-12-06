---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/FrameAdjustment.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/FrameAdjustment.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/FrameAdjustment.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Adjusting frames to lift a prescribed bundle

Given a homomorphism with a section and an isomorphism from the projected
bundle to a target bundle, adjust the frames so that the projection equals
the target. The section need only be smooth at the identity.


### `refit`

 Refit `B` to project strictly to `P`, along a chosen `u`. 
