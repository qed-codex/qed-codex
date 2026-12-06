---
{
  "module": "OAI/Yamabe/TorusCap/ChamberDegree/Constancy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/Constancy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/Constancy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Flag degree over a closed chamber

Along the closed chamber, the affine flag row spaces in fixed boundary gauge vary,
with linear parts represented by a continuous family of projectors (same kernel). We
identify targets locally by composing projections and apply homotopy invariance.


### `exists_equiv`

 If projectors are nearby, the second linear row is CLE-equivalent to its projector
post-composed with the first linear row. Thus targets can be identified locally. 

### `const_of_paths`

 Reduce constancy over a chamber to paths on which an operator varies by less than 1. 

### `FamilyOfRows`


A family of equivariant boundary tests, with targets allowed to vary. Continuity is
specified via continuous projectors representing the linear boundary rows. The guard in
parameter × configuration space determines the counted zeros K t.


### `fixed`

 Fix the target on a local patch centered at c. The row for t is recovered up to
equivariant target CLE, but we don't need any continuity assertion on this recovery
(there isn't explicit topology on the varying targets). 

### `constant`

 A walk transports definedness and absolute degree along the parameter space. 

### `flagDegree_const`

 Absolute flag degree, including definedness, is constant over each closed chamber. 
