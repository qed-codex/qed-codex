---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/TwistTransfer.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TwistTransfer.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TwistTransfer.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Transport a signed calibration across arc torus surgery by filling a thin strip. 


## Strip data

Timing and zones of the modification. The wall is at height v.
The patch on which the geometry is modified lies strictly within
the plateau zone. It ends precisely at v; the jump doesn't move
any point of the patch (including points on the wall).



## Discontinuous matching

`Match.t` is the new tube `j ∘ e ∘ twist`. `Match.i` is the modified
bijection ι.


 ## Geometry in the new tube 

### `Fill`

 Replacement geometry on the strip. 

### `model`

 Recipe. 

 Small torsion 

 ## Gluing 

 First glue pointwise data. 

 The patch agreement extends to the larger band. 

 Patch estimates. 

 ## Result 
