---
{
  "module": "OAI/Yamabe/Monopole/CalibrationConditions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationConditions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationConditions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Calibration specification

This is the finite-dimensional algebraic input to the defect identity.


### `ErrorBounds`

 The four admissible errors for the calibration inequality: sharply
small in the small-torsion region, controlled by fourth power distance
in the ramp, zero near the regular orbit in the ramp, and cruder for
arbitrary torsion. K is the estimate constant. 

### `source`

 Algebraic expression for the divergence in the defect identity
(after adding `2*h*‖Dirac‖²`). 

### `CalibrationConditions`

 Calibration conditions. Uniform estimates for k.lowerThreshold ≤ h ≤ L,
constant k.estimateConstant L. 

### `coefficients`

 A fixed choice of calibration data. See `coefficients_good`. 
