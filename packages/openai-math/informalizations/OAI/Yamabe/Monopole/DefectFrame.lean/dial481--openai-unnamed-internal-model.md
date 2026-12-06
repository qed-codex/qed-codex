---
{
  "module": "OAI/Yamabe/Monopole/DefectFrame.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DefectFrame.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DefectFrame.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Data for the frame calculation. `Frame` describes an adapted frame
locally presenting all matter, gauge and geometric fields. `FrameIdentitiesAt` at a
point asks for exterior derivative identities there.


### `torsionTerm`

 Complex torsion contribution. `b` consists of the four torque
components, `(N ∧ e^i)(frame)`. 
