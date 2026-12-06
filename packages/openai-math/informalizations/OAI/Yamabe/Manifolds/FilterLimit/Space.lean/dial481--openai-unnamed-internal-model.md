---
{
  "module": "OAI/Yamabe/Manifolds/FilterLimit/Space.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/Space.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/Space.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A parameter space for convergence along a filter

`FilterLimit l` adjoins a point to the discrete index set. The indices converge
to `limitPoint` along `l`. This construction need not be Hausdorff or locally
compact. Giving the limiting function as the value at the added point expresses
smooth convergence as regularity of a single parameterized family.


### `FilterLimit`

 The parameter space consisting of a discrete set with a point adjoined at which
a given filter converges. 

### `limitPoint`

 The limit point. 

### `«at»`

 A discrete point. 

### `extend`

 Extend a family on `I` across the missing point with a specified value. 

### `extend₂`

 Uncurried version of `extend` for parametrized families. 

 ### Topology 

### `nhds_limitPoint`

 `𝓝 .limitPoint` contains precisely the sets containing the missing point and
containing the discrete points eventually. 

### `isOpen_iff`

 Open iff eventually contains the discrete points in case it contains the missing one. 

 ### Products 

 ### Compactness 

### `exists_eventually_forall_of_isCompact`

 Tube lemma in convenient form for eventually-quantified families. Parameter space
arbitrary to allow general parameter spaces. 
