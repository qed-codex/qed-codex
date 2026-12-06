---
{
  "module": "OAI/Yamabe/TorusCap/LowModeAnalysis/ResonantIndices.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModeAnalysis/ResonantIndices.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModeAnalysis/ResonantIndices.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Indexing the displacement calculation

A probe indexes a complex coordinate. Each has:
* its torus character, giving a resonance condition;
* an eigenvalue shift as the axial reference moves. Dividing this by 4π
  gives the character exponent, except on axial probes (zero shift).


### `Keep`

 Acceptance flag (irrelevant off resonance). 
