---
{
  "module": "OAI/Yamabe/Clutching/RelativeCharge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/RelativeCharge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/RelativeCharge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Relative charge


### `seamConn`

 Gauge connection on seam in restricted tube frame. 

### `relativeCharge`

 Chern-Weil charge with Chern-Simons boundary correction in tube frame.
Independent of connection; see `MarkedFillings.relativeCharge_formula`. The sign uses Stokes
with positive tube time first (outward normal first for `Side.neg`). 
