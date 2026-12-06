---
{
  "module": "OAI/Yamabe/Surgery/BlockPoint/SeamStep.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/SeamStep.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/SeamStep.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth seam transitions and their affine corner germ

Near a gluing face (normal momentum p = 0), verify that the ambient gluing
formulas give mutually inverse diffeomorphism germs, using shear identities and cuff
geometry of the pants. Restriction to the face preserves its strata.

Near a corner, the transverse collar shear has affine Hamiltonian, and the
rotation corrections of the pants symmetry are simply constant translations.
Consequently the gluing formula in corner coordinates is locally affine
(`Sector.turn`). We do not need a single neighborhood size in this result.


 The shear hypotheses follow from hyperbolic Fermi charts.
No global choice of lift of alpha is required. 

 On the face (normal momentum zero), depth preservation gives
preservation of the corresponding core and single strata. 

 ### The corner germ

Apply the shear-collar formula and thin-collar rotation identity.
A cuff shift only occurs with negative sign, so the minus-sign
factor from mirroring passes unchanged through that shift. 
