---
{
  "module": "OAI/Computability/VPVNP/SliceArithmeticRow.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/SliceArithmeticRow.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/SliceArithmeticRow.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# One coefficient of a Horner round on bit stacks

The evaluator computes the shifted predecessor plus two scalar products.
It uses registers 0 through 5 for the modulus, predecessor, negated top
coefficient, modulus coefficient, Horner digit and multiplier coefficient,
respectively. Register 6 receives the result and register 7 holds the second
product. The same control works at every coefficient and every word width.


### `row`

 Execute the four modular operations for one Horner coefficient, leaving its result in
register six. 

### `rowRegisters`

 The two destination registers at the end of a row calculation. 
