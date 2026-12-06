---
{
  "module": "OAI/Computability/VPVNP/FlatTriangleVariation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FlatTriangleVariation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FlatTriangleVariation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# First variation in a flat triangle

To compare the first variations of two squared distances, use the triangle
inequality at positive parameters and then pass to the right-hand limit at zero.


### `flatTriangle_firstVariation`

 For two distances initially equal to `L` and `s * L`, the triangle
inequality with third side `(1 - s) * L` orders their normalized first
variations. The two witnesses may be chosen separately for every parameter. 
