---
{
  "module": "OAI/Yamabe/Localization/SurgeryEquations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SurgeryEquations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SurgeryEquations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Equation data through cap replacement. 

### `exists_surgeryFamily`

 Produce a laced stage over the given topological stage, with
an arbitrary chosen clamp (allowed to depend on the equation).
Intended use: `obtain ⟨s,rfl,ok,eq,⟨laced⟩⟩ := ...`. 
