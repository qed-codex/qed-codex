---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/RestorationCollar.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationCollar.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationCollar.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The restoration collar and where to put it

To change the pinched curve in the transverse surface, we only need to enlarge
the two original joined cuffs (and go back). Their collars are
brought **exactly** to hyperbolic, not just on small half collars
but to match the whole geodesic pants model off the other cuffs.
The use of variable weight frees up the radial profile, so we
can use area coordinates and potential independent of shape.
We take a long traverse, so mixed torsion is uniformly tiny,
rather than track a sharp coefficient or its depth distribution.



## Charts where we restore the cuffs

There are two joined cuffs (`JoinId`). Each has a chart on each side,
obtained by taking a sector and ordering the coordinates X first.
The charts are disjoint, and glue via a simple reflection at the seam.


 ### Discrete data 

 ### Chart operations 

 ### Scale assumptions 

 ### Support

Work with a closed zone in the `joinBox`, so off-support there is
no change as a germ. It extends across the boundary face.



## Restoration collar

Apply the varying profiles to the signed calibration in join coordinates.
Here we verify the inequalities (torsion and metric), and
the regularity and symmetry across the join.


### `collar`

 Recipe independent of clamp threshold. 

### `MotionBound`

 Slow enough motion in the space of profiles. 

### `exists_pace_of`

 The order of choices: first the constant K (controls weight, metric),
then choose S huge to meet the error budget η. 

 ### Symmetry 

 ### On the zone 

 ### Axis costs 


## Matching at the ends

Weaving from toric data depends on derivatives.
Plateau and off-support formulas therefore use agreement
of actual germs of the profiles, not just pointwise values.


 ### Feed in scalar inputs for existence of slow collars 
