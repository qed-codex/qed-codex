---
{
  "module": "OAI/AlgebraicTopology/SimplexGeometry/Coordinates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Alexander Bentkamp, Yury Kudryashov, Yaël Dillies, Joël Riou",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2019 Alexander Bentkamp. All rights reserved.",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SimplexGeometry/Coordinates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SimplexGeometry/Coordinates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Parts adapted from Mathlib.Analysis.Convex.StdSimplex.
Copyright (c) 2019 Alexander Bentkamp. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Alexander Bentkamp, Yury Kudryashov, Yaël Dillies, Joël Riou
This file was modified.
-/
```

 The coordinate realization of a finite real simplex inherits the ambient sup metric.
We use this realization to estimate the diameters of singular simplices under subdivision. 
