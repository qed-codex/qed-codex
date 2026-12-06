---
{
  "module": "OAI/Yamabe/Continuation/ProbeRepresentation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeRepresentation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeRepresentation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Resolvent probe fields

Finite-dimensional space of one auxiliary field, and the space of
a tuple of fields. We hide the product and function Hilbert-space
implementations to offer cheap instances downstream.


### `AuxiliaryFiber`

 Resolvent probe field space: adjoint plus positive matter. 

### `ProbeTuple`

 Hilbert space of finitely many probe fields. 


# Auxiliary representations for probes


### `uRep`

 Adjoint plus positive matter. 

### `manyRep`

 Tuple of probes. 

### `InputFiber`

 Input fields: self-dual curvature and positive matter.
(Same type as output fields but different representation.) 
