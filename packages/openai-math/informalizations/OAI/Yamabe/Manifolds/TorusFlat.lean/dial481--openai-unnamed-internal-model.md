---
{
  "module": "OAI/Yamabe/Manifolds/TorusFlat.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/TorusFlat.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/TorusFlat.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Torus tangent bundle

The centred charts have identity transition derivative, so the tangent
bundle is trivial. Even as *raw frame data*, including off-patch junk, we
get literal equality: if the transition across the cut is not differentiable
its bundled derivative is zero, hence the tangentBundle constructor still uses frame one.


### `FlatChart`

 Affine transition law in normalized cut scale: small displacements
visible in two preferred charts are identical, even comparing off patch. 
