---
{
  "module": "OAI/GeometricTopology/BallPair/Faces.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/BallPair/Faces.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/BallPair/Faces.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `BallFace`

 An (n+1)-ball with boundary split into two n-balls meeting along their common boundary.
It isn't permitted to only specify the one face that one wants to glue along.


### `from_part`

 Transfer by a suitable restriction of a bond. Include a convenient variant whose matches on
boundaries also holds on possibly additional points. 

### `exists_boundary_correspondence`

 Boundary-only comparison. 

### `point`

 Basic coordinate brick useful for a horizontal face. 

### `chooseFace`

 Compare faced balls extending any specified comparison of the selected face. 

### `copy`

 Push across any comparison. Note the intersection equality is handled internally. 

### `glue`

 Pasting two closed cells along a face. The common boundary E does not change. 
