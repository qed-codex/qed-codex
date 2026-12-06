---
{
  "module": "OAI/Yamabe/Surgery/Hardy/TransferGeometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/TransferGeometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/TransferGeometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Setting for sign and volume transfer

The geometric hypotheses at fixed choices of parameters, and first
consequences of the shape of the slit allowed in the hypotheses.
We use the interior pants measure for propagation.


 ## The interior pants measure 

### `ae_avoid`

 The slit height restriction only loses a null set. 

### `width_le_band`

 Positive mass available for the safe transverse variable. 

 ## TransferGeometry 

### `inc`

 Inclusion in slit-adapted order: the slit lies over a depth level of
the *second* pants in this order. 

### `TransferGeometry`

 Fixed geometric hypotheses. `r` is small enough that the exception
estimate applies and the seam steps are affine in cuff coordinates.
`A` dominates the bridge constants. 

### `safe`

 Product slices that miss the slit. 
