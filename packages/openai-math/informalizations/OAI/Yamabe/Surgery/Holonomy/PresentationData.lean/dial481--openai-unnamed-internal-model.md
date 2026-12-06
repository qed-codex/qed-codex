---
{
  "module": "OAI/Yamabe/Surgery/Holonomy/PresentationData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/PresentationData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/PresentationData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Hexagon frame path presentation

This is the horizontal-section data used to verify all exterior word relations.
* `cc` lives on a corner sector, with BOTH angular coordinates lifted.
* `cf` lives on a lifted cuff chart times a front hexagon;
  `fc`, in the other order.
These frames parallelize the exterior flat local system, transforming under
periods by the cuff weights. They agree at front angles. And across a seam,
in the collar of a corner, a specific constant transition relates the two `cc`s.

See `OAI.Yamabe.Surgery.Holonomy.Presentation` for existence.


 ## Domains and coordinates 

### `strip`

 Cuff momentum/angle valid inside a block. 

### `arrival`

 Lifted coordinates on the target face; source coordinates
`((0,a), q,b)`, with q sufficiently small. 

 ## PathRelations 
