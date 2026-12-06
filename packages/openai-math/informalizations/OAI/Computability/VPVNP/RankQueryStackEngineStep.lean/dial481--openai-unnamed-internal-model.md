---
{
  "module": "OAI/Computability/VPVNP/RankQueryStackEngineStep.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RankQueryStackEngineStep.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RankQueryStackEngineStep.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # One abstract determinant transition in the linked bit-stack control 

### `stepBudget`

 Time bound for simulating an abstract evaluator transition with the installed actions and
ten encoded frame fields. 

### `step_runs_separate`

 A transition of the typed Schur continuation machine uses a fixed number
of subroutine calls, including both frame operations when switching operands. 
