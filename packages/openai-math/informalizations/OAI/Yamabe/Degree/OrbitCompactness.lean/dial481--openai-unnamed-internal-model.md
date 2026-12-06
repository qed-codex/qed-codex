---
{
  "module": "OAI/Yamabe/Degree/OrbitCompactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/OrbitCompactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/OrbitCompactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Persistence of upper compactness for quotient families

We will often have compactness modulo gauge, and local analytic information
upstairs. The lemmas here allow one to extend such information through nearby fibers,
up to change of gauge. In particular if one has gauge-invariant local information
it extends uniformly to nearby fibers.


### `eventually_rep`

 Transfer information in a neighborhood upstairs to an orbit-space neighborhood,
using openness of the quotient map. 

### `IsolatedFamilyAt.eventually_subset`

 Inclusion of isolated clusters at a fiber persists locally. 

### `IsolatedFamilyAt.eventually_eq`

 Uniqueness of continuation of a cluster. 

### `reorient`

 Reorient, by pair-orientation transport along straight segments.
Mathematically meaningful when segments are good. 
