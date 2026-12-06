---
{
  "module": "OAI/Yamabe/Sobolev/MixedCoreDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedCoreDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedCoreDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local Sobolev-in-space C^k-in-parameters pointwise core

Internal definition. End users see `MixedRegularityWithin`.

The pointwise core asks for a pointwise C^k family in the sense of Manifolds,
lifting locally in spatial coordinates from torus H^m. P and X need only
be spaces to state this. For most theorems X is also required to be a
manifold (possibly with boundary), dimension ≤4.


### `IsLocalCoordinateAt`

 Local chart test, not requiring Model typeclass. 

### `read`

 Hartley reconstruction (inlined for dependency isolation). 

### `LocalProfiles`

 Pointwise test (use at p ∈ s). In every local chart we have a
family of H^m profiles lifting the germ of f. 
