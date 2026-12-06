---
{
  "module": "OAI/Yamabe/Gauge/LowerOrder.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/LowerOrder.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/LowerOrder.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Lower-order part of monopole map

The difference of the nonlinear equation from a linear principal part. This maps
Sobolev spaces of order `m` to the _same_ order. Importantly the principal part is
always computed on deviations from the canonical reference configuration (as in
`configuration`), but is twisted by an arbitrary auxiliary connection `A` (usually smooth).


### `lowerOrder`

 Lower-order part of the monopole map, on raw deviations from the reference configuration. 

### `sobolevLowerOrder`

 Lower-order part of the monopole map, on Sobolev spaces. 
