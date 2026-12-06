---
{
  "module": "OAI/Yamabe/Localization/ClosedPathConditions.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ClosedPathConditions.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/ClosedPathConditions.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Interfaces for *closed* equation paths.

* `PathConditions` is an equation homotopy endowed with a guard specifying an
  island in the parameterized moduli space, for each combined structure
  of target charge. At the *end*, guard is automatic on solutions; in the
  interior we don't claim compactness of unguarded solutions.
* `EndpointConditions` is a predicate on an equation, asserting that for each combined
  structure of target charge the full unrestricted moduli space is an
  island, and that there are no solutions in lower charges on the grid.


### `PathConditions`

 A guard-protected path ending at the surgery equation `q`. 

### `EndpointConditions`

 Predicate required of a terminal equation before computing degree. 
