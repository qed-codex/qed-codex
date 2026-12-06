---
{
  "module": "OAI/Yamabe/Manifolds/AtlasLocalHomeomorphism.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasLocalHomeomorphism.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasLocalHomeomorphism.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pointwise local homeomorphisms


### `LocalHomeomorphismAt`

 Pointwise version of `IsLocalHomeomorph`: the germ at `x` is a homeomorphism.
This definition unfolds to `∃ e, x ∈ e.source ∧ f = e`. 

### `of_left`

 A left inverse germ is automatically an inverse germ. 
