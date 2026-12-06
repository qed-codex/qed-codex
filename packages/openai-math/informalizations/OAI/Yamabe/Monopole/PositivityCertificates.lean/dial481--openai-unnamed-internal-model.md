---
{
  "module": "OAI/Yamabe/Monopole/PositivityCertificates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PositivityCertificates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PositivityCertificates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The interval calculations imply the corresponding real and complex quadratic form inequalities. 

 Soundness of the PSD checker. 

### `Covers`

 Agreement up to rounding error. 

### `Eval`

 Interval polynomial is compatible with this value, when tags are evaluated as `v`. 

 Intervals enclose the coefficients of the gauge actions at the centers. 


# Certified quadratic inequalities

Interpret the tag indices as the coordinates of `ξ` (real and imaginary).
Transfer the PSD checks to explicit quadratic inequalities.



# The stabilizer tilt

In `base_lower`, `tilt` is a quadratic adjustment positive on the moving
quaternionic line S' in the manuscript and negative on the other moving
weight lines. It is dominated by the length of the stabilizer moment. We sum
the triangle inequalities by testing against the direction of the S'
moment.


### `baseEstimate`

 Main Hessian inequality at any of the three centers. Hypothesis denotes
real normal slice. 

### `sharpEstimate`

 Coercive bound on normal slice to the complex gauge orbit. 
