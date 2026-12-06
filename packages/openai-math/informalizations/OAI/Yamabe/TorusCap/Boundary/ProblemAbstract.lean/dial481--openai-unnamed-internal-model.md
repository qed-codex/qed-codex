---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/ProblemAbstract.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/ProblemAbstract.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/ProblemAbstract.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Interior problem ellipticity from an augmented linear problem

This internal file handles independent-of-geometry steps in the bridge.


### `LinearizedModel`

 Alongside an interior, a linear model including an auxiliary row. 

### `LinearizedModel.d`

 Principal part of the equation linearization. 

### `LinearizedModel.t`

 Linear part of trace. 

### `LinearizedModel.v`

 Augmenting row. 

### `LinearizedModel.l`

 Reference velocity. 

### `ModelsLinearization`

 Properties of a model to compare its Fredholmness with the interior
linearization at all configurations. 

### `aug`

 Augmented operator. 

### `Fredholm`

 For each row Fredholm on incoming data, the augmented boundary problem is Fredholm. 

### `Joint`

 Joint Fredholm condition with order of targets convenient at a cut. 

 ## Helpers on rearranging operators and products 

 ## Extracting single and joint model properties 

### `Joint.left`

 Extract left Fredholmness by pairing with an auxiliary admissible row right. 

 ## Augmentation on gauges 

### `orbit`

 Gauge-direction map for a window. Its second row remembers the
infinitesimal window gauge. 

### `gauge_fredholm`

 On the pullback Lie algebra, applying the augmenting row to the
velocity is Fredholm (Dirichlet isomorphism plus compact). 

 ## Augmentation of the equation 

### `ModelsLinearization.acyclic`

 Corresponding bijectivity argument at a point where lower-order
errors vanish. 

 ## Conclusion via gauge-Fredholm pairs 

### `joint_elliptic`

 Paired ellipticity criterion. 
