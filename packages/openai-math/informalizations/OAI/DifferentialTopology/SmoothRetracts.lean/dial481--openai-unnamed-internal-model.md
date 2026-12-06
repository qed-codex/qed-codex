---
{
  "module": "OAI/DifferentialTopology/SmoothRetracts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/DifferentialTopology/SmoothRetracts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/DifferentialTopology/SmoothRetracts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A smooth structure is represented by an embedding into a finite-dimensional real vector space and a smooth neighborhood retraction. Maps are extended to the ambient vector spaces before taking derivatives. 

### `SmoothRetract`

 Smooth structure given by extrinsic representation and smooth
neighborhood retraction. Includes the empty manifold. 

### `ambientMap`

 The lift first projects to the source and finally goes into the
ambient of the target. 

### `SmoothAt`

 Smooth near this point. 
