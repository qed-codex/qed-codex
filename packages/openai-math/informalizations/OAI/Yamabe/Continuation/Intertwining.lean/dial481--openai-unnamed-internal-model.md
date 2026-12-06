---
{
  "module": "OAI/Yamabe/Continuation/Intertwining.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/Intertwining.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/Intertwining.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Data for intertwining

The transport data consists of vertex values and edge values. Two transport data fit (up to some tolerance)
when related by a single system of changes of frame.


### `TransportValues`

 Data produced from a configuration. 

### `IsometricActionData`

 Data for comparing transport data: convex charts, permitted changes of frame, action on vertex values. 

### `IntertwinesWithin`

 Test for matching data on a pair. 

### `exists_regular_intertwinesWithin`

 At cost zero there is a single regular intertwiner working a.e., if the intertwining
condition based at any convex chart point gives regular local versions. 

### `eventually_intertwinesWithin`

 Uniform matching for families on compact sets of testing pairs. 
