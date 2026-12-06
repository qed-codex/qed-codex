---
{
  "module": "OAI/Computability/VPVNP/PairSimulationLeafSourcePrelude.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationLeafSourcePrelude.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationLeafSourcePrelude.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Staging the leaf address, full header, and private cache pointer 

### `prelude`

 Five native instructions initializing the site, header and cache-read registers. 

### `Wiring`

 Register disjointness needed to read each input before it can be overwritten. 

### `prepBank`

 Register file after the five scalar-reader initialization instructions. 
