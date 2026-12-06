---
{
  "module": "OAI/Yamabe/TorusCap/Cigar/KernelIdentities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelIdentities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelIdentities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linear transmission on a cap sector

Implementation of `sector_bvp`.

## The incoming full polarisation

For each axial parameter, choose full positive projection including transverse soft
modes. Its complement takes the remaining soft modes. Tangential trace maps each onto
the corresponding physical incoming space, up to soft; for the positive projection the
map is exactly bijective onto cigar incoming traces.


### `incomingProjector`

 Positive, including soft Z. 

### `complementProjector`

 Complement. 

 Lift incoming data. 

### `iR`

 Lift cigar incoming data to full positive with Z. 

 ## Convert fields and traces 

### `trD'`

 Traces in Bochner coordinates. 

### `packs`

 Both operator and traces of variations convert via the packing isomorphisms. 

### `Intertwines`

 Intertwining the order-zero multiplier to check compact-remainder conditions
in spectral coordinates rather than bundle packing coordinates. 

 ## Dirac transmission gives primal and adjoint criteria 

 ## Assemble the two conclusions 
