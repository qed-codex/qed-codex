---
{
  "module": "OAI/Computability/VPVNP/FixedProgramTailContinuation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FixedProgramTailContinuation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/FixedProgramTailContinuation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The fixed diagonal program realizes its model's evaluator half

This identifies the physical table's continuation with the certificate's
initial-code function, using the actual model advice, row permutation and
integer counter widths. The program geometry fixes the remaining dimensions.


### `fixedTailObligation`

 Native realization used by `assembleLocalCertificate`. The model
provides the raw input, its exact ordering, and the occupied initial tape
interval. Only the numerical caps on the common table enter separately. 
