---
{
  "module": "OAI/Yamabe/CountTransfer/Hypotheses.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Hypotheses.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Hypotheses.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The localization and isolation hypotheses for transferring the count. 

### `CountTransfer.Hypotheses`

 Inputs to the cap count-transfer theorem, besides sphericality.
Opening supplies calibration and island continuation on the old
filling; EndpointConditions ensures isolation properties on the new one; HolonomyBound
controls cap marking of solutions; ExteriorConditions controls exterior boundary
problems; RestrictionEstimates gets closed solutions into the guard.
ρ is a small guard radius, ε a tolerance. 

### `CountTransfer.AdmitsTransfer`

 Availability of calibrated two-filling stages for the count transfer
on a fixed new filling. Spaces and equations can vary with the
small parameters; cap models are fixed. This proposition connects the
geometric construction to the
cap theorem. 
