---
{
  "module": "OAI/Yamabe/TorusCap/Flux/Estimate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Estimate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Estimate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Extracting the sector estimates by reweighting

Deduction of the individual flux estimates (at end of file) from the main
comparison argument in `Total`.



## Sector reweighting

The boundary Hessian splits into gauge nodes and spinor sector. Two useful
reweightings on *centered* traces:

* amplify the spinor by a fixed scalar, keeping gauge nodes as is;
* isolate a single gauge node, killing spinors.

This file develops the linear operators and the corresponding affine maps
on full traces, and proves compatibility with the spectral projectors.


 Reweighting preserves the boundary predicates. 


## Individual flux inequalities from total-flux inequalities

For a target loss parameter, it suffices to apply the total-flux estimate
to finitely many fixed reweightings: amplification of the spinor gives
the spin inequality with adjusted factor, and projections give the
individual node inequalities.


### `extract`

 Uniform extraction from comparisons, required only on inputs
reweighted into a given small ball. 

 Flux estimates for exterior tests and transmission on the hexagonal torus. 

### `good_supported`

 Exterior flux control near the axial reference,
uniform on compact sets through soft dimension jumps. 

### `good_transmission`

 Flux control near a nonresonant axial reference,
uniform through the full transmission homotopy. 
