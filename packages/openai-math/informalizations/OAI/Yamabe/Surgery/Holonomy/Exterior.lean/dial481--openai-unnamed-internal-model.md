---
{
  "module": "OAI/Yamabe/Surgery/Holonomy/Exterior.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Exterior.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Exterior.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Positive-inclusion hypotheses for the exterior

These suffice for all hexagon-frame bookkeeping. In particular we don't
need to characterize the corner points remaining in the exterior.


### `ExteriorFacts.inside`

 Includes block interiors. 

### `ExteriorFacts.fst`

 Includes all open faces, except on arc seams.
      For seam 9 (first-factor cuff), only require bases away from edge 0.
      For seam 0 use the other side instead (`snd`). 

### `ExteriorFacts.snd`

 Face 3 (second-factor cuff), away from edge 0. 
