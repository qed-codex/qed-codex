---
{
  "module": "OAI/Yamabe/Localization/GeometricInequalities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/GeometricInequalities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/GeometricInequalities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The geometric assumptions control the mass of the calibrated region and the errors introduced
by the cutoffs.


### `Energy.volumeTarget`

 Volume in the exact geometry. 

### `ControlledAt`

 Alternatives allowed at a point with small marker. 

### `CutoffControl`

 Marker hypotheses concerning splicing; no smallness or propagation conditions. 

### `CutoffEstimates`


Quantitative intrinsic hypotheses for the energy estimates.

* ν: maximum torsion allowed outside ramp and dark
* C: geometry bound
* ε: tiny positive guard (typically site-dependent, e.g. varies as exp(−DR) with D)
* e: tiny nonnegative slack


### `GeometricEstimates`

 Dirty calibrated geometry. 

### `VanishingTransitionMarker`

 Dirty calibrated geometry for releasing the guard. 

### `FullyCalibrated`

 FullyCalibrated calibrated geometry for the initial evaluation. 
