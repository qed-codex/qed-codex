---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AssemblyEstimates.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyEstimates.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyEstimates.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Patching costs

Bound the patched activation gradient and control scalar curvature
on the drill disk, proving HybridGeometry.Bound. For terminal calibration on the
undrilled reference, transfer the global inequalities to the drilled
variant (with a small increase in slack).



## Moving scalar curvature and integrals through the cap chart


### `Models`

 Chart equals the given model metrically. 


## Cost of activation

Derivative bound using the flat horizontal block of the metric in the
activation annulus.


### `gradientCost`

 Universal gradient cost. It suffices that on the relevant
annulus the prescribed frame dominate the horizontal difference. 

### `horizontal`

 Horizontal bound in radial flat coordinates, independent of
the vertical frame. 


## Paying the costs


### `flat_budget`

 VanishingTransitionMarker-survival estimate. 
