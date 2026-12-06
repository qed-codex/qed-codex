---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/MeridianTwist.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/MeridianTwist.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/MeridianTwist.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Arc torus surgery scalar functions. The unit twist `gain` runs from 0 to 1,
with `p d gain` admitting the compact primitive `phase`. The punctured-meridian
angle `wind` collapses that twist onto a cone near the origin. 

### `wind`

 Real lift of the twist angle. Cut locus `p=0,u≤0`. 

### `shift`

 Translate the longitude by a function of normal coordinates. 

### `twist`

 Meridian twist, smooth off the axis. 

### `jump`

 Discontinuously turn on the unit twist across the cut u = v. 

### `match_jump`

 Extend the discontinuous jump identification across the complement. 
