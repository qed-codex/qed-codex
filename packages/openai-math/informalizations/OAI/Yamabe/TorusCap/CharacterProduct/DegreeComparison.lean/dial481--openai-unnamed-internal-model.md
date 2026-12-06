---
{
  "module": "OAI/Yamabe/TorusCap/CharacterProduct/DegreeComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/DegreeComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/DegreeComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Degree comparison for character products

The two key calculations for the wall law are middle (divisor)
and endpoint (Euler). We formulate a diagram of line rows
and assemble the result.


 ## Interior of the string: rotation then divisor formula 

### `middle`

 Rotate the last equation to a product, then invoke divisor formula. 

 ## Ends of the string: Euler formula 

### `EulerConditions`

 Nonzero Euler certificate for a character line. 

### `Descends`

 The row of n equations makes sense downstairs (larger gauge group). 

### `end_sync`

 At endpoints, synchronize slot and edge by comparing
to a common problem downstairs. 

 ## Assembly 

### `Diagram`


Data for the character product law, stated on scalar observables.
`z` models a lowering-root equation; `d k` is the family of n complex matter
equations for slot k. Adjacent slots j and j+1 differ by replacing one matter
equation (at coordinate j). All observables transform under the smaller
group by characters.

* At the ends of the string, the matter equations also transform as a unit
  under the larger group, and with the base equation force the constraint.
  The relevant character fibers have nonzero Euler certificates.
* At an interior slot, write `v` and `w` for the extra equations found
  at the neighbors. Require `z*v*w` to transform by trivial character.
  For some nonzero scalar `κ`, require the constraint wherever
  `(κ*z*v*w).re` is nonnegative at a zero of base + matter equations.

