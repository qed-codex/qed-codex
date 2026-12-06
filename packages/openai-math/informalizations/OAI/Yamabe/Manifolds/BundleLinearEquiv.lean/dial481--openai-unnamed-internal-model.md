---
{
  "module": "OAI/Yamabe/Manifolds/BundleLinearEquiv.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/BundleLinearEquiv.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/BundleLinearEquiv.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Calculus on the general linear group

The space structure on continuous linear equivalences records both the forward and
inverse coefficients. Consequently no completeness assumption is needed for group
operations or their tensor constructions. When the source is complete, it suffices
to show smoothness for the forward coefficients; see `smoothWithin_cle_iff`.

