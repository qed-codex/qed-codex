---
{
  "module": "OAI/Yamabe/Manifolds/Continuity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Continuity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Continuity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# C^0 and continuity

On plain manifolds, smoothness at order zero is just continuity, provided we
work on locally closed sets on a locally compact source manifold. More
generally it suffices that chart images are locally closed, as is the case
on full (boundaryless) manifolds without local compactness.

The point is that `SmoothWithin`, even in order zero, imposes extendibility of local
representatives past set and manifold boundaries. We get this from the
Dugundji extension theorem.

* `smooth_zero_iff`, `smoothOn_zero_iff`, `smoothAt_zero_iff`, `smoothWithin_zero_iff`.
* With suffix `_full` for full source manifold instead of locally compact.

Hypothesis `RegularModel _ 0` must be inferred at application. The downward-closure
instances live in other files.


### `undo`

 In a plain manifold `inverseCoord` undoes `coord` on the chart. 

### `ClosedChartBasis`

 Arbitrarily small neighborhoods with closed coordinate image. 
