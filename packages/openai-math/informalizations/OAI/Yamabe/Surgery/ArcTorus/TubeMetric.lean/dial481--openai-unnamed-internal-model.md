---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/TubeMetric.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeMetric.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeMetric.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Identification of the metric on the arc tube. Pull the claimed equality
through the parametrization toTubeCoordinates on each half; sufficient as that is
a local diffeomorphism. Use the commutative diagram

    chart domain --toTubeCoordinates--> Coord
     |                 |
    trunk             tube
     |                 |
     v                 v
     collar product ---> Block --> blockManifold

on a neighborhood of each computation point. Along the bottom we know
the geometry by descent from blockManifold followed by PostBand. This leaves a
direct product computation in Fermi charts.


### `PostBand.model`

 On the tube, the descended calibration agrees with the model of the twist. 
