---
{
  "module": "OAI/Yamabe/Gauge/PairEmbedding.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/PairEmbedding.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/PairEmbedding.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Embeddings of Fredholm pairs

We show the following properties.

* A pair of compatible augmentations gives quasi-isomorphic operators
  (`CompatibleRows.inj`, `CompatibleRows.surj`).
* Such augmentations form an affine space.
* They exist, geometrically and continuously, given just a splitting of the
  gauge inclusion.


### `Embedding`

 Acyclic extension, with a choice of splitting in gauge. 

 ## Compatible augmentation 

### `CompatibleRows`

 Compatible rows on both sides. 

 ## Building compatible rows 

### `rowCoordinates`

 Convenient coordinates on extra gauge. 

### `pullbackRow`

 Pull row onto smaller problem. 

### `adjustedRow`

 Adjust row on larger problem. Keeps p component, sets r L component. 

 ## Transport along isomorphisms 

### `Step`

 Naturality square. 
