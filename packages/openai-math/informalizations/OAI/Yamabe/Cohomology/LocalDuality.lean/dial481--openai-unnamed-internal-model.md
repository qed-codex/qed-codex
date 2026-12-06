---
{
  "module": "OAI/Yamabe/Cohomology/LocalDuality.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalDuality.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalDuality.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A local-to-global duality criterion for Alexander–Spanier cohomology

A spread of "test chains" on the space pairs locally with Alexander–Spanier
cochains. Assume locally this pairing gives the correct homology (one copy
of ℚ, pairing with the unit). Assuming also a vanishing bound on all opens,
we deduce a global nondegeneracy conclusion.


### `Duality`

 Hypotheses for the duality criterion. 

### `primitive`

 Nondegeneracy on the left: a homogeneous cycle pairing to zero with
all complementary-degree cocycles must be a boundary. 
