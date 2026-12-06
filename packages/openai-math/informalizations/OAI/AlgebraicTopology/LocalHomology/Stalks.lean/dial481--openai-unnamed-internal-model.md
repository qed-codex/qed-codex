---
{
  "module": "OAI/AlgebraicTopology/LocalHomology/Stalks.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/LocalHomology/Stalks.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/LocalHomology/Stalks.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local homology of compact sets in and above the top degree

At a single chart, first for the finite union of convex compact images. Only
use relative point/fiber comparison, not blanket triangulations. Shrink
compact sets within an open where relation makes sense before gluing.


### `DetectsBoundaries`

 each class can be stalk tested in top & higher degrees independently for each compact. 

### `detects_compact`

 proof of stalk separation. 
