---
{
  "module": "OAI/Yamabe/Continuation/InfiniteCodimension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/InfiniteCodimension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/InfiniteCodimension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Contracting complements of infinite codimension using dense convex subsets. 

### `separator`

 Upper-triangular test values let us prescribe a linear functional. 

### `contract_detect`


If at any chosen point we can simultaneously detect all components of a
vector, while avoiding any prescribed finite set of other points, then the
space with all components nonzero is contractible (assuming open).

No completeness or separability is needed: choose a sequence of triangular
test vectors and, for each component, a linear functional (not continuous)
growing faster than their norms. We obtain a dense convex subset on which
all detections by these functionals are positive. A partition of unity
then homotopes the open space into that convex subset.

