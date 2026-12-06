---
{
  "module": "OAI/Yamabe/Fredholm/LieSubgroups.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/LieSubgroups.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/LieSubgroups.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Lie structures on subgroups

* `Subgroup.lGroup`: using a split subspace with a local exponential compatibility.
* `OpenSubgroup`: inherits Lie structure, with unchanged Lie space.

We always use the induced `Space` on the subtype, so the restricted `LieGroup` has
the expected smoothness properties. In particular, the splitting hypothesis is
here to ensure that the local logarithm is smooth for that structure.

Caveat as usual for `Space` on subtypes: watch out for diamonds in case a normed
space structure (or similar) is also inferred on the subtype. This typically
does not happen for multiplicative groups.


### `inclG`

 The inclusion homomorphism. 

### `lGroupOfLeftInverse`

 Restricted Lie group structure with specified projection used for the logarithm. 

### `lGroup`

 Restricted Lie group structure. 

### `inclG`

 The inclusion homomorphism. 

### `instance : LieGroup U`

 Open subgroups inherit Lie structures with Lie space definitionally unchanged. 

### `codRestrict`

 Restrict the codomain to a subgroup. 

### `codRestrictOpen`

 Restrict the codomain to an open subgroup. 
