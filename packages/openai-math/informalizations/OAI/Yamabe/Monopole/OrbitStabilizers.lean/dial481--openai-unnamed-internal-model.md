---
{
  "module": "OAI/Yamabe/Monopole/OrbitStabilizers.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OrbitStabilizers.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OrbitStabilizers.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Disjointness and stabilizer facts. 

 ## Transporting orbit membership 

 ## The regular orbit is infinitesimally free. 

 ## A symmetry between representatives preserves the grade.

For the regular one this is automatic by infinitesimal freeness.
The singular grades are linear combinations of the moment and a central term,
which are preserved. 

### `disjoint_singular`

 Disjointness of singular orbits now follows since the plus grade
fails to grade the minus representative. 
