---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/Existence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/Existence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/Existence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Finishing the toric construction

 Here we combine scheduling, pin, shear, and center
results to meet the SectorConditions. See especially:

* `Parameters.field`: the model as function of sector, threshold, momenta.
* `Parameters.fits`, `Parameters.plain`: compatibility across seams and on large edges.
* `toric_construction`: main theorem.



## GlobalBounds-local criterion for a toric solution

For constructing the solutions it suffices to prove smoothness and seam
compatibility locally in the pair (threshold, point), since we have a
compact reduction of the threshold.

And it suffices to have rectangle statements comparing to some scale
balanced for the metric, rather than to the metric directly.


### `Captured`

 Every parameter is modeled (by translation) on one in a fixed compact. 

### `Zone`

 Instead of bad zone, just compare to the size in the x direction. 


## The recipe

Here is the actual field on each Sector, using the center model, the two ray
models, and the separate product model on exceptional sectors. We gather
the parameters and assumptions for estimates in one context.

A ray is eligible if the transverse coordinate exceeds the tiny central
separation scale and also exceeds the width of the *opposite* pin (with
margin). We may use the ray recipe whenever eligible. Indeed on a double
eligibility region both are the very same product cusp.

Away from the center we can ensure one ray is eligible. If no special rays,
choose based on larger transverse coordinate. If a special ray, favor it,
as the only place it can fail is when its transverse coordinate is below or
equal to the central separation scale, undisturbed by shear.


### `K`

 Eligibility factor. 

### `escape`

 Escape factor for zone comparison (from schedule rectangles). 

### `Margins`

 A few comparisons of exponential scales. 

### `Parameters`

 Context at fixed parameters, including choices from the component constructions. 

### `L`

 Central scale. 

### `H`

 Separating scale, much larger than the center model radius. 

### `shallow`

 Shallow pin scale. 

### `cutoff`

 Threshold for switching off shear correction. 

### `strip`

 Ray model, used around a given seam and out into the sector. 

### `eligible`

 x-ray model can be used: both center and the y-ray's pin have been cleared. 

### `field`

 The toric field. The order of the two ray checks is immaterial. 

### `size`

 Local scale in x-direction: momentum itself except at the pin, use pin width. 

### `width_narrow`

 If this isn't the special ray, pin width is negligible at the
overall scale (except in the center). 

### `shear_small`

 If there's nonzero shear amount and we need its estimate, width is
small compared to transverse momentum, not just the overall scale. 


## Exact overlaps

Verify the field fits on sector overlaps, including x/y symmetry,
and identify it at the edge of a sector (where it is to join an ordinary
seam metric).

The arguments for germs have no need of a uniform partition of
unity or simultaneous choices across sector charts. At an eligible
point we are on an open set of eligibility; at a center point each
possible nearby choice agrees with the center model. The ray/ray
overlap is the exact cusp product.


### `double`

 Ray/ray overlap. 

### `center_x`

 At a central point, the x-ray model, when needed, is the center model. 

### `far`

 In the far edge region, identify with ordinary seam.

At large transverse coordinate and small x the schedule is constant
and the seam correction is off. At larger x even the entire pin is
off. We state this also just across x=0.


### `band`

 The analogous statement for a special ray uses much more of the band.
Here nothing depends on a shear. 


## Estimates for the recipe

Given the overlap results these split into the center, ray and independent-pin
estimates directly. In the center we account for normalization of the widths by
bend scale, and in the ray case we pass through the schedule's rectangle
conversion.


### `strip_smooth`

 Strong smoothness holds just from nonvanishing of the shifted coordinate. 

### `_root_.OAI.Yamabe.Surgery.ToricCorner.toric_construction`

 The toric geometry construction. Uniform constant comes first, then
large-scale depth and small error and edge requirements, then it suffices
to take the exponential scale parameter large. 
