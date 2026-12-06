---
{
  "module": "OAI/Yamabe/Localization/PhysicalCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PhysicalCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PhysicalCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The rescaled Euclidean core model determines the local geometry used to estimate holonomy. 

### `CoreModel`

 Data fixed before the large parameter R. 

### `CoreModel.radiusFactor`

 Physical radius covered. 

### `CoreModel.regularityConstant`

 Tangential conditioning constant. 

### `CoreModel.model`

 Geometry in physical coordinates, parameterized by activation stage. 

### `RescaledCore`

 Physical pocket: the tangential conditioning is uniform up to a scale
factor h. `hot` signals that path coefficients use fixed cutoff tolerance.
The metric is Euclidean, and on this region we are in the ordinary regime
unless hot with very short scale. 
