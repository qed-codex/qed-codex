---
{
  "module": "OAI/Yamabe/TorusCap/Hexagonal/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Hexagonal/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Hexagonal/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The hexagonal coframe determines the flat metric and orthonormal frame on the boundary three-
torus.



A specific (hexagonal × orthogonal) marked flat 3-torus.
Cycle basis x,y,z = axial, short1, short2.
Old meridian m=(2,-1,0), new meridian n=(3,-1,0).


### `hex`

 Co-frame, mapping (x,y,z) coordinates of a vector to orthonormal coordinates. 

### `e`

 Torus orthonormal basis. 

### `col`

 Collar orthonormal basis, collar coordinate increasing from exterior to filling. 
