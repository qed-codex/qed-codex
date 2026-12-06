---
{
  "module": "OAI/Yamabe/Localization/GeometricBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/GeometricBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/GeometricBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smoothness and bounds of base geometry


### `RegularAt`

 Validity at a point. This needn't be an open condition at zeros of `σ`. 

### `BoundAt`

 Pointwise quantitative bounds. B chosen first; C may depend on precision.
Only a *lower* bound for scalar curvature is needed, only where `σ<1`. 
