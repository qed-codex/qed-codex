---
{
  "module": "OAI/AlgebraicTopology/ChartEngulfing/SingleCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/ChartEngulfing/SingleCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/ChartEngulfing/SingleCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# One-core simplification of puncture recognition

It suffices to engulf a **single specified** compact set: the outside of *any one*
chart neighborhood of the puncture, not all compacta. No regularity at boundary
of either cell. Thus for instance one could take as core the compact manifold
outside a much smaller chart. No uniform Freedman recognition asserted here.


### `single_core_suffices`

 One open cell `f` away from the puncture `e 0`, provided it covers the outside of
`e`, is enough. Push its whole deficiency toward the puncture by ambient homeomorphism.
Yields all the charts needed for Brown Sphere. 

### `sphere_iff_single_core`

 For any chosen chart centered at any point in a compact Hausdorff second countable
space, homeomorphic to `S⁴` iff a *single* additional open 4-cell missing that point
suffices for a cover. 
