---
{
  "module": "OAI/Yamabe/Fredholm/SubspaceLimits.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SubspaceLimits.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/SubspaceLimits.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Continuity of orientations in finite-dimensional subspaces

* `LinearOrientation.eventually_fmap`: pushforwards on orientations are locally constant.
* `SubspaceFrame.eventually_fmap_eq`: two converging charts for the same subspaces
  agree on orientations eventually.
* `SubspaceLimit.eventually_sdiv`: two converging orientations have eventually
  constant ratio.
* `SubspaceLimit.of_frame`, `SubspaceLimit.fmap`, `SubspaceLimit.fmap_prod`: framing, transport and products.


### `eventually_fmap`

 Any other maps converging to the inclusion are eventually bijective
with the same transport as the chart. 

### `of_frame`

 A converging frame gives converging orientations. 
