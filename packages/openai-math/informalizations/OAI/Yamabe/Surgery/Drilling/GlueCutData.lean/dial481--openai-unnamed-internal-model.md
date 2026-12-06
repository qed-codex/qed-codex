---
{
  "module": "OAI/Yamabe/Surgery/Drilling/GlueCutData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/GlueCutData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/GlueCutData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Cut-and-paste identifications, at the level of sets, charts and smooth maps.


### `twist_cyl`

 In marked coordinates the twist becomes the identity. 

 ## Rescaling 

 ## Torus cap cuts 

### `cap`

 The drum of radius one in an adapted chart. 

### `cutTube`

 The two-sided tube through an adapted chart. 

 ## The two cuts correspond 

### `changed`

 Chart on the new side of the surgery (`f` marks a done surgery).
The two drums match set-theoretically and the tubes match exactly.
`f` is a local diffeomorphism off the old drum interior, so the
exterior gluing can be transported from the old to the new side. 

 ## Local diffeomorphisms 

### `scale_done`

 Done data are unaffected by rescaling the charts to any (sufficiently small) `k`. 

 ## Tube and right inclusion 
