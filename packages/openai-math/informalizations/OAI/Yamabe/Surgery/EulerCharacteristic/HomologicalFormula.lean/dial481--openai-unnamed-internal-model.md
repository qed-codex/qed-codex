---
{
  "module": "OAI/Yamabe/Surgery/EulerCharacteristic/HomologicalFormula.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/HomologicalFormula.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/HomologicalFormula.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Euler valuation agrees with singular homology on a compact space

Computes χ of one disk attachment via Mayer–Vietoris on the open cell and
the punctured space. Uses the Euler characteristic of singular chains.


 ## Retracting a punctured attachment

A closed cell contributes its open cell homeomorphically. When attached to a closed set
and punctured at center, the union deformation retracts radially onto the closed set.


### `descend`

 Descent of continuity on any subset of a pushout of compact and closed spaces. 

### `retract`

 Removing the center of the cell recovers the homotopy type of the pre-attachment space. 

 ## The Mayer–Vietoris computation 

### `puncture`

 Puncturing a cell at any point. 

### `attach`

 MV on the open cell plus the punctured union; their intersection is
just the punctured cell. 

### `EulerValuation.add`

 Interpreting the attachment certificate relative to the starting stage. 
