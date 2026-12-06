---
{
  "module": "OAI/Yamabe/Localization/CoulombCorrection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoulombCorrection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CoulombCorrection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Coulomb and guard correction

After cylindrical limit aligned to model, the seam trace can be brought into
the Coulomb slice by small BoundaryGauges corrections. TemporalGauge size smallness then
holds for *any* cylindrical extensions of the composite boundary gauge.


### `HasGaugedTrace`

 Can gauge into guard and slice. Only trace of gauge is specified. 
