---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AnnulusEstimates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusEstimates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusEstimates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The radial corridor coframe, pointwise
For gluing we characterize its value, a CLM, by an explicit formula.
Rather than package that formula as a CLM separately, we show certain
geometrically-defined CLMs satisfy the formula and agree on overlaps.

This file provides linear algebra and all pointwise analytic estimates,
without manifold dependencies.


### `AlmostKahlerBlock`

 Pointwise form from a chosen unit direction of raw momentum. 

### `CornerChartBlock`

 Pointwise form in taper, in terms of radial parameters. 

### `CornerChartBlock.ak`

 Overlap of the two formulas on the flat part of the taper. 

 ### Arithmetic of the lift
Suppose A is the second coordinate of a local lift through the cap
double. On our annulus, A=u+y where 2u=x. Then z=e(u)=e(A)e(−y).
For tangent vector (dr,vx,vy,vz), the lifted momentum p of the raw
chart and its variation are
 p = k e(A) ζ = k r z,
 dp = k e(A) (dζ + 2π i ζ dA) = k z (dr + iπr vx).

