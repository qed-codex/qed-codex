---
{
  "module": "OAI/AlgebraicTopology/SingularChains/Singular.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Joël Riou, Adam Topaz, Johan Commelin",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2021 Joël Riou. All rights reserved.",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SingularChains/Singular.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SingularChains/Singular.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Parts adapted from Mathlib.AlgebraicTopology.AlternatingFaceMapComplex.
Copyright (c) 2021 Joël Riou. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Joël Riou, Adam Topaz, Johan Commelin
This file was modified.
-/
```

 Singular chains on the standard simplices, with the alternating face differential. 


# The linear singular complex

Closed standard simplex, ALL continuous simplices (not mod degenerate),
integer or ring coefficients. Use Fin succAbove maps. Our combinatorics lemma for
cancellation is adapted from Mathlib `AlternatingFaceMapComplex.d_squared`, splitting
both sums. We also use it with subdivision relations.


### `boundary`

 boundary 
