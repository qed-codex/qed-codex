---
{
  "module": "OAI/Computability/VPVNP/CompressorRefreshSelectorLogs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshSelectorLogs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshSelectorLogs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exact preparation, selector and suffix reports of the refresh calendar

Split the actual native source at its term ordinal. The prefix is the
preparation reported by the graph builder. The selector consumes the
canonical worker tapes. Every other stage reads an empty choice tape.


### `afterTerm`

 Native stages strictly following the chosen refresh term. 

### `side_quiet`

 All chronological calls of either side of the selector are deterministic. 

### `split_logs`

 The exact split of the reports simultaneously retains the real native
stage proofs and the graph builder's preparation/term/suffix memory interfaces. 
