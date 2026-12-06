---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/SurfaceRegularity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceRegularity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceRegularity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Pointwise recipe calculations. Work also at bad/degenerate points to
make symmetry and overlap unconditional.



Local coframe calculation. With frame
`e = √U dp + i (√U)⁻¹ dt` and connection `α = p dt`, compute
`de + dlog q ∧ e + i α ∧ e = 0`.
The ODE is used in `angular_deriv`/`logq_deriv`.

