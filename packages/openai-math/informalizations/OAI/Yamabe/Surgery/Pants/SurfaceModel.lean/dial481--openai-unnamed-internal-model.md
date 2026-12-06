---
{
  "module": "OAI/Yamabe/Surgery/Pants/SurfaceModel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/SurfaceModel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/SurfaceModel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The smooth model on pants

This file only sets up data for the smooth structure. Base coordinates at
`a` in pants are via the inverse of a panel chart; pick a side containing
`a` when it lies on both sides. The panel extends to an open neighbourhood
of its entire side by reflection.

See `OAI.Yamabe.Surgery.Pants.Surface` for theorems, in particular that both panel charts
are local diffeomorphisms on their extended domains.


### `pick`

 A side containing `a`. 

### `unpanel`

 Inverse chart on the open set `panel b '' W`. 
