---
{
  "module": "OAI/Yamabe/Localization/AnnulusVolume.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/AnnulusVolume.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/AnnulusVolume.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Volume comparison in a corridor; conclusion

The map from the product cylinder is injective and the coframe pulls back the metric
volume density. Thus weighting an energy by `jac` on the cylinder costs no more
than the total energy. Implemented by factoring through an angular fundamental box.

Discharges the geometric input of `Engine`.


### `TorusAnnulus.small`

 Short holonomies transfer to the end of the corridor. 
