---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationProgramHorner.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationProgramHorner.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationProgramHorner.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Semantic invariant for the actual fixed-width polynomial Horner fold.
Truncation at every multiplication is valid for the final shifted polynomial. 

### `shifted_horner_denote`

 Instantiate with the native fixed-length dense polynomial services. The
premises state decoded arithmetic laws, rather than providing a shift oracle. 
