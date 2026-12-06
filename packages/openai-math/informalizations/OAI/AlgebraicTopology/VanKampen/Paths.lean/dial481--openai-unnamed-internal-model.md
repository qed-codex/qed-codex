---
{
  "module": "OAI/AlgebraicTopology/VanKampen/Paths.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/Paths.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/VanKampen/Paths.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Path order conventions

A variant of the group presented by Mathlib's `FundamentalGroup`. We multiply loops in traversal
order: read `p*q` as first `p`, then `q`. Thus `Loops X x` is the *opposite group*, on the same
path classes.

In the following files we will use the group version of the path groupoid gluing argument. Here
is the formalism of group-valued functions on paths for doing that. All of it applies for *any
group*, not just abelian. The gauge compares transports and need only be a function of points, no
topology or continuity on the group.


### `Loops`

 The opposite of Mathlib's fundamental group: traversal order. 

### `right_cancelled`

 Cancellation through the middle of a string. 

### `mapBasedLoops`

 Map loops along a continuous map with choice of base change. 

### `Transport`

 Functor from path classes to the one-object groupoid on `G` (same traversal convention). 

### `path`

 Value on a specific path representative. 

### `path_congr`

 Convenient with subtypes and/or endpoint casts. 

### `loops`

 Specialize to a basepoint. 

### `mkPath`

 Given a path function respecting homotopy, constants and concatenation, pass to transport. 

### `gauge`

 Change coordinates independently at each point. 

### `normalizedPathClass`

 Choose path classes to every point, normalized at basepoint. 

### `exists_gauge`

 Gauge existence given loop agreement (up to one element `b`). 
