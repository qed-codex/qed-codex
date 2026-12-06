---
{
  "module": "OAI/Yamabe/Continuation/PrescribedValues.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PrescribedValues.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PrescribedValues.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Realizing prescribed pointwise values

Use the equivariant extension lemma of `Haar` fiberwise in a rotation
bundle frame and insert a cutoff.


### `realize`

 Produce an Prescription on X taking any prescribed stabilizer-invariant value
at a prescribed input outside a closed invariant set. It vanishes on that
set. Also both input and output are bounded by one constant on support. 

### `exists_start`

 Any stabilizer-fixed value occurs as output of a starting prescription. 

### `exists_finish`

 If some input probe has nonzero trilinear value, any stabilizer-fixed
output occurs for a finishing prescription. 
