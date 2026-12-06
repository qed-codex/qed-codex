---
{
  "module": "OAI/Yamabe/Manifolds/MeasuredManifold.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MeasuredManifold.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/MeasuredManifold.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Commands generating section variables for the most common manifold
assumptions. `venue X E` assumes the type `E` already has the real
normed space instances, and adds the implicit venue `X` with that model.
`venues X E` adds both. It assumes finite-dimensionality too. By
default these commands create types in universe zero; to specify other
universes write `venue.{u}` or `venues.{u,v}`. By default they assume
smooth; to specify a lower regularity use e.g. `venue X E (n := 1)`.

`MeasuredManifold E` bundles the data, e.g. for use when a construction *produces*
a venue. For lemmas prefer the unbundled style `venue` so they apply
also to arbitrary types satisfying the assumptions. Link by `MeasuredManifold.of`.

Note that in `venues X E`, if a lemma statement does not mention the
model type `E`, you may have to `include E` to have it in scope in the
proof.


### `MeasuredManifold`

 Bundled smooth venue. 
