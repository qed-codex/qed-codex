---
{
  "module": "OAI/Computability/VPVNP/CompressorFlowFootprint.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorFlowFootprint.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorFlowFootprint.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Event support of the private compressor computations

An accepting flow with an empty choice tape fixes its entire event list.
A flow containing only register operations and control transfers accesses
no external cells, including when its finite execution takes loop branches.


### `privateOp`

 Test whether an instruction avoids external memory reads and writes. 

### `privateOnly`

 Recursively check that every instruction in a flow avoids external memory reads and writes. 
