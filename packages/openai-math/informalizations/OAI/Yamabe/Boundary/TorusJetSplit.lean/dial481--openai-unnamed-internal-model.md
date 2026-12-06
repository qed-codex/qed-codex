---
{
  "module": "OAI/Yamabe/Boundary/TorusJetSplit.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetSplit.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetSplit.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Sobolev splice

By induction on m we construct a CLM on fields of order m. On the
subspace of fields whose full jet vanishes this operator is
multiplication by the step cutoff `q` on the normal circle.
At order 0 this uses the L² bound. Then differentiate: if the trace
value is zero it kills the Dirac term, leaving only the splice of a
derivative and a smooth multiplier term. We do this computation only
on smooth inputs, and conclude by density preserving the zero traces.


 ## Density 

 ## Smooth inputs 

 ## Continuous linear splice operator 

### `splice_eval`

 Pass to all inputs by density. 


# Gluing lemma on two sides of a seam

These consequences use a joint trace extension (`HasJointExtension E`).


### `exists_approx_pair`

 Approximate by smooth fields, respecting equality of low jets. 

### `exists_glue`

 Given equality of all jets, splice fields along the seam. 
