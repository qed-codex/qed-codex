---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpin.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpin.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/DehnTwistSpin.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 ## Names for parts of the coframe formula 

 ## Algebraic identities 

 Area identities 

 Torsion identity 

### `curl`

 Exterior derivative of the imaginary component H β. 

 ## Scalar first jets 

 ## Matching endpoints 


## Exterior derivatives for spin

Writing β = dt + b dg, e = dp/H + i H β, take connection
α = p β + G db (= p dt + d(bG)). Since dG = p dg and
dβ = db ∧ dg, we get

* dα = dp ∧ dt, matching the area;
* de + i α∧e = i db ∧ (H g' dp + G e).

This proves regularity.


### `FormJet`

 Value of dr at z. 


## Estimates

The frame differs by a shear of size b H² g', bounded on compact p
sets independently of the cutoff function b. Likewise the coefficient
one-form wedged with db in the torsion formula has a uniform bound.


 ## Results 

### `spin_area`

 Area equals that of the untwisted line. 

### `spin_zero`

 Unrotated endpoint. 

### `spin_one`

 Fully rotated endpoint. 

### `spin_regular`

 Differential identities (connection p dt + d(bG)). 

### `spin_bound`

 Uniform metric comparison and torsion bound by cutoff derivative. 
