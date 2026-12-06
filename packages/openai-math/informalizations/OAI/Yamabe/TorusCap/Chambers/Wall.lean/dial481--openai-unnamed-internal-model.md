---
{
  "module": "OAI/Yamabe/TorusCap/Chambers/Wall.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Wall.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Chambers/Wall.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Rank-one wall test descriptors

`Wall` describes the wall comparisons needed for the lifted-alcove protocol.
We include data which simplify the geometric proof of the wall law, even where
it could instead be inferred. Existence will be checked for concrete wall tests.


### `WallLaw`

 Weak form of the doublet and triplet wall identities,
in terms of unoriented transport of orientable degrees. 
