---
{
  "module": "OAI/Yamabe/Monopole/AlmostKahlerAlternation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerAlternation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/AlmostKahlerAlternation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Solving the alternation system

In an adapted coframe, show uniqueness and a universal bound for any
positive-spin correction satisfying the constraints. Show also that we
can test the constraints just on a single representative. Finally solve
for the correction given the alternations of Levi-Civita.


### `bound_base`

 Universal estimate in a representative coframe. 

### `up`

 Positive-spin inclusion. 

### `gen`

 Action generator per unit of α. 


# Alternating the Levi-Civita action

For two-forms with constant components in a coframe, the alternated
LC action is their exterior differential. This follows from Cartan's
first structure equation and Leibniz. Specialized to an twisted almost-Kähler presentation
this lets us solve the alternation constraints.

