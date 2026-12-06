---
{
  "module": "OAI/Yamabe/Localization/HybridGeometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/HybridGeometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/HybridGeometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A metric, pointwise almost-Kähler data and a scalar cutoff interpolate between ordinary and calibrated regions. Separate cutoff functions enter the equation and the energy estimates. 


# Hybrid geometry for localization

Raw geometry. `σ` switches between ordinary (`0`) and calibrated (`1`) equations.
Energy cutoff `chi` switches separately.


### `HybridGeometry`

 Input geometry. twisted almost-Kähler data are used only where `σ` is positive. 

### `smoothStep`

 Master cutoff. 

### `cutoffBound`

 A constant controlling derivatives of cutoffs. 

### `equationCutoff`

 Equation cutoff: switches between .2 and .4. 

### `energyCutoff`

 Energy cutoff: switches between .6 and .8. 

### `MatchesUnderLinearMap`

 One geometry is a pullback of another at the indicated point;
unused data may differ. 
