---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/ConnectionRegularity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ConnectionRegularity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ConnectionRegularity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Connection regularity

Tests in local frames (`smoothConnectionWithin_iff_smoothSectionWithin_potentialWithin`), propagation of regularity
(`SmoothConnectionWithin.eventually`), and preservation by gauge, pullback and change of
structure group. Regularity also transfers backwards if the morphism on
Lie algebras has a continuous linear left inverse (`smoothConnectionWithin_push_iff`).

The difference of two smooth connections is a smooth adjoint-valued
one-form, and adding a smooth one-form preserves smoothness.
See Exists for global existence of smooth connections.


### `SmoothConnectionWithin.sub`

 Connections form an affine space over adjoint-valued one-forms. 

### `smoothConnectionWithin_iff_smoothSectionWithin_potentialWithin`

 Regularity criterion in an arbitrary regular gauge. 
