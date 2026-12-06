---
{
  "module": "OAI/Yamabe/Cohomology/ConvexCohomology.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ConvexCohomology.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ConvexCohomology.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compactly supported cohomology of convex opens

`thom_unique`: every cocycle compactly supported in an open convex set
is cohomologous there, with compact supports, to a unique multiple of the
Thom cocycle at a specified point.

We first compute cohomology supported on a closed coordinate box
(even a point), constraining one coordinate at a time. The basic mechanism
is the Mayer-Vietoris connecting homomorphism, realized concretely
as left multiplication by the coboundary of a step function. Then we
exhaust the whole space, and finally shrink to fit inside our open.


### `SupportGenerator`

 A generator of the cohomology with support in the indicated set
(which may equal the whole space). 

### `crossing`

 One Mayer-Vietoris step, expressed at the level of generators.

Multiplication by the differential of the step function `e` gives an
isomorphism in cohomology from support `K` to support `U ∩ V`: this
is the Mayer-Vietoris boundary, an isomorphism because both intermediary
groups vanish by hypothesis. We do not introduce the general cohomological
machinery here; just prove preservation of spanning and independence. 

### `coord_box`

 Computation on boxes by Mayer-Vietoris in each coordinate. 

### `thom_point`

 The Thom point is a generator for support exactly there. 

### `thom_indep`

 Nonvanishing against all compact primitives. 

### `primitive_in_convex`

 In a convex open, if a compactly supported primitive exists
in the ambient space, then there is also one supported inside. 

### `thom_unique`

 Computation of compactly supported cohomology in a convex open set,
without any purity assumption. 
