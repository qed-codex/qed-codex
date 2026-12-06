---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/UniformRestoration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/UniformRestoration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/UniformRestoration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The arc band restored

## Overlay of the restoration collars

On both sides of each join, use the slow collar recipe in join
coordinates. We verify that this gives ambient germs on the whole
closed block. We also extract the new band formula for the arc twist.


 ### Charts 

### `strip_iff`

 Read a product in either strip or pants coordinates. 

 ### Extension of the old band formula 

 ### The overlay 

### `overlay_germ`

 Even at points on the boundary of the zone the pulled-back calibration
agrees as an ambient germ. 

 ### Reading off the restored band 


## Transfer of block geometry

The new recipe still provides the block package: transition identities,
bounds, and control of the high-torsion points. In particular, absent
a ramp box we only incur tiny torsion.


 ### The transition 

### `ScaleBounds.step_outside`

 There is also no support on the target if the source is untouched. 

 ### Touched points 

 ### Untouched points 

### `ScaleBounds.safe`

 Ramps are positioned to the side of this modification. 

 ### Reassembly 

 ## Conclusion 
