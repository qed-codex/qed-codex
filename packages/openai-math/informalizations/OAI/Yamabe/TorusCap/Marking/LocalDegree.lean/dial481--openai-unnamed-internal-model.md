---
{
  "module": "OAI/Yamabe/TorusCap/Marking/LocalDegree.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/LocalDegree.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/LocalDegree.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Islands selected by marking

* The cut on gauges requiring null homotopy at the cap is an open subgroup.
* For island compactness, we can use a full-gauge limit and correct back
  to this subgroup. The key input (from Label) is control of cap windings,
  using the holonomy window hypothesis.


### `reset`

 If a marked sequence has a limit in some gauge, satisfying the window condition,
then adjusting by one fixed gauge, the limit is marked
and the sequence only uses cutoff gauges. 

### `islandOn_marked`

 Over full-gauge islands satisfying the holonomy window hypothesis,
the marked selection is an island modulo the restricted gauge group. 
