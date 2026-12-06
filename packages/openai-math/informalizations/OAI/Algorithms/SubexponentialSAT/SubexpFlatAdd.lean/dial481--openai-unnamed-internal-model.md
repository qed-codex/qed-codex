---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpFlatAdd.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpFlatAdd.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpFlatAdd.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Streaming addition of serialized quartic coefficients

There are four calls to the actual modular-word machine. Width is supplied as
stack data. No instruction table is generated from a coefficient or its width.


### `addOne`

 One word from each flattened coefficient, followed by a real scalar add. 

### `marshalBits_eq_encode_constant`

 The physical scalar marshaler produces the exact flat constant code,
including when the scalar input is not a canonical residue. 

### `program_primitive`

 Primitive-machine refinement of addition of two flat four-word coefficients.
The finite program and its compilation overhead do not depend on p or mu. 
