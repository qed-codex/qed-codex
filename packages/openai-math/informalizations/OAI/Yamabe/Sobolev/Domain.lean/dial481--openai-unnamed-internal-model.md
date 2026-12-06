---
{
  "module": "OAI/Yamabe/Sobolev/Domain.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Domain.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Domain.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The spatial-domain hypotheses in the Sobolev theory: a smooth manifold (possibly
with boundary) of dimension at most four, i.e. a plain regular Manifolds model. We
include second countability, local compactness and Hausdorff.

* Explicit form: `sobModels X E` to add section variables. Like `venues`, remember
  `include E` to retain model hypotheses for lemmas mentioning only X.
* Model implicit (existential): `sobDomain X`. Sufficient for many lemmas.
* Variants: `sobModel X (Rn 4)` like `venue` (assumes model space already known).
  Or simply use `venue` / `venues` (with `variable [DimensionLEFour E]` if E generic).

Instance from explicit to implicit. In a proof use `cases domain X` to introduce
an explicit model.


 Dimension arithmetic for concrete models. 
