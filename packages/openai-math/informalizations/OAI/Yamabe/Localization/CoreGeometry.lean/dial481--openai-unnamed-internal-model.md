---
{
  "module": "OAI/Yamabe/Localization/CoreGeometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreGeometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreGeometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Old cap core geometry hypothesis

Combines calibrated-anchor corridor with Euclidean core pocket at the scale
of the tangential lattice.


### `TorusAnnulus.Connects`

 The corridor terminates at a concentric torus inside the old cap.
The cap frame is obtained from the corridor's periodic frame via
rotation winding once in the y direction. 

### `CoreHolonomy`

 Geometric hypotheses specific to core holonomy control.
Applied pointwise along the path, with the core model fixed before R. 
