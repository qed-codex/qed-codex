---
{
  "module": "OAI/Yamabe/TorusCap/Marking/ReferenceSmooth.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/ReferenceSmooth.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/ReferenceSmooth.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Component tests for spaces of maps to the gauge group.

It suffices to evaluate the maps; to know density of smooth maps;
and to include smooth families. We use the smooth homotopy theorem
of the HasSmoothBumps library on a dense subspace.


### `component_iff`

 Detecting membership in the component of 1 in a mapping space.

We have a more regular dense subspace; nullhomotopies of its
elements can be realized by paths in the space.


### `gauge_component_iff`

 Apply the mapping space criterion to gauge group-valued maps. 

### `comb_component_iff`

 Same, for spin gauge group-valued gauges. 
