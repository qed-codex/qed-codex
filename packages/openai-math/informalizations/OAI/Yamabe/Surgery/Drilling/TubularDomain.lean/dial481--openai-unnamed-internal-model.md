---
{
  "module": "OAI/Yamabe/Surgery/Drilling/TubularDomain.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TubularDomain.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TubularDomain.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exceptional-corner bay

Using the radius-ten chart for patching; activation coefficient.



## Scales and depth change


### `depth`

 Clamp depth, reaching the minimum at time 1/4 before activation. 


## Activation profiles

Time strengths of activation and taper. Support and derivative
properties of the radial spatial cutoff.


### `act`

 Time-dependent strength of activation. 

### `yaw`

 Taper parameter. The taper uses its initial value before 0,
its final value from 1 on. 

### `bump`

 Radial cutoff on a Euclidean disk. 

### `bump_bound`

 The derivative is bounded in terms of the horizontal difference,
since all the dependence is radial. 


## The chart and cutoff


### `DrillingDomain`

 A cap chart with room to activate and taper. 

### `cover`

 Near any point, either we can use cap coordinates, or we
are outside the zone of modification. 

### `bell`

 Radial cutoff for activation; 1 through radius 7, then
transitions to 0 before 8. 


## Patching cap geometry

On the old filling, we have a path g of metrics with prescribed fixed
form on the cap chart. We also have a path θ of coframes on the model
disk. It induces the prescribed metric there at early times, and always
on the outer annulus. Install this local path, leaving the exterior
unchanged.

For keeping fixed the bundle markings we also want tangent isometries
between metrics in the patched path. Use frame transport inside, Gram
transport outside; they agree in the overlap since the frames there are
time-independent.

