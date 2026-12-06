---
{
  "module": "OAI/Geometry/SmoothPoincare.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright 2026 The Formal Conjectures Authors.",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Geometry/SmoothPoincare.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Geometry/SmoothPoincare.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright 2026 The Formal Conjectures Authors.

The statement is adapted from FormalConjectures.Millennium.Poincare,
based on Junyan Xu’s formalization in Mathlib.Geometry.Manifold.PoincareConjecture.
Copyright (c) 2024 Junyan Xu. All rights reserved.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

This file was modified.
-/
```

### `SmoothConjectureFor`

 Every Hausdorff smooth manifold of dimension `n` homotopy equivalent to the
standard sphere is diffeomorphic to it. 

### `noncomputable local instance : ChartedSpace (ℝ^4) (ULift.{u} M)`

 Pull back the charts along `ULift.down`, preserving the coordinate changes. 

### `liftDiffeomorph`

 In the lifted charts both directions of `Equiv.ulift` have the same
coordinate expression as the identity of the original manifold. 

### `smooth_dimension_four_false`

 The smooth Poincaré conjecture fails in dimension four. 
