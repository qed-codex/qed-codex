---
{
  "module": "OAI/Yamabe/Monopole/CalibrationPotential.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationPotential.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationPotential.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The curvature prescription and square completion

Algebra independent of Matter, in the space of self-dual triples.



## Scalar regularization for the length penalty

Near the singular pair we need to add to the potential a positive
multiple of the **length** of the H moment. This is implemented through
the curvature on H; we multiply the moment by a stiffness growing like
the inverse length, with an ε-regularization at 0. This file records
properties of the multiplier for use in the prescription.


### `tolerance`

 Smoothly bounded substitute for exp(−t). 

### `stiffness`

 Multiplier for the H moment. The last argument is its squared norm. 

 ## Potential 

### `core`

 Potential before high-penalty terms. Arguments:
* spinor norm;
* moment;
* grading extension value.


### `penalty`

 Penalize all but the first coordinate of the B moment; χ adds
a length cost on H to help at the singular orbits. 

### `reserve`

 Terms reserved for the sharp torsion calculation. 

### `prescribe`

 Prescription for the full self-dual curvature. 

### `norm_prescribe`

 Growth, including uniformity down to arbitrarily small ε. 

### `inner_prescribe`

 Pairing estimate for coercivity. 

 ## Potential estimate 

### `residual`

 Estimate paying for an arbitrary curvature on H by charging its
deviation from the prescription. 

### `coeff`

 Scalar inequality collecting the y terms. 

### `potential`

 Potential estimate with residual. The length penalty is paid for up
to a loss εχ; the hypothesis on p leaves room for the sharp reserve. 

 ## Supplementary formulas 

### `penalty_eq_zero`

 If penalized terms vanish then the moment is real and supported
on B, and the core takes its uncorrected form. 

### `core_far`

 At large radius x (where grading is off),
moment coercivity suffices with unit penalty. 

### `secondary_formula`

 Secondary formula where the length cutoff vanishes. Linear term to
be identified using the normal grading and the auxiliary one-form. 
