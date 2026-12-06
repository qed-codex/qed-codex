---
{
  "module": "OAI/Yamabe/Index/ChargeRelations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/ChargeRelations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/ChargeRelations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The arithmetic step: consequences of the representation identities and
of index additivity for each block as a function of the three charges.
Kept abstract so integer arithmetic does not have to look at huge analytic
terms during automation.


### `Relations`

 The relations live over ℤ; `s` is adjoint scalar ASD, `A` adjoint full ASD,
`M` matter, `T` trilinear subrepresentation within matter. 

### `total`

 Total and fixed dimensions. Also change to real charges here to keep cast
normalization and cleanup separate from the operator definitions. 
