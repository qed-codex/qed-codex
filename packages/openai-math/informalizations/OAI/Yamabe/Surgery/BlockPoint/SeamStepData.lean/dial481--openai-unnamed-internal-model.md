---
{
  "module": "OAI/Yamabe/Surgery/BlockPoint/SeamStepData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/SeamStepData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/SeamStepData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Seam transitions: definitions

Smooth ambient gluing across the six seams.

On crossing the seam from first-factor to second-factor side we:

1. shear the normal angle by `e.alpha` of the transverse point x,
   compensating symplectically by Hamiltonian flow in x;
2. negate the normal momentum, multiply its angle by minus the sign,
   simultaneously applying a pants symmetry of the matching sign;
3. rotate the transverse collars by the marking corrections.

We write all formulas in ambient open neighborhoods. E.g. the normal
momentum p takes either sign, though a closed block has p ≥ 0.


### `mirror`

 Normal momentum and angle part of the seam symmetry. 

### `seam`

 Formula in face collar coordinates. Germ near p = 0. 

### `step`

 Transition map on ambient blocks. Germ along `firstFace e`. 

### `stepInv`

 Inverse transition. Germ along `secondFace e.dst`. 
