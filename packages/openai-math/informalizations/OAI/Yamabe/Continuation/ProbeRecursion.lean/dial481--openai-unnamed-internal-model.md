---
{
  "module": "OAI/Yamabe/Continuation/ProbeRecursion.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeRecursion.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeRecursion.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Resolvent probe grammar


### `InitialSource`

 A starting prescription for a resolvent probe. Its eventual inputs will
be self-dual curvature and positive spinor. 

### `IteratedProbe`

 A probe word: start with the resolvent applied to a starting prescription,
then apply any finite number of iterations scalar multiplication followed by
resolvent. 

### `OutputFunction`

 Final prescription yielding a source term in the equation.
It accepts positive spinor and a finite tuple of probe results, and must
vanish when all probe trilinear values are zero as well as for large spinor. 

### `rhs`

 Right hand side for the resolvent at this probe. Inputs are self-dual
curvature, positive spinor, and the field computed at the tail (if needed). 
