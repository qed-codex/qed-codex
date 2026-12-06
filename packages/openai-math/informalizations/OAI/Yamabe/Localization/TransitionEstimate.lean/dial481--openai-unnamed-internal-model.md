---
{
  "module": "OAI/Yamabe/Localization/TransitionEstimate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/TransitionEstimate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/TransitionEstimate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A localized Sobolev inequality marker

Used for energy localization on ramp regions of the metric construction.


### `TransitionSobolev`

 Sobolev inequality localized by `r`.

We usually only require a nontrivial `r` in the pure exactly-calibrated closed problem.
`e` is a convenient majorant for the energy density.


### `TransitionBounds`

 The bad-torsion region `largeTorsion` lies in the union of a region of small volume (marker `b`, suitably
small volume) and transition region (marker `r`, suitably good Sobolev constant).

