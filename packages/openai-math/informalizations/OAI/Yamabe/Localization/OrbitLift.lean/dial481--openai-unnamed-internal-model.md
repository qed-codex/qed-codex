---
{
  "module": "OAI/Yamabe/Localization/OrbitLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/OrbitLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/OrbitLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smoothly lifting a free compact-group action

For v, w near the same x in the free locus and on the same orbit
(not necessarily the orbit of x), there is a unique group element
relating them. It varies smoothly.

Only compactness, infinitesimal and actual freeness, linearity
and a local exponential are needed here, not even group structure.


### `lift_action`

 For faithful orbit through x (both infinitesimally and actually),
solve `act g v = w` smoothly in v, w near x — where solvable. 
