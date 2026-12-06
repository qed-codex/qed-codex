---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/RestorationCalculus.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationCalculus.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationCalculus.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Profiles varying transversely

Radial coefficient U(d, p) for dp²; v-companion V with ∂pV=pU.
The shape coordinate d will later depend slowly on a transverse cusp momentum.
We need estimates uniform through pinching, including control of the d-derivatives
of log U and V.


### `Profile₂`

 First variable is the shape coordinate, second the momentum. 

### `ProfileBounds`

 Metric/weight constant `C`, unscaled transverse derivative bound `speed`. 

### `profileBounds_on_compact`

 On a compact patch all estimates are trivial. 


## Restoration program

Shape coordinate d is negative log pin size; at the fat end b of shape space
blend linearly to the geodesic profile. Positive metric coefficient along the
blend is a convexity feature. Shape itself runs slowly back and forth across
the X cylinder, so during motion the effective error in torsion is tiny.


### `logCutoff`

 The fat end; pin size there is 1/256. 

### `Fixed`

 Regularity assumptions on the fixed pair. 

### `UniformProfileBounds`

 Uniform profile bounds on pinching input. Here first profile argument is
the pin size s and not shape coordinate. 

### `mix`

 Blend two radial profiles; same formula for U and V. 

 ### Depth program 

### `shape`

 Shape in the X cylinder x>0. 


## Diagonal toric data with varying profile

Attach an exact cusp in the first coordinate. The two torsions reduce
to the transverse derivatives alone, by ∂pV=pU in the second coordinate.
We estimate using `ProfileBounds`.


### `mixed`

 Cusp × profile with varying shape. 

### `p_le`

 The curl error comes from changing the radial metric coefficient. 

### `q_le`

 The Legendre defect comes from changing the v-companion potential. 

### `grad_le`

 Log weight gradient in normalized metric. 
