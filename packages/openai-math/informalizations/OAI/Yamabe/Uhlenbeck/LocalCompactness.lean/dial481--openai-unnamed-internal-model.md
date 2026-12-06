---
{
  "module": "OAI/Yamabe/Uhlenbeck/LocalCompactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LocalCompactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/LocalCompactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Local compactness and extension over a puncture follow from the estimates in radial gauge.



## Passing a local energy bound to a full coordinate component

Elementary L² estimates used in the local proof.


### `small_lp_constant`

 A constant is small in L² on some neighborhood of zero. 

### `lp_of_energy`

 Energy bounds are on compact subsets; Estimates estimates use all of a possibly
punctured ball. 

### `lp_component`

 Pass from bounds on the two parts to a coordinate component. 


## Viewing the local problem in a gauge group bundle

As the problem is normalized to trivial rotation, the combined
bundle strictly lifts to a gauge bundle. The covariant jet
estimates are for gauge derivatives on this bundle.


### `base`

 LiftedFields off the gauge group bundle (in the trivial-rotation case). 

### `backGauge`

 A frame in this bundle gives a vertical combined spin and gauge group gauge. 

### `LiftedFields`

 Viewpoint needed to invoke DiracClosure and RadialGauge. 

 ## Data controlled near the base point 

### `VolumeBounds`

 Volume comparison to Euclidean measure incurs at most a factor of two. 

### `FrameBounds`

 The controls on the coefficients of the system we use when passing
to a smaller ball. "Frame" below is the inverse solder applied to the
standard basis. 

### `ComponentBound`

 Pointwise algebraic control of full components by chiral components. 


## Reduction from the geometric energy hypothesis to covariant jet bounds

Common to both compactness and removability.


### `UniformJetBounds`

 Output for local compactness and removability, to be fed to
the radial gauge theorems. 

### `ThresholdBounds`

 A uniform energy threshold ε selected small enough in terms of d. 

 ## Applying the radial gauge theorems 

### `exists_const`

 View a single equation as a constant family. 

### `estimates`

 Both local compactness conclusions hold with a uniform positive
threshold (for a fixed representation). 
