---
{
  "module": "OAI/Computability/VPVNP/LivePublicPaperParser.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LivePublicPaperParser.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LivePublicPaperParser.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # The paper's full-degree parser with its prescribed state count

The grammar family uses state zero as its root and allocates `n^(C+5)`
states. Both public operands are independent of the coefficients later
installed in the grammar.


### `paperInputs`

 Build the full-degree parser inputs with root state zero and grammar state count n^(C+5),
where n is the assembler input length. 
