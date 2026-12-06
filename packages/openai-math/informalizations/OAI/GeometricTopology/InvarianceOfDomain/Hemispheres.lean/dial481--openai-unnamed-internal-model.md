---
{
  "module": "OAI/GeometricTopology/InvarianceOfDomain/Hemispheres.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/InvarianceOfDomain/Hemispheres.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/InvarianceOfDomain/Hemispheres.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Hemisphere chains and the reduced homology of punctured Euclidean space with coefficients
modulo two.


### `ModTwo`

 Characteristic 2. 

### `Involution`

 For maps on spaces with involution and this step of the proof, use `Involution`. 

### `homologyMap_eq_self`

 Involution on a rank-one homology group (over F2). 

### `Hemisphere`

 Hemisphere chain choice, recording inductively its symmetric cycle in each dimension
necessary. In slot 0 (dimension `-1` !) the answer is the augmented empty-simplex generator.
In slot 1 take boundary a filling of this, i.e. use any one vertex, then symmetrize it. And so on.

