---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/TubeParametrization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeParametrization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeParametrization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Arc torus annulus times the seam-crossing cylinder; fixed model and parameters for
the arc torus near the X band. Angle order matches A/B branch conventions.


### `Coord`

 Arc torus tube coordinates `((p, t), (u, θ))`. `p, t` are area and angle coordinates
near the arc. `u, θ` are momentum and angle in the strip. 

### `ChartDomain`

 Arc torus coordinates per ear, using the signed EAR-local parameter `p` and
parameter length `s` in the first pair. 

### `axis`

 The arc torus. 

### `tubeDomain`

 Arc torus tube box. 

### `closedTubeDomain`

 Closure counterpart for belts. 

### `toTubeCoordinates`

 Chart domain branch to arc cylinder; wraps ear parameter in the second branch. 
