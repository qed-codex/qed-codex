---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/Manifold.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/Manifold.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/Manifold.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The first torus surgery replaces a tubular neighborhood of the arc torus in the glued blocks. 


# Manifold after arc surgery

We perform the arc-torus filling before any calibration.
This module gives the underlying smooth manifold `arcFilling`.
In the notation of the companion manuscript, this is `X(2,0,1)`:
we won't need any gauge theory on `blockManifold`.

Topology only. `arcFilling` is fixed, including its punctured marking from `blockManifold`
and its exceptional-corner chart. Geometric constructions on `arcFilling`
(use `OAI.Yamabe.Surgery.ArcTorus.ReferenceData`) will have additional variable parameters.


### `surgery`

 Clutching operation for the tube of fixed radius in blockManifold. 

### `operation`

 The surgery, with punctured marking `op.mark`. 

### `arcFilling`

 Manifold X(2,0,1). 

### `cornerWidth`

 Width allowed for transporting the exceptional chart to arcFilling. 

### `exceptional_disjoint`

 Separation in blockManifold between the exceptional chart and the arc tube. 

### `arcFillingChart`

 The exceptional chart transported to arcFilling. 
