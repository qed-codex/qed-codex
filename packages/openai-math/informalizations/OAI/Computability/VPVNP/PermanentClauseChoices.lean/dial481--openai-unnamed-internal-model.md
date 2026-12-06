---
{
  "module": "OAI/Computability/VPVNP/PermanentClauseChoices.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentClauseChoices.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PermanentClauseChoices.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Clause choices in the cycle-cover reduction

In an exact-one assignment each clause has a unique chosen occurrence. Conversely,
matching all chosen occurrences against the active arcs of the variable rings forces
that assignment to satisfy the exact-one conditions.


### `ownerOK`

 Each clause chooses an occurrence which belongs to it. 

### `selected`

 The occurrence numbered `j` is the choice of its clause. 

### `sum_clause_choices`

 The clause selector contributes precisely one copy of a compatible weight. 
