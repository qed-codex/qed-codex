---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ShearTail.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearTail.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearTail.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Geometry near one ray of a developed corner. From the ray towards infinity
one momentum `p 0` is the pin-normal coordinate; the other `p 1` is
transverse and positive. `tail` is pin times transverse cusp, up to:
* The developed lattice shear, merited only on the source side; when the
  normal momentum is large compared to pin width, one can and should
  undo that shear. The transition is modeled on a Hessian potential going
  into the corner, and on the seam collar formula coming out. `corr` is
  one on the Hessian end and zero on the seam end.
* The allowed stretch of the transverse metric, to reduce the mixed
  torsion wherever pin width has to change rapidly.

We keep the strip in which the amount of shear varies disjoint from the
support of the stretch, making both estimates simpler.


### `Seam.ax`

 Argument of the width schedule.
Chosen to match exactly across the middle of a pin. 

### `tail`

 Toric field at a point on the end of the fan described by a ray.

Let `x` be pin-normal, `y` transverse. `q` below is the displaced
transverse coordinate obtained by a truncated shear. Hold `s` (pin
scale) constant when computing the slope and acceleration of this
displacement. In the frozen model, use

`H(x,y)=F(s,x)-1-log q`

as symplectic potential. Thus transversally we have the cusp potential,
displaced. Put `U=H''` and `v=p dH-H`. Actual `s` varies and there are
two modifications:
* the terms marked `corr` are cut off away from the corner;
* the transverse line element `dq/q` can be stretched by `√k`.


### `rayField`

 Full ray model with varying pitch `w`. `r` sets an interpolation threshold
away from a central corner. Set `r = 0` for use with constant pitch. 
