---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafNodeCacheProgramNative.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafNodeCacheProgramNative.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/LeafNodeCacheProgramNative.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `command_eval`

 The fixed global staging program modifies only registers below 16 and
exactly the advertised cache tapes. Its private pocket is empty on return. 

### `cleanup_eval`

 Exit cleanup has an actual trace and retains every tape outside the cache
bank, including all masters, the source block and the private pocket. 
