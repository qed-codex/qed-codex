---
{
  "module": "OAI/Yamabe/Manifolds/Continue/PathPropagation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Continue/PathPropagation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Continue/PathPropagation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Two propagation lemmas used for parallel transport:
* a transitive relation which holds locally propagates across a connected set;
* a locally solvable continuation problem on an interval, with uniqueness,
  is globally solvable (functions not assumed continuous).


### `Patch`

 Open interval within `s`. 
