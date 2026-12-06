---
{
  "module": "OAI/Yamabe/Monopole/CalibrationData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The calibration data specify self-dual curvature, a correction to the complex symplectic potential and an auxiliary one-form. The bounds depend on a weight and an error tolerance. 

### `Coefficients`

 Raw function data of a calibration. Use parameters:
* `t : ℝ` for prescribed error tolerance exp(−t);
* `h : ℝ`, `low ≤ h`, the weight;
* `L : ℝ` a bound for h.


### `Coefficients.prescription`

 Curvature prescription at t, h. 

### `Coefficients.potentialCorrection`

 Function used to adjust the complex symplectic potential. 

### `Coefficients.auxiliaryForm`

 One-form used in an auxiliary identity. 

### `Coefficients.lowerThreshold`

 Lower bound for h. 

### `Coefficients.estimateConstant`

 Estimate constant depending on L. 

### `omegaR`

 `Spinor.omega` as a real bilinear form. 

### `Coefficients.adjustedPotential`

 Twice a potential for the complex symplectic form on Spinor, adjusted
to vanish along the calibrated orbits. 
