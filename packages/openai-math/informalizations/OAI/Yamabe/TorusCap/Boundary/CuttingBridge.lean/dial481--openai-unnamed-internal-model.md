---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CuttingBridge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingBridge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingBridge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Matching the framed gauge problems across a torus

The two restrictions of a global gauge transformation have the same boundary trace.
For compatible collars, `match_of_glue` uses the collar equation and the splitting
maps to match the closed framed problem with the product of the two cut problems.
The subgroup on the closed side must induce an isomorphism of Lie algebras and
include all transformations whose seam trace lies in the identity component.


### `match_of_glue`

 The closed framed problem, with gauge group cut on components,
matches the pair of transmission problems. 
