---
{
  "module": "OAI/Yamabe/Localization/CoreChartDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreChartDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoreChartDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Physical core chart

In `DiskBundle` coordinates (old cap). The tangential plane's first lattice period
includes the half-turn shift. Tangential frame `M` sends lattice coordinates
to physical coordinates. Coordinate orientation on E4 is arranged to be
positive both for disk bundle (negative disk×torus) and almost Kähler conventions.


### `channels`

 E4 coordinates in the order (normal.first, tangential.first, normal.second,
tangential.second). 

### `tube`

 Chart domain, for physical radius c. 

### `clip`

 Disk restriction. (Junk outside disk.) 

### `coreRaw`

 Raw chart: Euclidean-normal, lattice-tangent coordinates. 

### `coreMap`

 Physical chart (extends raw chart by tangential frame). 
