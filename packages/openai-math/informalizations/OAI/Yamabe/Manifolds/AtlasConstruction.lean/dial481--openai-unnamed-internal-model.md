---
{
  "module": "OAI/Yamabe/Manifolds/AtlasConstruction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasConstruction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasConstruction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Constructing manifolds from atlases

`BasedAtlas.space`, `.model`: the manifold given by a chart choice per point.
`SmoothAtlas.space`, `.model`: given by a covering atlas.


 ## Smooth charts 

 ## The model associated to a patch assignment 

### `modelPatches`

 The model given by a choice of patches per point, atop an existing space. 

 ## Refining charts by postcomposition 

### `Topological.trans_mem`

 The refined target is relatively open when the original target is open. 

 ## Patches of a model 

 ## The space and model associated to an atlas 

### `space`

 Space associated to a based atlas. 

### `ok_of_fits`

 Compatible patches are smooth. 
