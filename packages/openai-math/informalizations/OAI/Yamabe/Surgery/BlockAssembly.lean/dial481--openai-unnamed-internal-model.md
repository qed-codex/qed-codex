---
{
  "module": "OAI/Yamabe/Surgery/BlockAssembly.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockAssembly.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockAssembly.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Smooth descent through a StarGlue closed gluing. 

### `desc`

 If the gluing generators are smooth germs, our smooth manifold
structure follows immediately from atlas descent. Indeed, the local deck
transformations needed by the descent criterion are obtained by transfer. 


# Constructing the smooth quotient

Apply StarGlue topology theorem to the certified gluing; lift to
smooth structure by the descent criterion.


### `blockManifold`

 Smooth manifold obtained by the closed-block identifications. 

### `blockMap`

 Closed block projection, extended to the ambient manifold. 
