---
{
  "module": "OAI/Yamabe/Localization/CanonicalLabel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CanonicalLabel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CanonicalLabel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Calculation on the initial core

In physical coordinates the calibration has standard coframe
and α vanishes on the core; while the cap coframe differs by a known
rotation `R`. Hence in this cap framing:

* Along the core the canonical gauge connection has contributions only
  from the logarithmic derivative of `R`.
* The deck symmetry is given by the sheet element conjugated by split of `R`.


### `R`

 Change of coframe from physical standard to cap. 

### `gauge_R`

 In standard twisted almost-Kähler presentation the diagonal contribution is zero, so after
changing frame only the log-derivative of `R` survives. 

### `chart_calc`

 Core identities after pulling back to the physical chart. 

### `mark`

 Split marking. 

### `CoreConnectionFormula`

 Output for holonomy and winding. 


# Holonomy label and sheet symmetry

Exact lifted calculations on the core longitude loops.


### `D`

 Chosen lifted conjugated deck element. 
