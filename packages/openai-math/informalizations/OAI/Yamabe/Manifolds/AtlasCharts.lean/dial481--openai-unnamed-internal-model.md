---
{
  "module": "OAI/Yamabe/Manifolds/AtlasCharts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasCharts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasCharts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Atlases

A chart (`Patch X Y`) identifies an open set in `X` with a subset of `Y`.
We use charts to construct manifolds (without parameters; with possibly
rough boundaries).

* `p : Patch X Y`: raw data of source, forward, backward map.
* `p.Topological`: a homeomorphism onto image.
* `p.Compatible n`: also, smooth both ways.
* `p.Fits n q`: transition from `p` to `q` smooth.
* `BasedAtlas n (c : X → Patch X E)`: atlas based by a chart choice
  for each point. The model space `E` is a normed space.
* `SmoothAtlas n (A : Set (Patch X E))`: atlas with charts in `A`.

See `OAI.Yamabe.Manifolds.AtlasConstruction` for construction of the manifold structure.


### `Patch`

 Raw chart data: source set and maps both directions. Target set derived. 

### `overlap`

 Domain of transition. 

### `Topological`

 A topological chart: identifies open source with image. 

### `Compatible`

 A smooth chart between spaces. 

### `Regular`

 A regular topological chart into a normed space: its image has
unique derivative and dense interior. 

### `Fits`

 One-direction compatibility: transition from `p` to `q` smooth. 

### `BasedAtlas`

 Atlas via a chart assigned to each point. 

### `SmoothAtlas`

 Atlas via a covering set of compatible charts. 

 ### Topological chart API 

### `restr`

 Change source by intersection (typically with an open set). 

### `trans`

 Compose charts. 
