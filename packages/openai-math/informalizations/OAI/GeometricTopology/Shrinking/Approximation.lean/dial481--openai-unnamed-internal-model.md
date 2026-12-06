---
{
  "module": "OAI/GeometricTopology/Shrinking/Approximation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/Approximation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/Approximation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `insert_replacement`

 Freeze over another region. Exact formal step; not claiming continuity of the relation
as a single-valued function in either direction yet! `keep` and the **pointwise graph** on all its
preimages grow. 

### `approximate_graph`

 Relative ball-to-ball shrinking, in the good-diagram version (feed in a single map by
putting the identity id:Y→Y on the right). Returns a compact graph approximating within an
arbitrary **open** relation, satisfying the exact frozen correspondence over the protected closed
region. 
