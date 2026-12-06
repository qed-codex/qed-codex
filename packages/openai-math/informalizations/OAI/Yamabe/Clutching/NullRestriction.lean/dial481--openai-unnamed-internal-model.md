---
{
  "module": "OAI/Yamabe/Clutching/NullRestriction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/NullRestriction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/NullRestriction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A gauge on a spherical filling restricts trivially up to homotopy

Over the complement of a point outside the cap we have a trivializing
frame for the bundle, so in this frame the gauge is nullhomotopic
(domain contractible, group path connected). Restrict and conjugate
by change to cap frame; nullhomotopy survives.


 First the purely topological argument. 

### `null_raw`

 `fr` gives local frames in which the gauge `u`, the cap
identification `v`, and the global frame `f` on `s` are continuous. 

 Obtain the frame by bundle homotopy over contractible open set,
at regularity zero (characterized via continuity). 


# Gauges on final filling


### `GluingData.null`

 Any (continuous) gauge on a filling with contractible punctures
(e.g. a topological sphere) restricts trivially
up to homotopy, in any marking.

Frame off a point outside cap; nullhomotopy by contractibility of
punctured filling and path connectedness of `SpinGaugeGroup`. Transfer nullhomotopy
to cap frame by conjugation. 
