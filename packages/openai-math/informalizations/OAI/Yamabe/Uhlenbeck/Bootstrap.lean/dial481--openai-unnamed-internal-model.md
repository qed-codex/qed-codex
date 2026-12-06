---
{
  "module": "OAI/Yamabe/Uhlenbeck/Bootstrap.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Bootstrap.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Bootstrap.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Full local regularity

Use `BootstrapData.BootstrapHypotheses` and invoke `BootstrapHypotheses.boundedCurv` or `PolynomialOrder.boundedJet` for
`poly_q`, `poly_w` or any other weighted field.



## Exponent bookkeeping for bootstrapping

IntegrabilityOrder k controls jets of length ≤ k. (Length k has weight k + 1.)

* Lower weights have L∞, except (if k > 0) weight k which has L⁸.
* Peak weight k + 1 starts with L²; Hardy upgrades first to L⁴ (giving also
  the next generation in L²), then to L⁸.
* Morrey can now upgrade weight k to L∞, completing the stage.

Throughout the first two states this control is compositional for products
of total weight ≤ k + 1; in the one corner case 1+1=2 use 1/8+1/8=1/4.


### `expo`

 Exponent controlled at weight n at stage k (n ≤ k + 1) with peak value p. 

### `IntegrabilityOrder`

 IntegrabilityOrder k with peak exponent p, where J states control of a jet at
a given exponent. 


## Hypotheses for the bootstrap theorem


### `frameThresh`

 Permitted uniform deviation of the frame from the Euclidean one. 

### `dirac`

 Dirac operator using given frame and Clifford symbol. 

### `BootstrapHypotheses`

 Hypotheses for full regularity. 


## Dirac differentiation preserves weight on pure jets

Apply the commutator gain while passing D = ∑ cⱼ ∇_{eⱼ} across the
outermost derivative: D∇_X u = ∇_X Du − ∑ cⱼ [∇_X,∇_{eⱼ}]u.
The cⱼ commute with the connection, crucial here. Iterating this
starting at w gives all coordinate jets of w.


### `BootstrapHypotheses.dirac_step`

 If a field and its Dirac both have weight ≤ n, one covariant
derivative produces the same property at weight n + 1. 


## Analytic estimate for the variable frame Dirac operator

The pointwise gradient error in comparing D with the constant frame
operator is within the Hardy threshold; the rest is an application
of the Hardy and Morrey estimates.



## Interior integrability of weighted fields


### `JetBound`

 Uniform Lᵖ bounds on the indicated jet of w. 

### `PolynomialOrder.interiorLpBound`

 Through peak exponent 4, the interior bounds on jets
propagate to all fields in the same filtration. 

 ## Bootstrapping 

### `BootstrapHypotheses.bootstrap`

 L∞ bootstrap on the distinguished jets. 

### `PolynomialOrder.bounded`

 Pointwise bounds extend even to non-orthogonal representations. 

### `PolynomialOrder.boundedJet`

 Each weighted field has covariant jets of all orders interior bounded,
uniformly in the family (for each word separately). 
