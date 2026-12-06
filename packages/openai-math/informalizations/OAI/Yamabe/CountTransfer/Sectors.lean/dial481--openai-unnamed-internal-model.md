---
{
  "module": "OAI/Yamabe/CountTransfer/Sectors.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Sectors.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Sectors.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sector representatives at target charge

The data `e` for an exterior sector are a combined bundle over the exterior,
equipped with a framing across the seam tube. We only need the sectors at the
target relative charge; relative charge uses the exterior orientation and the
standard hexagonal collar framing. This file introduces `Sector`, this
admissibility predicate, for use at a fixed surgery stage.

Analogously closed data `B` (combined bundle) and `v` (cap trivialization) are
a `Mark` if globally admissible and smooth, regardless of any exterior sector.


### `Sector`

 Valid exterior sector. 

### `Mark`

 Valid marking on a closed combined structure at target charge. 
