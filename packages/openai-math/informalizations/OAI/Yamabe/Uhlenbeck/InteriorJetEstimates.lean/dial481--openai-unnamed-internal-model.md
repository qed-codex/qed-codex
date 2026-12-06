---
{
  "module": "OAI/Yamabe/Uhlenbeck/InteriorJetEstimates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/InteriorJetEstimates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/InteriorJetEstimates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `InteriorJetEstimate`

 Claim of the jet bound with threshold `ε`, for smooth solutions of smoothly
varying augmented equations on a ball or punctured ball. 


## Background of the ball estimate

We package a family of augmented equations and solutions, without bounds.


### `restr`

 Restrict a combined representation to the gauge group. 

### `lowRep`

 Gauge representation on the low-weight block of unknowns. 

### `s`

 The associated setting for the abstract covariant closure. 

### `to_base`

 Smoothness on the cloud gives base coefficients in the bootstrap algebra. 


## Algebraicity of the equation terms

The Dirac, self-dual curvature and Laplace outputs have weight zero
in the block bootstrap algebra. This uses the equations.


### `rx_poly`

 Evaluating any prescription (in the sense of `Monopole.Prescription`) on q gives a
weight-zero term. More generally we allow a fixed equivariant linear map
before applying the prescription, such as projection onto v. 

### `poly_pair`

 Both residuals together with the auxiliary Laplacian have weight zero. 


## Regularity of the setting

The solder frame and spin connection coefficient are smooth on the cloud.



## Splitting the combined covariant derivative

On the ball, the spin connection adds a weight-zero correction to each
gauge covariant derivative in the solder frame. This works for any
representation of the combined group.


### `nabla`

 Combined covariant derivative along a family of vector fields. 

### `corr`

 Zeroth-order spin correction to a gauge covariant derivative. 

### `second_corr`

 The spin correction saves one power also in double derivatives. 


## Div-grad of the spinor

Use the Clifford relations to pass from the Dirac equation to the
weight-one div-grad condition.



## Weight of the gauge self-dual curvature

Project the curvature equation into frame components, relating
`AdjointGaugeGroup`-curvature with `GaugeGroup`-curvature.



## Levi-Civita correction for tracing

The Levi-Civita acceleration of each solder frame vector is another
smooth base vector field, hence has weight zero.



## Div-grad of the auxiliary field

Correct the combined Laplacian by the Levi-Civita frame acceleration
term, then remove spin corrections.



## Interior jet estimate, conclusion

The hypotheses for the covariant closure are now established, yielding
a closed block Dirac system with the initialization needed for bootstrapping.


 ## Main theorem 

### `threshold`

 Threshold for both curvature smallness and frame closeness. 

### `close_jet`

 Translate the augmented equations into a Dirac system and
deduce bounds on all covariant jets. See `InteriorJetEstimate`. 
