---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/CenterIdentities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterIdentities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/CenterIdentities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The corner centers

This file proves `exists_center`. Construction takes place at unit common scale.
On the `y`-large end, the geometry of the exterior layer is exactly the
frozen-width shear tail with full Hessian correction. Thus we can import
metric bounds on both exterior ends from the ray field estimates. On the
bounded junction we use convexity and compactness. Finally, passing between
length units is just linear change of coordinates and preserves `P`, `Q`,
weight, etc.


 Restoring the common length unit is linear pullback. 

### `exists_center`

 Existence of compatible center data, using a regularized max of potentials. 
