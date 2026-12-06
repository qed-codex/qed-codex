---
{
  "module": "OAI/Yamabe/Sobolev/BilinearMaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/BilinearMaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/BilinearMaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Pointwise bilinear operations as bundled continuous bilinear maps.

* `HilbertSections.lift₂` from pointwise operators with membership proof; computes definitionally.
* `HilbertSections.map₂` on fields, with fallback zero if membership fails.
* `HilbertSections.map₂_apply` identifies the resulting section pointwise
  when the pointwise operator preserves membership.


### `map₂`

 Pointwise bilinear operation, lifted. Zero if the closure property fails. 
