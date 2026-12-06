---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AssemblyFlat.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyFlat.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyFlat.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Drilling preserves the marker bounds

If we modify a fully calibrated geometry inside a disk, retaining
the metric on the residual calibrated region, the ramp-free energy
marker criteria transfer with loss in slack. The costs are a calibrated
volume loss in the reference metric, the dirty activation zone
(reference volume), and the squared negative part of scalar curvature
in the new metric.



## Integral bookkeeping for drilling

The drilled and reference measures agree on an open set Ω that
contains everything off the modified disk D.

We control:
* calibrated mass after activation, losing at most the *reference*
  volume of D;
* dark marker: retain the old marker off D, charge a unit on the
  activated disk where still using calibration, and charge the scalar
  curvature cost on the rest of the disk.


### `mass_bookkeeping`

 Calibrated mass for a cutoff supported inside Ω and full off D. 

### `marker_bookkeeping`

 Construct a new marker controlled in integral. 


## Transfer


### `TransitionBounds`

 Modify in D, retaining metric on the residual calibration. 
