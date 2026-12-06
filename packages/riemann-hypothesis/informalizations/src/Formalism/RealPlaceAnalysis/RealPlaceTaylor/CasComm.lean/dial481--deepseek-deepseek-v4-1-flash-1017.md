---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CasComm.lean"
declarations: ["Formalism.REAL.casComm_casK_comm", "Formalism.REAL.casimir_central_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "24ae0536b2f35d341c91379c8a4dbbe0604be29538503b4d56cbe58210a96c47", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.REAL` and in a noncomputable section. It opens scoped tensor-product notation and opens `Finset`. No new definitions are introduced in this module; the two declarations are theorems. The ring carrier type `A` appearing in D1 is a type in `Type` (Lean universe level 0), not a type in an arbitrary higher universe.

## D1. `Formalism.REAL.casComm_casK_comm`

Let `A` be a type in `Type` equipped with a ring structure. Let `n : ℕ`, let `ε : Fin n → Bool`, and let `E : Fin n → Fin n → A`. Assume `hE : Formalism.REAL.GlRel E`. For indices `c d : Fin n`, assume `hcd : ε c = ε d`. Then

$$
\operatorname{CasK}(\varepsilon,E)\, E_{c d}
=
E_{c d}\, \operatorname{CasK}(\varepsilon,E),
$$

where multiplication is the multiplication in the ring `A`. In the declaration, `A`, its ring instance, and `n` are implicit parameters, while `ε`, `E`, `hE`, `c`, `d`, and `hcd` are explicit.

The proof is a direct application of the theorem `UpperTheory.Reformulated.B.CasimirCommutation.casComm_casK_comm` with the same arguments `ε`, `E`, `hE`, `c`, `d`, and `hcd`. No additional argument or transformation is made.

## D2. `Formalism.REAL.casimir_central_holds`

This is a closed theorem with no explicit parameters. Its statement is the proposition `Formalism.REAL.CasCentral`. Unfolded, it says the following.

For every type `A` in `Type` with a ring structure, every natural number `n`, every function `ε : Fin n → Bool`, every family `E : Fin n → Fin n → A`, and every assumption `hE : Formalism.REAL.GlRel E`, both of the following hold:

1. For all `c d : Fin n`,

$$
\operatorname{Cas}(E)\, E_{c d}
=
E_{c d}\, \operatorname{Cas}(E).
$$

2. For all `c d : Fin n`, if `ε c = ε d`, then

$$
\operatorname{CasK}(\varepsilon,E)\, E_{c d}
=
E_{c d}\, \operatorname{CasK}(\varepsilon,E).
$$

The proof fixes arbitrary `A`, `n`, `ε`, `E`, and `hE`, and proves the required conjunction. The second component is proved immediately by applying D1, `Formalism.REAL.casComm_casK_comm`, with the given equality `ε c = ε d`.

For the first component, the proof applies D1 to the constant Boolean function `fun _ => true` and to the same `E`, `hE`, and indices `c d`. The required equality for the constant function holds reflexively, since both sides are `true`. This gives commutation of `CasK` for the constant function with `E c d`. The proof then observes that `CasK` for the constant function is equal to `Cas`, because the condition `ε a = ε b` is always true and the defining conditional in `CasK` therefore disappears, leaving the full double sum defining `Cas`. Rewriting by this equality yields

$$
\operatorname{Cas}(E)\, E_{c d}
=
E_{c d}\, \operatorname{Cas}(E),
$$

which proves the first component. Combining the two components proves `Formalism.REAL.CasCentral`.
