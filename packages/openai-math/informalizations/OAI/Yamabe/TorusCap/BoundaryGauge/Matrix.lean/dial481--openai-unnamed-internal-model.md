---
{
  "module": "OAI/Yamabe/TorusCap/BoundaryGauge/Matrix.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/BoundaryGauge/Matrix.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/BoundaryGauge/Matrix.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Slice uniqueness calculation

Let D be the covariant derivative induced by a constant matrix connection c.
Assume a gap estimate controlling D by ∆ (proven separately via Fourier).
For D-coclosed small matrix 1-forms a,b, gauge transformation Q relating the
two implies DQ=0. Indeed DQ=Qa−bQ implies ∆Q=(DQ)a−b(DQ).

Generalize to DQ=Qa−bQ−w: div w=0 iff DQ=0. This also handles infinitesimal
gauge transformations in the slice transversality argument.


### `Gap`

 Qualitative consequence of the spectral gap. 
