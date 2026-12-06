---
{
  "module": "OAI/Yamabe/Manifolds/Tube/CollarOrientation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Tube/CollarOrientation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Tube/CollarOrientation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `Tube.Oriented`

 The tube is orientation-preserving for the given manifold orientations. 

### `Tube.orien`

 Orientation of the seam induced from the ambient. The convention is
positive-time first (outward first for `Side.neg`, *inward* first for
`Side.pos`). 

### `Glue.Oriented`

 All the embeddings are orientation-preserving. 

### `Side.boundarySign`

 Sign for Stokes. Surface terms on one-sided tubes use outward-normal-first
orientation. A two-sided tube is internal and has no term. 
