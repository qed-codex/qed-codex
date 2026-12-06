---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/PitchProperties.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/PitchProperties.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/PitchProperties.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Scheduling the toric ramps through the homotopy

Each corner has two seam ramps, indexed by its rays. The bounds below record the
spacing information including mandated separation of the mixed-torsion
region from the moving depth threshold `D`. Coordinates `y` are transverse
cusp momenta; pitches `w D y` are smooth on all of ℝ for convenience in
extension through shear maps near edge squares.

This follows the companion paper’s use of pins with transverse,
logarithmically scheduled widths, but the schedules themselves are different.
Here the width only decreases going deeper (positive transverse momentum
decreasing), eventually reaching the central scale, approximately depth `S`.
Ordinary ramps are set up to start near transverse depth 1; throughout
the changing region the width stays much narrower than the transverse scale,
as needed for small relative shears. A
special (unsheared) ramp waits until transverse depth just past `.6*S`
(to leave band room); it can be wider than the transverse scale, and this
is paired with deep pace on the other ray.

In depth-depth coordinates (transverse depth `t`, width depth `d`), scheduling
amounts to drawing a smooth graph `d(t)` of bounded nonnegative slope, between
prescribed eventually constant ends. Crucially the graph is *horizontal* in
the strip `|t+d-D| < .00001` so that a speed alarm always has product-depth
slack. It moves smoothly with `D`. See Graph for the elementary construction.
Choose transfers this to momentum coordinates and proves existence.
Rectangle packages scale comparisons at alarms in a form for localization.


### `seamPitch`

 Choose a schedule (available for sufficiently large scales). 

### `TransitionConditions`

 The scheduling results hold simultaneously for all seams. 
