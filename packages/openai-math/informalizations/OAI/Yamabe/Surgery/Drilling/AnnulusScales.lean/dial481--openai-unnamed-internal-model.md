---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AnnulusScales.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusScales.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AnnulusScales.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Scales for a radial corridor
We normalize the angular profiles by k=L/40. Radius r measures momentum
in units of k. Thus thickening continues out to radius ≍ k⁻¹.

We run our corridor out to exp(0.56R). On its anchor the metric Jacobian J
satisfies rJ ≍ exp(−0.88R); there is room on both sides, using the constants
−0.90 and −0.86. Angular lengths and momentum there are O(exp(−0.44R)).


### `reach`

 Radius of the outside end. 

### `shape`

 Normalized angular length profile in normalized momentum units. 

### `ProfileBound`

 Linear upper bound (used at |x| ≤ r) and lower bound (crucial
for the length of r ∂r). 

 ### Pointwise response in the reference corner
Write z for the choice of unit direction of momentum in the raw chart;
it is a square root of the *first* torus coordinate. Our response matrices
will be even in z. Thus they are unambiguously defined on the annulus
itself; smoothness and geometric properties can then use local square roots.

On the annulus with coordinates (r,x,y,z'), the periodic coframe has
normal block applied to (dr,dx); short block applied to (dx/2+dy,dz').


### `normal`

 Normal response. Before the final rotation z, the two components
are the negative of the first raw radial covector, and the second raw
radial covector. 

### `short`

 Short response; inputs are dx/2+dy, dz'. 

### `potential`

 The potential evaluated on the input. 

 ### Pointwise distortion in the taper
A separate estimate where radial coefficient β may be very large,
but distortion in the short plane stays controlled.

