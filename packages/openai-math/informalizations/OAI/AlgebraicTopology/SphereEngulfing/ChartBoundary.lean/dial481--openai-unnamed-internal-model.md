---
{
  "module": "OAI/AlgebraicTopology/SphereEngulfing/ChartBoundary.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SphereEngulfing/ChartBoundary.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SphereEngulfing/ChartBoundary.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


A Euclidean chart of dimension at least two exhausts a connected noncompact manifold when its
complement is locally finite.


### `chart_surjective`

 Any open chart from `ℝ^n (n>1)` with locally finite complement is already global.
This applies to a puncture carrying the given homology classes.


 Engulfing a single chart boundary in the punctured manifold suffices for sphere recognition. 

### `core_engulfed_of_boundary_in_chart`

 Necessarily engulfing that sphere in the puncture engulfs the whole exterior of `e`.
No assumptions on frontier of the new chart.
