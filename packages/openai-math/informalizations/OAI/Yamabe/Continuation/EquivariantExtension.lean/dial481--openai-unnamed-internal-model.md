---
{
  "module": "OAI/Yamabe/Continuation/EquivariantExtension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EquivariantExtension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EquivariantExtension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Equivariant extension from an orbit

A prescribed value at a point in a finite dimensional representation of
a compact group can be smoothly and equivariantly extended, provided the
stabilizer fixes it. Moreover the extension can be compactly supported
and can vanish on a specified closed invariant set missing the point.

We do not need Lie group theory here. We average with Haar measure and
argue by duality.


### `exists_smooth_equivariant`

 Smooth equivariant extension from an orbit, avoiding `s`. 
