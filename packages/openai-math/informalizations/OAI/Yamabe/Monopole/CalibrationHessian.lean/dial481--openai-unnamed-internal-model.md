---
{
  "module": "OAI/Yamabe/Monopole/CalibrationHessian.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationHessian.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationHessian.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Calibration: Hessian estimates

At each equality model, the grading potential has positive transverse
quadratic part after moment penalties. Singular models require the
moment *length* on the stabilizer, giving a hyperkähler quadratic
constraint (`orbit_hessian`).

At the regular model, a sharper estimate controls the quadratic primitive.
The complex orbit tangent is Lagrangian, and the complex linearization
is bounded below on its orthogonal (`regA_bound`). `regA` is twice normal
projection. In `regA_symm` we identify a symmetric bilinear form prescribing
the second jet of Φ of the manuscript.

Implementation uses explicit, small rational certificates for positivity
of quadratic forms.

