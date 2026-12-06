---
{
  "module": "OAI/Yamabe/Surgery/DiscreteConnection/SimpleConnectivity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/DiscreteConnection/SimpleConnectivity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/DiscreteConnection/SimpleConnectivity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Detecting simple connectivity by flat connections

Construct the flat connection of the universal cover, in terms of path
classes. Local parallel transport is unambiguous on simply connected opens.
If such a connection admits a global section, any two paths with the same
endpoints are homotopic.


### `wt`

 Path weight in (opposite) fundamental group; faithful by definition. 
