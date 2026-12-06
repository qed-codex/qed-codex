---
{
  "module": "OAI/Yamabe/Localization/BoundaryGaugeLemmas.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/BoundaryGaugeLemmas.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/BoundaryGaugeLemmas.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Steps of the patching theorem

* **Patch.** use extension-sense compactness (`Extended`):
  limit bundle composed out of local gauges, with smooth solution.
* **Stabilize.** Over a compact region, identify all sufficiently-late
  slices to the limit bundle, with a prescribed behavior on the boundary
  (`Trivializes`).
* **Return.** Use a fixed late slice to see an actual limit on the fixed
  bundle (`RelativeGaugeLimit`).


### `Extended`

 A limit bundle across the cloud. The last two entries D w
are over the cloud: D restricts on each finite leaf literally to B,
w restricts literally to z i.

Intended for a family z defined everywhere, with every member a tame solution;
in UH we reduce to this by changing z on an ultrafilter-null set.


### `Trivializes`

 The gauge g on D, near (.miss, K), identifies it with
its limit bundle. On the boundary g restricted to each finite leaf
is v i up to a fixed post-multiplier (composed *after* it). 

### `RelativeGaugeLimit`

 A fixed-bundle limit after gauges near K, with a prescribed restriction
to the boundary relative to the given local gauges. 
