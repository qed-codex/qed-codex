---
{
  "module": "OAI/Yamabe/Cohomology/TraceCharts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/TraceCharts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/TraceCharts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Oriented local models for trace

This interface between the analytic finite-dimensional approximation and
Alexander–Spanier duality intentionally uses first-order germs only.
Different charts may have different (finite-dimensional) targets; varying
the target will be convenient on moduli spaces presented via kernels of
stabilized operators.


### `LocalChart`

 `f` restricts to an open embedding on some neighborhood of `x`. 

### `LocalDimension`

 Topological manifold hypothesis used for vanishing above dimension. 

### `TraceAtlas`

 First-order oriented atlas. A chart at `x` is a function `f : X → E`
with `positive o f x`, where `o` is a choice of orientation on the
model space `E`. We do not require a maximal atlas. 

### `ProductCharts`

 Local compatibility of an embedding `i` onto an open subset of the zero fiber
of `g`, for trace naturality. Tangent before normal. Does not assert global injectivity. 
