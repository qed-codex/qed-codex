---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CuttingGerm.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingGerm.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingGerm.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Triangular jump identities

Germ calculations for Sobolev maps on two sides of a cylinder. We use matching
of jets through a variable order; this way, even for the nonlinear terms at high
derivative orders we never have to take products of low-regularity sections.


### `Evolution`

 Evolution form of a residual g with normal symbol p. 

### `Evolution.jump`

 Given matching through k, residual jump at k reads the jump of the field
at k+1 via the normal symbol. 

### `Velocity`

 Normal part of the linearized gauge equation with bracket B. 

### `Transport`

 Normal gauge equation in a faithful matrix representation. 
