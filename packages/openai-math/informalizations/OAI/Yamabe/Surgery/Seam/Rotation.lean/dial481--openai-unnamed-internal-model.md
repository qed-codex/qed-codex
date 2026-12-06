---
{
  "module": "OAI/Yamabe/Surgery/Seam/Rotation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Seam/Rotation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Seam/Rotation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Rotation and shear

For the construction of seam identifications, we need affine circle shears
on the source pants and rotations of the target pants. We also fix a certain
signed symmetry identifying source and target transverse pants. See
`OAI.Yamabe.Surgery.Seam.RotationData`. Here are the results about these auxiliary maps.

* Rotation profile `rotAdd` has smooth potential `rotPhase` supported
  away from the ends.
* `alpha` has a real lift on the entire front side, compatible with the
  chosen cuff angles. Its explicit construction was on the two panels;
  here we check the matching at both overlaps of each cuff, using the
  zero sum of twists and hyperbolic reflection formulas.
* The combined rotation-after-symmetry on a very thin collar is just
  angle multiplication by sign.
* The symmetry (isometry) and rotation are smooth with smooth inverses
  and preserve `bdry`.


 ## Signs and rotation profile 

 ## Real lift calculations 

### `liftPanel_eq`

 In a cuff band our patch lift reads just one prescribed affine function. 

### `liftPanel_jump`

 In the overlap along edge j, the front and rear real lifts differ
by a constant integer (compare using exact reflection formulas). 

 ## Shear 

 ## Symmetry 

 ## Rotation 

 ## Manifolds smoothness 
