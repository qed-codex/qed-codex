---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/FormsCalibration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/FormsCalibration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/FormsCalibration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Raw signed calibration tensor over momentum-angle coordinates.

Frame `e`,`f` chosen by lower-triangular Cholesky (matching shear collars).
We express torsion via special unnormalized coframe
ζ = U dp + i dθ = Lᵀ[e;f], so q · β = exp(v) ζ₀ ⋏ ζ₁.
Then `defectVec` absorbs the connection into the scalar,
and non-closedness of ζ is measured just by `curlVec`.

