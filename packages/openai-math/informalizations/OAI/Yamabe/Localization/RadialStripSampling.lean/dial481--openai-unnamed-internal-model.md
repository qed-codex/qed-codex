---
{
  "module": "OAI/Yamabe/Localization/RadialStripSampling.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/RadialStripSampling.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/RadialStripSampling.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sampling a pair of radial strips

A Fubini lemma for a small continuous density on the product of a positive
interval with a compact torus (here any compact additive group). Find a
basepoint with small density, small loop integrals and small strip integrals.


### `sample`

 Simultaneously sample the density, the loop integrals at that basepoint
and the full strip integrals for the same loops. 

 A rescaled cost envelope. 

### `strip_le`

 The strip distortion is permitted to grow rapidly. Where plausible excess
curvature isn't included in the sampled density, the corridor is thin. 
