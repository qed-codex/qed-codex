---
{
  "module": "OAI/Yamabe/Localization/SplicedInequalities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SplicedInequalities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SplicedInequalities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The spliced inequalities

Given a EstimateHypotheses solution with quantitative bounds, put the local defect
estimates into the splicing calculation, integrate, and use Stokes.

Constants:

* A, C, M: geometry (two scales), solution
* D = chiCost * C: bounds dχ in solder norm
* T: twisted almost-Kähler defect estimate cost
* W: large bound for WB (also bounds spin)
* J: cutoff slip coefficient (twisted almost-Kähler and WB)


### `Costs`

 Choice of geometry-independent constants for the two local estimates. 
