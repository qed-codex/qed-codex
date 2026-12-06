---
{
  "module": "OAI/Computability/VPVNP/FractionalGeodesic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FractionalGeodesic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FractionalGeodesic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Geodesics from unique fractional points

In Corollary 2.5 of *VP and VNP differ over every field*, fractional points are
characterized by their distances to the two endpoints. Uniqueness for every pair of
endpoints makes these fractional points a constant-speed geodesic.


### `exists_constantSpeedSegment`

 Unique fractional points determine a constant-speed segment between each pair. 

### `existsUnique_constantSpeedSegment`

 Any two constant-speed segments with these endpoints agree at every parameter. 

### `continuous_of_constantSpeed`

 A constant-speed segment is Lipschitz, hence continuous. 
