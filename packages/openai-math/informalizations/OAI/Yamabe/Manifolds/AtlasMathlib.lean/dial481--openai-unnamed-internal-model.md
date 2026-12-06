---
{
  "module": "OAI/Yamabe/Manifolds/AtlasMathlib.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasMathlib.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasMathlib.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Comparing with mathlib manifolds

The class `CompatibleCharts I X` says the extended preferred charts are smooth both
ways. Between such spaces,

* `Smooth.contMDiff`: Manifolds smooth implies mathlib smooth, also `SmoothWithin` implies
  `ContMDiffWithinAt`.
* `Smooth.of_contMDiff`: the converse, here for boundaryless source model.
  (A pointwise converse for `SmoothAt` requires mathlib smoothness in a whole
  neighborhood if `n = ⊤`.)

Constructions for boundaryless manifolds:
* `spaceMathlib`: mathlib to Manifolds.
* `charted`: Manifolds to mathlib.


### `CompatibleCharts`

 The Manifolds and mathlib smooth structures match: mathlib extended preferred
charts are Manifolds smooth both ways. No `IsManifold` assumption is needed to
state this or to derive comparison results. 

### `smoothAt_of_chart`

 Reverse direction assuming extendibility of the coordinate expression. 

 ## From mathlib 

 ## To mathlib 

### `charted`

 Mathlib charted space structure with model space `F`, after choosing
a linear isomorphism from `E` to `F`. 
