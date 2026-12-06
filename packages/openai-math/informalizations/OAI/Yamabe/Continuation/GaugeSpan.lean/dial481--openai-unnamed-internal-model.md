---
{
  "module": "OAI/Yamabe/Continuation/GaugeSpan.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/GaugeSpan.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/GaugeSpan.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Scalar span criterion from pointwise hitting (Sobolev sections)



# Scalar span condition in the concrete gauge problem (implementation)



# Scalar span condition in the concrete gauge problem

For probe sources, on the free locus and for the fixed-point problem.
The implementation uses the pointwise hitting theorem for probe sources,
then a finite global frame argument (Gram operator on sections).


### `fixed_span`

 Scalar span for a probe family obtained by restricting sources, with
the target restricted to the fixed subspace. 
