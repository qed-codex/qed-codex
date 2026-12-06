---
{
  "module": "OAI/Yamabe/Monopole/AlmostKahlerDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Twisted almost-Kähler data consist of a scalar weight and an orbit of forms under sign and phase changes. The orbit includes the Kähler form, a complex volume form and two torsion forms. 


# Twisted almost-Kähler geometry: pointwise data

 The unoriented sign is on the Kähler form, not on
the four-manifold. `TwistedAlmostKahler E` encodes, on a tangent space E, the data needed
by the calibrated equations (the metric and orientation are separate).
The tripod is the set of simultaneous possible values of

* Kähler form ω
* complex volume form β
* torsions N₀ = dβ + iα ∧ β and N = N₀ + d log(q) ∧ β,

where α is real with dα = ω. This set will be a phase-and-sign orbit.
Together with positive scalar q these records form the geometry; they
pull back strictly and suffice to recover α given β, in valid geometries.


### `TwistedAlmostKahler`

 Raw calibrated geometry at a point. 

### `axis`

 Set of Kähler forms (the two signs). 

### `pull`

 Linear pullback. 

### `bar`

 Complex conjugation. 

### `orbit`

 Phase and sign orbit. 

### `gram`

 Induced metric of a coframe. 

### `co`

 One-forms θⱼ. 

### `zip`

 Combine two real forms. 

### `omega`

 Kähler form in an adapted coframe. 

### `beta`

 Complex volume in an adapted coframe. 

### `ofFrame`

 Construct from coframe and torsions. 

### `Represents`

 Replication of metric and tripod in a coframe. 

### `wedgeCoefficients`

 Four coefficients of the pairing N ∧ ·. 

### `Torsion`

 Three torsion sizes used in bounds. 

### `Torsion.bare`

 Norm of bare torsion N₀. 

### `Torsion.norm`

 Norm of weighted torsion N. 

### `Torsion.p`

 Size of P-coupled part of N. 

### `sizes`

 Formula for torsion sizes in a coframe. 

### `torsion`

 Torsion sizes of twisted almost-Kähler data (independent of representative coframe). 

### `Bound`

 Pointwise quantitative bounds. B is chosen first; C may depend also on
a precision parameter. 
