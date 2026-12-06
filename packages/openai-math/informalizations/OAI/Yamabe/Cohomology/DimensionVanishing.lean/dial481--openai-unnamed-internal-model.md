---
{
  "module": "OAI/Yamabe/Cohomology/DimensionVanishing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/DimensionVanishing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/DimensionVanishing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# High-degree vanishing for compact supports on manifolds

For compactly supported Alexander–Spanier cochains on any normal Hausdorff
space locally modelled on a real normed space of dimension `d`, we have
exactness in degrees above `d`. Moreover the primitive can be chosen supported
in any neighbourhood of the original support.

This follows from the local computation on convex open sets and Mayer-Vietoris
(with shift up of the intersection term; see `SupportCosheaf.high_mvStable`).
No orientability assumption is needed.


### `LocalDimension.vanishesAbove`

 High-degree compact-support vanishing inside open subsets. 

### `LocalDimension.vanish`

 Global high-degree compact-support vanishing. 
