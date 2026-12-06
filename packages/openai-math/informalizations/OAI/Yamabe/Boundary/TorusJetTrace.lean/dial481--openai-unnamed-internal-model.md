---
{
  "module": "OAI/Yamabe/Boundary/TorusJetTrace.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetTrace.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetTrace.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Fourier trace estimate

The squared ratio between target-trace and bulk weights sums to ≤16 on each
normal line. We apply Cauchy–Schwarz there to evaluate the normal series.
Differentiate it `m-1` times termwise on each line.


 ## Ratio sum by telescoping 

 ## Column estimate: trace of order zero 

 ## Normal series differentiation 

### `wave`

 n-th term of the normal series. 

 ## Higher traces 

 ## Slice formula 

### `piece_sum`

 Slice expansion: the terms at paired frequencies `p, -p` resumming to the same
as the corresponding full Hartley series terms. 

 ## Smooth case: pointwise derivative 

### `iteratedDerivWithin_hartleyCoefficient`

 For comparing with a germ represented on a half-collar, take
`s` to be the corresponding closed half-line. 

 ### Smooth fields 
