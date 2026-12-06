---
{
  "module": "OAI/Yamabe/Localization/CollarGluingStitch.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CollarGluingStitch.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/CollarGluingStitch.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Cutting off a gauge near a set where it's the identity

In the gauge smoothing argument we are in a trivialization near the boundary.
We extend an initially local Dirichlet gauge to a global one with a cutoff
in exponential coordinates within the trivialization. It matters that we
preserve both low regularity (through the boundary) and high regularity
(away from the boundary).



# Stitching interior and collar gauges

First-derivative lemma for `smooth_pair`. Assume a configuration becomes
smooth after gauging near the boundary, and after a global gauge becomes
smooth inside. Both gauges are C¹ and fix the boundary.

Then we can stitch to a global C¹ gauge after which it's smooth everywhere.


### `compose_on`

 On an open set we use ordinary (not Within) gauge action. 

### `overlap`

 On the interior in the collar, the transition between our gauges
is smooth by regularity of transporters. 

### `stitch`

 Stitch gauges, cutting off their transition within a collar frame.

K is the boundary (or any closed set, given smoothness off K).

