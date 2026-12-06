---
{
  "module": "OAI/Yamabe/TorusCap/CharacterProduct/AdmissibleFactors.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/AdmissibleFactors.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/AdmissibleFactors.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Tests for the character product law

We strip the soft traces down to the relevant scalar observables (`Line`).
A `DegreeProblem` problem has compact control of the solutions *subject to an extra constraint*.
All tests append rows strong enough to force that constraint.


### `rowDeg`

 Degree after appending rows, not bundling smoothness/equivariance proofs. 

### `Line`

 Character-valued row. 

### `close`

 Problem from a slot and an additional line. 

### `deg_swap`

 Swap last row across an edge of the string, preserving degree. 
