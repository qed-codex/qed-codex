---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/HashSelectProgramSetupLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashSelectProgramSetupLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/HashSelectProgramSetupLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Only setup is lifted into the caller. The mass callback and selector are
compiled in the caller's full state space, so they can access its context. 

### `setup_eval_lifted`

 Mapped setup leaves all formula/ring context outside its ports unchanged.
The subsequent callback is a command on the full caller state space. 
