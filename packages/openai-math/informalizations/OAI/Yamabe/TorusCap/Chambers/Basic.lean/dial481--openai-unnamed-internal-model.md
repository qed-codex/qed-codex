---
{
  "module": "OAI/Yamabe/TorusCap/Chambers/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Arithmetic of the lifted alcove

Corners are cut with an axial reference connection specified by logarithms in turns.
For bookkeeping during transport of degrees, we use actual logarithms throughout,
not classes modulo the integral lattice. We can arrange the entire computation in the
single compact alcove below.

On each closed chamber the positive spectral test has a continuous extension to the
walls; at a wall point this uses the resonant matter subspace selected by
`Chamber.plus` and Borel condition selected by `upper`.


### `upper`

 Sign of the chosen resonant root direction, for axes with 2tᵢ integral.
True means raising (root +2); false means lowering. 

### `grid`

 Finite set of distinguished references in the arithmetic protocol. Includes
both sets of filling labels and all wall comparisons. Transfer *within* each
closed chamber also uses references not in this grid. 
