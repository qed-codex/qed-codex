---
{
  "module": "OAI/Computability/VPVNP/PairRefreshHookPath.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshHookPath.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshHookPath.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exact native action of one selected refresh row

The successful action is fixed by the frozen level, the parsed old half and
the incoming upper scratch. The proof follows the physical role from its entry
to the common DFS continuation. A failed local action excludes a return for
every continuation and fuel.


### `short_path`

 At this frozen row, a missing child half rejects before the map starts. 
