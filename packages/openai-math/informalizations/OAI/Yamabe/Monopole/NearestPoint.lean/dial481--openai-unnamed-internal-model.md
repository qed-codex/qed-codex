---
{
  "module": "OAI/Yamabe/Monopole/NearestPoint.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/NearestPoint.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/NearestPoint.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Smooth nearest-point projections near compact group orbits.


### `IsNearestPoint`

 `p` is a nearest point in `S` to `y`. 

### `HasUniqueNearestPoint`

 Existence and uniqueness of nearest point. 

### `nearestPoint`

 A nearest point, when available (otherwise returns `y`). 


# Compact isometric orbits: assumptions for the nearest-point tube theorem

To minimize dependencies we assume an exponential map open at zero,
instead of importing specific Lie group foundations.


### `Representation`

 Isometric action linear in the second variable, with Smoothness tested
in exponential coordinates on the group. 

### `orbit`

 Orbit through `x`. 

### `differential`

 Orbit differential at the identity. 

### `tangent`

 Tangent subspace at `x` to its orbit. 


# Two orthogonality lemmas

The normal plane at a point has no other nearby orbit points. This lets
us build a tube without quotient group charts. For displacements by small
exponentials, it follows from mean value along one-parameter subgroups.
Compactness and openness at zero suffice to exhaust a neighborhood.


### `normal`

 Minimizing displacements are normal. 

### `eventually_orbit`

 For any condition on orbit points invariant under equality of the
orbit point, it suffices to test near zero in exponential coordinates to
deduce the condition on all nearby points of the orbit. 

### `eventually_normal_rigid`

 The normal plane at `x` has no other nearby orbit points. 


# NormalTube theorem for compact isometric orbits

At each orbit point `x`, split `E` as tangent plus normal. The map
`F(t+n) = exp(h(t)) (x+n)`, for any right inverse `h` of the orbit
differential onto its range, is a local diffeomorphism by IFT. Every
nearby orbit point has inverse coordinates `t+0` (normal rigidity
lemma). A nearest point must be `exp(h(t)) x`, by the elementary
orthogonality property. Consequences:

* unique nearest points in a tube, smoothly varying
* smooth local transport
* points on short normal rays at `x` have nearest point `x` itself.


### `tube`

 Local smooth tube theorem. In particular, a short normal ray has
foot the starting point. 

### `exists_lift`

 Plot lifting through the orbit map. 
