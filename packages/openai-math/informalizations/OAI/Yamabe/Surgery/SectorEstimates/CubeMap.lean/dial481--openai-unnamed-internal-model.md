---
{
  "module": "OAI/Yamabe/Surgery/SectorEstimates/CubeMap.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/CubeMap.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/CubeMap.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A cube Sobolev inequality

We need a 4-dimensional Gagliardo-Nirenberg-Sobolev inequality without
requiring boundary values around the box. Use Mathlib's grid-lines lemma
as in the zero-boundary case there, but include an undifferentiated term.


 ## Interval estimate 

 ## Grid lines on the cube 


# Moving the cube inequality through a chart

The image of a cube (including the boundary) has controlled Sobolev
constant if we know speed bounds and a volume scaling. We do not
require injectivity on the boundary.

