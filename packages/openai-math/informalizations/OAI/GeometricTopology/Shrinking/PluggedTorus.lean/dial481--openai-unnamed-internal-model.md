---
{
  "module": "OAI/GeometricTopology/Shrinking/PluggedTorus.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/PluggedTorus.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/PluggedTorus.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A shrinkable plugged torus

In a TOP neighborhood of the cap disk for a *model* gap, the plugged hole will
have the following profile: full annular band (positive inner radius) in one
factor, normal profile which is star-convex and allowed to *turn* with angle
(rotation from the framing is absolutely OK), and a central core disk running
from radius zero to the innermost circle of the band. Don't expect the template
to already be starlike in such a chart! We'll squeeze in two layers.


### `Profile`

 Variations on the plugged torus. Require cylindrical downward closure in the annular
profile, not constancy around the core circle. 

### `collapsible`

 Plugged solid torus with the given annular profile: squeezable in a ball. 
