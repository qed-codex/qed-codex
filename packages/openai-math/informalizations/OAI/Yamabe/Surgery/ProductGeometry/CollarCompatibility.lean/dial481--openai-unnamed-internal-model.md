---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/CollarCompatibility.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarCompatibility.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/CollarCompatibility.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Toric bridge: source side

On a transverse cusp annulus the shear function is affine in the
angle. Thus even the *cutoff* metrics agree, not just their deep-seam
specializations. We check this via the lower-triangular frame of the
toric model in normal-first coordinates.


### `shift`

 Shifted transverse momentum. 

### `PlainFrame`

 The shear-cutoff model `a.plain` remains positive definite,
with these Cholesky frame coefficients, when width and shifted momentum
are positive. 

### `eq_plain_of_law`

 Identification where the shear frame is presented. 

### `source_toric`

 A source-side recipe already agrees with the toric calibration on the
overlap with transverse collar `i`. The seam amount is minus
the angular twist. We shrink around the overlap point to keep the
shifted momentum positive. 


## Varying the transverse recipe

A criterion allowing change of the transverse
line recipe in the exact pin–cusped-pants product.


### `Change`

 Pointwise estimates for replacing the second recipe of a pair. 

### `VariationBounds`

 A good variation of the transverse factor. Here `K` may depend
on `z` and `η`. `band` asks for the original transverse factor
down to depth 0.6. 

### `variation_good`

 Combining axial (normal) pin recipe and a good variation, at a
single point with explicit bounds. Only the transverse factor
can contribute weighted torsion. 

### `variation_ok`

 The common estimates even with a controlled transverse variation. 


## Rotation side of thick seam

We perturb just the transverse recipe, using `DehnTwist.spin` on the
cuff annuli. The angle increment is minus that in the rotation part
of the seam identification. The cutoff changes slowly in the depth
scale (depth `d` means normal momentum `p = s ^ d`): fully on by
depth 1, fully off by depth 0.6. Thus the derivative with respect to
log normal momentum is small. The sleeve formula then yields small
torsion: at frozen cutoff the rotation pullback of the hyperbolic
sleeve has vanishing torsion, and with varying cutoff the error is
linear in the cutoff derivative. Only the transverse coframe
changes; the potential gets an exact phase correction, so the
curvature is fixed.


 ### Cutoff 

### `blend_cost`

 Cutoff derivative small in the pin metric (it vanishes unless
that metric is cuspidal). 

 ### Negative rotation on a cylinder 

### `spun`

 Variation of the transverse factor on a cuff. Here we use the
ordering (transverse, normal), swapping back when inserting. 

### `spun_bound`

 This fits the `Change` criterion for small enough pin width.
The slope is zero. Torsion is small in the product metric, due
to the slow cutoff (`blend_cost`). 

 ### Putting the spun line on the pants 

### `LocalCollarCoordinates`

 Transverse point within cuff `i`, on the exact cusp. 

### `Away`

 Transverse point away from the rotation. Together with the
pockets, this covers the transverse interior. 

### `chart`

 Coordinates to use `spun` on a pocket, transverse cuff first. 

### `LocalCollarCoordinates.transport`

 Cusp transport from cylinder calculation back to pants. 

 ### Endpoint and toric overlap 

### `target_endpoint`

 At depth 1, rotation fully on. This is needed as a germ at
the seam itself. 


## Assembling both sides of the thick seams

Where both interpolation parameters are fully on, the rotation
in the seam identification cancels, leaving the seam symmetry.
That preserves the baseline product (or flips it to the opposite
area). This proves agreement for germs.

