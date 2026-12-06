---
{
  "module": "OAI/Yamabe/Manifolds/Riemannian/LeviCivita.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Riemannian/LeviCivita.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Riemannian/LeviCivita.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Levi-Civita connection

The pointwise formula in a centered frame gives torsion freeness and
metricity by algebra, as well as a *relative* formula comparing with
any torsionfree reference. The latter formula gives regularity without
direct calculations of Christoffel transformations. The local reference
can be made flat in any coordinate frame: this ensures zero torsion
because covariant differentiation of coordinate differentials detects
torsion (ordinary coordinate Hessian symmetry).

For naturality under a local metric isometry, we show the covariant
derivative of its differential is both symmetric and skew after using
opposite slots of the metric, hence zero.


### `leviCivitaWithin_symm`

 Torsion-freeness, expressed in centered coordinate frames. 
