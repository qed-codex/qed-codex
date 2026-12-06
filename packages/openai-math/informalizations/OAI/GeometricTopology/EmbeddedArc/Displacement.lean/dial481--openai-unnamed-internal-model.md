---
{
  "module": "OAI/GeometricTopology/EmbeddedArc/Displacement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/EmbeddedArc/Displacement.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/EmbeddedArc/Displacement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `Displaceable`

 From finite towers we want the kind of control used in the shrinking step — placement not a
bound on number of intersections. Keep the test localizable in any neighborhood. 

### `exists_simultaneous_motion`

 Simultaneous shrinking of the piths; stencils chosen far enough apart. Rather than having
to include balls already in single-curve statements, pick roots inside arbitrary (pairwise disjoint)
neighborhoods, and do placement relative to those. 
