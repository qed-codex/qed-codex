---
{
  "module": "OAI/Computability/VPVNP/PairSimulationTerminalRootGatherReads.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationTerminalRootGatherReads.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationTerminalRootGatherReads.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # External read addresses of the terminal endpoint gather 

### `Layout.Readable`

 Allowed external addresses for this vertex's incoming-edge lookup, outgoing
edge metadata and shared bit intervals. The incoming lookup precedes the width
and prefix reads, so those two bounds depend on the actual entry memory. 

### `arc_reads`

 The bit-copy loop reads exactly within the chosen source interval. 
