---
{
  "module": "OAI/Yamabe/Cohomology/AlexanderSpanier.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/AlexanderSpanier.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/AlexanderSpanier.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Alexander–Spanier cochains, core

For a space `X`, `A X` is a `RationalComplex`, all degrees packaged together.
Cochains (`: A X`) form a ℚ-algebra under the cup product, written `*`.

- `(A X).p n`: projector onto integer degree `n`.
- `(A X).HasDegree n`: homogeneous of degree `n`.
- `(A X).d`: differential.
- `A.σ`: sign involution (+ on even degrees, − on odd).
- `A.pull f`: pullback on cochains by a continuous map.
- `supp`: closed support of a cochain.
- `A.point`, `A.embed`: from/to all scalar-valued functions (degree 0 cochains).


### `desc`

 Descend an algebra map through the Alexander–Spanier quotient. 

### `GermEq`

 Two Alexander–Spanier cochains represent the same germ at a point. 

### `of_pull`

 Equality of pullback germs descends along local surjections. 

### `supp`

 Closed support of an Alexander–Spanier cochain. 

### `embed`

 Include an arbitrary function as a 0-cochain. 

### `point`

 Evaluate on singleton strings. 
