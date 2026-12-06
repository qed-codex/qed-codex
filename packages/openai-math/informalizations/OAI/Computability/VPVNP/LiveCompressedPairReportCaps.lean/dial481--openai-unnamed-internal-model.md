---
{
  "module": "OAI/Computability/VPVNP/LiveCompressedPairReportCaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveCompressedPairReportCaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveCompressedPairReportCaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Burst and private-clock bounds on the complete native compressed pair

The bootstrap, online calendar, and terminal worker report streams below
are the three consecutive stages of the actual fixed pair instruction
table. We charge the controller's phase and cursor writes on terminal
returns, the six online pointer reads, and both enclosing tag switches.


### `terminalWorkers`

 The terminal controller adds the phase reads and exit writes to each worker report. 

### `cursor_run_caps`

 The physical report stream consumed by the enclosing live row has
exactly the two resource bounds of a first-half `PairCall`. Its private
clock is bounded on the same reports. 

### `integer_cost_share`

 Convert the little-o estimates of the cursor geometry to the integer
charges of the two finite traversals. 
