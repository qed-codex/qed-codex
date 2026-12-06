---
{
  "module": "OAI/Yamabe/Continuation/LinearStabilization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LinearStabilization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LinearStabilization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linear stabilization


### `stabilize_projected`

 Finite stabilization modulo a Fredholm augmentation.
`L` a Fredholm operator whose projection is the linearized defect `A`.
Then `A`, augmented with finitely many extra columns from a set with dense span,
admits a bounded right inverse. 

### `stabilize_augmented`

 Version with a possibly larger domain for `A` and a compact correction. 
