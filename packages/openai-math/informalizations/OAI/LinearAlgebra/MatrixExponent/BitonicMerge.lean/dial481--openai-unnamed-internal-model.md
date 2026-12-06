---
{
  "module": "OAI/LinearAlgebra/MatrixExponent/BitonicMerge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/BitonicMerge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/LinearAlgebra/MatrixExponent/BitonicMerge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bitonic merge

Bitonicity is expressed by forbidding four ordered positions alternating
between the two classes `x ≤ b` and `b < x`, for every threshold `b`.
Opposite-position comparisons separate the two halves and preserve
bitonicity within each half.


### `split_cuts`

 Test the cut at four positions and their four opposites. Six inherited
constraints suffice for the minima (or) and the maxima (and). 
