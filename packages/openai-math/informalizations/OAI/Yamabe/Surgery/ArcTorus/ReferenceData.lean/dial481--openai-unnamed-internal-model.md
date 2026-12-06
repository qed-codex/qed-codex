---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/ReferenceData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/ReferenceData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/ReferenceData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Geometry after surgery on the arc torus. The uniform bounds are used to construct the reference
geometry for localization.


### `InitialReference`

 We use the same parameters as `BlockGeometry.UniformBounds`.
Additionally `r` is the certified exceptional corner size (there called radius).


### `InitialReference.geometry`

 Family, parametrized by threshold D. 

### `InitialReference.ι`

 Cut-wall bijection, independent of threshold D.
  This is NOT the punctured marking `op.mark`. 
