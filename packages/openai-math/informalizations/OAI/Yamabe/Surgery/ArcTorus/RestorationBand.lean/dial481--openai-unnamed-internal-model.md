---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/RestorationBand.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationBand.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/RestorationBand.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Arc torus band specifications

`PreBand` from M raw geometry: products on X band, including across join cuffs.
`PostBand` for surgery: exact geodesic transverse on plateau.


### `xMap`

 X-side face coordinates, X first. 

### `BandConditions`

 Product formulas on the X band. The join-corner cutoff `δ` is
a convenience: typical formula near `p = 0` comes from T, while
near a fixed positive transverse momentum it comes from M seams.
Pre-restoration formulas are needed as ambient germs at points
in the closed blocks (uniformly in the path parameter). 

### `PostBand`

 Restored product through both join cuffs. 
