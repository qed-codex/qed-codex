---
{
  "module": "OAI/Computability/VPVNP/MacaulayScalarRoutines.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/MacaulayScalarRoutines.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/MacaulayScalarRoutines.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Returning monomial-index and powered-entry routines

The caller supplies fixed-width registers and receives the raw index or
comparison flags in the same bank. Both routines return with the private log
and instruction scratch ports empty.


### `ordinalRoutine`

 Returning register routine that decodes a dense graded monomial ordinal to its raw code. 

### `exponentRoutine`

 Returning register routine that compares transformed source exponents with a column,
reports divisibility and equality, and reads a requested residual exponent. 
