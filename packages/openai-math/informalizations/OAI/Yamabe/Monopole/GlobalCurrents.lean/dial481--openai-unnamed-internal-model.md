---
{
  "module": "OAI/Yamabe/Monopole/GlobalCurrents.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/GlobalCurrents.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/GlobalCurrents.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Intrinsic pointwise currents in arbitrary chosen adapted frame.



Construct the global currents by making an arbitrary pointwise choice
of adapted frame. Their germs agree with the currents computed in a smooth
adapted frame, so the pointwise estimates transfer to the global currents.

At a point where twisted almost-Kähler data are valid choose a *smooth* combined frame g
realizing the presentation. Equivalently transport equation and configuration
to trivial bundles. `CalibrationHypotheses` keeps track of the input data and choice.

