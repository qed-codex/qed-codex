---
{
  "module": "OAI/Yamabe/Manifolds/Model.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Model.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Model.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Leafwise manifold structure

`Model X E` chooses charts in the normed space `E`. The parameter is constant
along each leaf. The chart centered at a point identifies its tangent fiber
with `E`, so sections have a fixed fiber type.

`RegularModel X n` requires smooth charts and inverses up to order `n`,
unique differentials and dense interior on each leaf. The chart images
may have boundary or corners.


### `Model`

 Chart model of a (possibly leafwise) manifold. 

### `Model.coord`

 Forward chart map on `chartSource x`. 

### `Model.fromCoords`

 Inverse chart map on `chartImage x`. 

### `Model.mark`

 Marking the domain: `mark x y = y` iff y in chart source. This
  convention lets model products of vector spaces be definitionally
  equal to the products as vector spaces. When a particular source
  `s ∋ x` is desired, one can take `mark x y := if y ∈ s then y else x`. 

### `TangentFiber`

 The model type. Equivalent to writing `E`, but more explicit about
instances (in particular to ensure inclusion of `[Model X E]` argument). 

### `chartSource`

 Chart source. 

### `leafSet`

 Leaf of x. 

### `inverseCoord`

 Chart inverse on the leaf of x. 

### `leafTargetOn`

 Image of s in leafwise chart. 

### `leafTarget`

 Leafwise chart target (set in E). 

### `fullChart`

 Chart map recording both position and vertical coordinates. 

### `chartImage`

 Boundaryless chart target. 

### `chartInverse`

 Uncurried chart inverse. 

### `RegularModel`

 Manifold regularity. 

### `UniqueDiffWithinLeaf`

 Sufficient leafwise thickness of s for derivative-within at x. 

### `UniqueDiffOnLeaves`

 Sufficient leafwise thickness of s for derivative-within on s. 

### `diffWithin`

 Leafwise differential within. 

### `diff`

 Leafwise differential. 

### `Inside`

 Interior (leafwise sense). 

### `Boundaryless`

 Boundaryless. Does not include regularity. 
