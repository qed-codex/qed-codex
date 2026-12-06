---
{
  "module": "OAI/GeometricTopology/NestedDecomposition/Refinement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/NestedDecomposition/Refinement.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/NestedDecomposition/Refinement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `ShrinkingCover`

 Abstract point set data for threads approaching an endpoint inside a collection of
auxiliary 4-balls. In the standard model side of the design these are allowed to be
solid tori times intervals, instead. 

### `CompatibleRefinements`

 As two collars peel off in the design, there's no need for whole compatible
maps on the shrinking domains leading to the unexplored points. It's just successive
elongations of the *partial* data. 
