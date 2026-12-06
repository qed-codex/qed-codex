---
{
  "module": "OAI/Yamabe/Manifolds/Space/Smoothness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Space/Smoothness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Space/Smoothness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smoothness with parameters

`Space` supplies local ambient coordinates and a continuous parameter. At each
point a smooth function admits a local extension in those coordinates. Its
spatial derivatives vary continuously with the parameter. The order is
measured by `SmoothWithin`, `SmoothAt`, `SmoothOn` or `Smooth`.

Compatibility and local invertibility of the charts are imposed separately
in `RegularModel`.


### `Space`

 Local ambient coordinates `embedding x` near each `x`, plus a parameter
function `parameter` (constant on ordinary spaces; for parametrized families
the variable of `parameter` is topological, not differentiated). 

### `SameLeaf`

 Same parameter value. 

### `Unparameterized`

 No parameters. 

### `Space.Fits`

 One-point test at `x ∈ s`. Besides continuity, the target parameter comes
locally from a continuous function on the parameter space, and the target
coordinates from a parametric smooth function on the ambient. 

### `SmoothWithin`

 C^n (extendible through every finite order ≤ n) within `s` at `x`.
Always includes `x` in the test. Local even for `n = ⊤`. 

### `SmoothAt`

 C^n at a point (local even for `n = ⊤`). 

### `SmoothOn`

 C^n within the set at every point of it. 

### `Smooth`

 C^n everywhere. 

 ### Instances 

### `Space.induced`

 Induced space, e.g. via a topological embedding. 

### `Param`

 Use a topological space as a parameter (only continuity required). 
