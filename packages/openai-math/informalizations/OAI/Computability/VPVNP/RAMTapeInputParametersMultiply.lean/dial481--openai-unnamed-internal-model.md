---
{
  "module": "OAI/Computability/VPVNP/RAMTapeInputParametersMultiply.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeInputParametersMultiply.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeInputParametersMultiply.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fixed unary multiplication for the live input parameters

Transfer the left factor to the outer scratch stack. For each of its tally marks,
restore one mark to the left input and add a copy of the right input to the accumulator.
The two inputs and both scratch stacks are restored at the normal return.


### `mulAdd`

 Add the product of the two input tallies to `dst`. 

### `mulFrame`

 Frame for the three stacks that change during the outer loop. 
