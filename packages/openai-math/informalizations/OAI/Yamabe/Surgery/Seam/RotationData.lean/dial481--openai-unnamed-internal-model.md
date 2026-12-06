---
{
  "module": "OAI/Yamabe/Surgery/Seam/RotationData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Seam/RotationData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Seam/RotationData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Rotations and shear for a pants identification

We construct the transverse rotation and shear auxiliary maps for
each seam `e : Seam` (first cuff → second cuff).

The seam identification at zero momentum will send

    (θ,z) ↦ (-σ • (θ + e.alpha z), e.rot (e.iso z)).

Here `e.iso` is a signed isometry, exchanging sides just at seam 1
where the manuscript has a basing correction. `e.rot` rotates the
target cuffs so that very thin collar angles identify by pure sign,
not just modulo ℤ but for specific lifts chosen for the group
calculation. `e.alpha` is affine in cuff angles, with slope
`e.twist i` and constant `e.shift i` (shift only when σ=-1).

We give `e.alpha` by explicit real lifts on the two panels. Their jumps
at the three rear edges are integral. This works by the zero sum of
twists; we blend the prescribed cuff values in Klein coordinates.

`e.rot` is obtained from a derivative so as to remove rotation flux;
`e.rotPhase` will be used to interpolate on the geometry side.


 ## Rotation 

### `rearShift`

 Which lift of rear panel to use at target cuff j. At seam 1:
-.5 for 9 and .5 for ℓ,k. Otherwise the front maps to front under iso. 

### `rotFinal`

 Amount of rotation to perform at target cuff j. 

### `rotK`

 Unit rotation potential on a cuff collar. 

### `rotAdd`

 Rotation profile on target collar j (lift to real). 

### `rotPhase`

 Supported in [rotLo,rotHi] with derivative p * rotAdd'. 

### `rot`

 Diffeomorphism rotating cuffs on the target pants. 

 ## Shear 

### `edgeJump`

 Rear jump at edge j, chosen so
`edgeJump e (i-1) - edgeJump e (i+1) = e.twist i`. 

### `windowFn`

 Window supported on p < 1/4, equal to 1 for p ≤ width. 

### `alphaLift`

 Real lift on the front panel. Defined on both panels by reflection. 

### `alpha`

 Shear translation on the source pants. 
