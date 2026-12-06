---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/FormsBasic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/FormsBasic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/FormsBasic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


We encode toric geometry with a positive definite matrix U in p-coordinates and
a real scalar v. The metric and calibration weight are

    dpᵀ U dp + dθᵀ U⁻¹ dθ
    weight = exp v * √det U

Angles have the same convention as momenta (e.g., torus periods 1). This module
defines coordinates and scalar quantities P, Q, R measuring first derivatives.


### `MetricCoefficients`

 Toric geometry at a point. First projection: entries of U; second projection: v.
We use function type rather than Matrix for first projection, avoiding norm-instance ambiguity. 

### `pull`

 Pointwise pullback; A is Jacobian p_new → p_old. 

### `momentumNormSq`

 Momentum tangent squared norm. 

### `angularNorm`

 Angular tangent (or momentum cotangent) norm. 

### `normalizedCurl`

 (1,2) torsion is controlled by P; (2,1) torsion by P and Q. 

### `logWeightGradientNorm`

 Gradient length of log weight. Name gR to avoid parameter R. 
