---
{
  "module": "OAI/Yamabe/Manifolds/Solder/OrientedFrames.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Solder/OrientedFrames.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Solder/OrientedFrames.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Initial oriented solder bundle in dimension four. The bundle
can be constructed around any field of pointwise oriented isometries.
We choose local smooth coframes, normalized to agree with that field at
the centers. Their discrepancy with the field provides raw SO(4)
bundle frames. By construction the field is smooth in the bundle.
Comparing again with the same coframes then proves bundle regularity.


### `exists_local`

 Local coframe through an oriented isometry, in any dimension. 
