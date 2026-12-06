---
{
  "module": "OAI/Yamabe/Uhlenbeck/Compactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Compactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Compactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Global compactness

This handles both augmented equations with possible concentration and
ordinary equations with small energy. The former is the general case;
use zero auxiliary fields to deduce the latter. The small energy condition
then excludes concentration.


 ## Elementary concentration-compactness lemmas 

### `finite_concentration`

 For a bounded additive compact-set energy, at most finitely many points
have concentration mass at least ε. Bounds and additivity need hold only
eventually (for each compact test). 

### `exists_nhd_small`

 For one bounded additive compact-set energy, there is no concentration
at any point outside s, testing only compact subsets of s. 

### `ε_pos`

 The local estimates give a positive concentration threshold. 


## From local compactness to global compactness

First locate the finite concentration set and extend the cloud bundle
on its complement. Pass the energy bound to the limit via compact-set
energies. This allows a second application of the local estimates, at the
now isolated punctures of the limit configuration. The resulting completed
configuration can be inserted as the limit slice of the cloud, since
away from the punctures the completion did not change any data.


### `BoundedSolutionOn.remove`

 Complete a solution through finitely many punctures. 

### `reset_slice_eq`

 Recognize preservation of finite slices after an extension. 

### `HasLimit`

 Desired conclusion of the two extraction steps: the configurations
on the finite slices have a limit, also filled through the punctures. 

### `BoundedSolutionOn.finish`

 After we have compactness on the complement of S, remove the punctures
of the limit and incorporate the extended limit as our new limit slice. 

### `BoundedSolutionOn.of_regularSlices`

 Bounds on gauge-invariant norms pass to a smooth limit. 

### `BoundedSolutionOn.extract`

 Extend over the regular part and then across the limit punctures. 

### `BoundedSolutionOn.locate`

 Locate concentration. The ultrafilter dichotomy gives small
energy eventually on a compact neighborhood of each remaining point. 

### `compact_aug`

 Compactness modulo gauge for augmented solutions. The limiting solution
is smooth on the limit domain; the family bundle data certifies convergence
off finitely many points S there, each carrying concentration at least ε. 


## Non-augmented consequences

View ordinary solution data as augmented data by setting all auxiliary
terms to zero. The threshold here just uses auxiliary representation
the trivial one on ℝ.


### `localFrame`

 Local form: produce a limiting frame at an interior point where
energy concentration is excluded. The frame criterion is designed for use
in `extend_cloud`, e.g., when boundary frames have been supplied separately. 

### `compact`

 Gauge compactness, small energy case with no auxiliary fields. 

### `fixed_gauges`

 For closed X and a solution family already extended through the limit
on a parameter neighborhood, pass to actual gauges in the fixed combined
bundle. 

### `compact_fixed`

 Small energy gauge compactness for solutions in a fixed combined
bundle over a closed manifold. 
