---
{
  "module": "OAI/Yamabe/Cohomology/CompactSupports.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CompactSupports.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CompactSupports.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Alexander–Spanier cochains with supports

* `compactSupport a`: a cochain has compact support.
* `Ac.within s`: subspace of compactly supported cochains supported in `s`.
* `A.indicator s`: the degree zero cochain of the indicator function.
* `A.push f`: pushforward along open embeddings by extension by zero. Its value is
  meaningful if the image of the support is closed and the target is normal
  (e.g., compact support and metrizable target).

For convenience, like the other cochain operations here these are defined on the
full complex `A X`, all degrees simultaneously. This lets us work locally and
compose naturally with other operations/preimages etc. even when some intermediate
cochains don't have compact support.


### `cochainComplex.mul_congr_left`

 If the first factor coincides near the support of the second,
you get equal cup products. 

### `cochainComplex.mul_congr_right`

 If the second factor coincides near the support of the first,
you get equal cup products. 

### `compactSupport`

 Having compact support. 

### `cochainComplex.supported`

 Cochains supported within a set. 

### `within`

 Compactly supported cochains supported within a set. 

### `indicator`

 Degree zero cochain of the indicator. 

### `push`

 Extension by zero along an open embedding, for cochains whose support
has closed image (normal target space). 

### `push_mul`

 Projection formula, ambient factor on the right. 

### `mul_push`

 Projection formula, ambient factor on the left. 

### `pull_push_baseChange`

 Base change in a Cartesian square. 
