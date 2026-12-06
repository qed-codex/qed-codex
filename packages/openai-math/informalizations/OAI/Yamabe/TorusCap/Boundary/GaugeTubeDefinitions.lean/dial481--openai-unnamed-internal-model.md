---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/GaugeTubeDefinitions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/GaugeTubeDefinitions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/GaugeTubeDefinitions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bundle isomorphisms in tube coordinates

Raw frame formulas and smoothness equivalence. A map between bundles on
the whole manifold restricts to a map on the cylinder in the provided tube
frames. Smoothness of this restriction as an ordinary function is equivalent
(at points of the tube) to smoothness as a bundle map.


### `cutH`

 Bundle map `B → C` on ambient space, expressed on cylinder in tube frames. 

### `uncutH`

 Bundle map on cylinder, transported back to ambient space (meaningful in tube). 

### `lift_smoothWithinAt`

 Transport of ordinary pointwise smoothness across the tube chart. 
