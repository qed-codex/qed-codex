---
{
  "module": "OAI/Yamabe/Continuation/ConstantRank.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ConstantRank.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ConstantRank.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Constant rank in a trace medium

Abstraction used for probe saturation.


### `LaplacianData`

 Context for the trace barrier proof. Sections of a vector bundle are
represented by raw functions `X → V` in an arbitrary orthonormal gauge,
which need not be continuous. 

### `LaplacianData.regularSections`

 Twice continuously differentiable sections 

### `LaplacianData.continuousSections`

 Continuous sections 

### `LaplacianData.laplacian`

 Vector Laplace operator, negative semidefinite convention 

### `LaplacianData.maximum_principle`

 Weak maximum principle for tuples 

### `LaplacianData.smooth`

 Scalar weights for partitions 

### `LaplacianData.barrier`

 Barrier sections for a proper closed set: orthonormal up to a scalar,
  peaking at a specified point of this set and with strictly positive Laplacian pairings. 

### `Saturated`

 A space of regular sections closed under weighted resolvents. 

### `fiber`

 Space of point values. 

 ## Linearity and generating a saturated space 

 ## Resolvent maximum principle modulo a saturated space

A hypothesis holding up to the fiber at each point is transferred by partition of unity
to the same strict estimate up to a solvable section globally.


 ## Preparing to apply the maximum principle to barriers 

### `approx_frame`

 Projecting an orthonormal frame off a subspace, squared norm ≤ codimension. 

 ## The trace barrier proof 
