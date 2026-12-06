---
{
  "module": "OAI/Computability/VPVNP/CompressorRecordIncidenceLayout.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRecordIncidenceLayout.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRecordIncidenceLayout.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Shared incidence columns between compressor levels

The same slot numbering serves cursor, shrink and refresh states. This module records the
three actual columns independently of the three base columns. A packed six-column layout
assigns each cell a distinct address for the entire state, including at every parallel slot.


### `ActualColumns`

 The three actual columns use the common state-relative slot numbering. 

### `column`

 Base forward, base inverse, displacement, actual forward, actual inverse and width. 

### `baseOrder`

 Canonical base and actual slot orders as finite equivalences. 

### `actualOrder`

 Number actual slots in base-vertex, lane, then local-port order, with the local port
varying fastest. 

### `Layout`

 Column addresses are disjoint through the last actual slot, and all slot IDs fit. 
