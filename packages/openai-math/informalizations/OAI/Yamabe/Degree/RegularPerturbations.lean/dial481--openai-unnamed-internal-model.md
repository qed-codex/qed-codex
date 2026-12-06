---
{
  "module": "OAI/Yamabe/Degree/RegularPerturbations.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/RegularPerturbations.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/RegularPerturbations.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Equivariant Sard

At jointly transverse parameters, apply the sliced version. Saturate the
resulting neighborhood and use upper compactness to return to the quotient.


### `regular_of_act`

 Transfer regularity from one gauge representative. 

### `local_param`

 Return from the sliced local regularity theorem to a theorem in an
orbit-space neighborhood. Shrink to product neighborhoods and use that,
by the slice theorem, all nearby orbits have representatives on the chosen
slice. Equivariance near the given parameter and extra-variable values can
then transfer regularity. 

### `around_upper`

 Upper compactness local-to-global principle. Near each orbit we have a
property for `L`-eventually all parameters. A priori the good set of parameters
depends on the orbit; we use finitely many neighborhoods. 

### `transverse_param`

 Extra unknowns `S`, e.g. time, are acted on trivially. 
