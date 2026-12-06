---
{
  "module": "OAI/Yamabe/Localization/InitialCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Initial core model

The original twisted almost-Kähler metric and exceptional cap framing, near the core.
At each point of the core in local physical cap coordinates:

* The standard coframe gives the twisted almost-Kähler presentation, with momentum form
  vanishing at the point.
* The cap coframe pulls back to `rot01(d) ∘ S` (d half the first
  angular coordinate).

This allows an exact holonomy computation in the canonical solution.


### `InitialCore`

 Initial twisted almost-Kähler core data. 
