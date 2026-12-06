---
{
  "module": "OAI/Yamabe/Continuation/ScalarSpan.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ScalarSpan.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ScalarSpan.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Spanning by scalar-parameter fields

The path lift lemma uses bounded perturbations producing directions
`probe i t x` in the target space. We assume multiplying by smooth
scalars stays in the probe set, and finitely many probes times *Sobolev*
scalars generate the whole Banach space.


### `HasScalarSpan`

 A sufficient pointwise spanning condition for stable compact lifting.
`R` will consist of Sobolev coefficients, and `D` of smooth ones. 
