---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesEqProdOfParabolicInductionChainStatement.lean"
declarations: ["GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "89d3902088f581bdf7d7d320bec57b9d5611bf31620a2218407efd9259d10d49", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains one declaration, a theorem whose full name is `GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain`.

The module opens the namespaces `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, `GlobalTheory.GLp.Supp`, `GlobalTheory.SerSys`, `GlobalTheory.TypeLeaf`, `Formalism.BasicNotions`, `Formalism.MainNotions.N`, and `Formalism.MainNotions.ArithmeticCylinders`. It also opens the scoped namespace `Classical`. The theorem is placed under a local `maxHeartbeats` option of `1000000`; this has no mathematical content.

There are no ambient variables declared once for all. All parameters are bound in the single theorem. The relevant universe levels are as in the reference material: `GlobalTheory.SerSys.Sys g` lies in ordinary `Type`; `GlobalTheory.GLp.Supp.GLRep g` lies in `Type 1`, hence `List (GlobalTheory.GLp.Supp.GLRep g)` also lies in `Type 1`; the polynomial type `(ZMod g)[X]` lies in ordinary `Type`. No noncomputable definition is introduced.

## D1. `GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain`

For every natural number $g$, with an instance proof that $g$ is prime, every object $S$ of type `GlobalTheory.SerSys.Sys g`, every object $\pi$ of type `GlobalTheory.GLp.Supp.GLRep g`, and every list $L$ of elements of `GlobalTheory.GLp.Supp.GLRep g`, the theorem states:

$$
\operatorname{InInd}(\pi,L)\ \Longrightarrow\
\forall F : (ZMod g)[X],\
\operatorname{Has}(S,\pi.2.\rho,F)\ \Longrightarrow\
\exists fs : \operatorname{List}((ZMod g)[X]),\
\operatorname{List.Forall_2}
  \bigl((\rho,f)\mapsto \operatorname{Has}(S,\rho.2.\rho,f)\bigr)(L,fs)
\ \wedge\
F = \operatorname{prod}(fs).
$$

Here:

- $g$ is an explicit natural-number parameter, and the prime hypothesis is a typeclass/instance parameter `[Fact g.Prime]`.
- $S$, $\pi$, and $L$ are explicit parameters.
- The hypothesis `GlobalTheory.GLp.Supp.InInd π L` is an explicit assumption.
- $F$ is an explicit polynomial over `ZMod g`.
- The hypothesis `GlobalTheory.SerSys.Has S π.2.ρ F` is an explicit assumption.
- The existential list $fs$ consists of polynomials over `ZMod g`.
- `List.Forall₂` means that $L$ and $fs$ have the same length and, for each corresponding pair $(\rho,f)$, the predicate `GlobalTheory.SerSys.Has S ρ.2.ρ f` holds.
- `fs.prod` is the product of the list $fs$ in the polynomial ring `(ZMod g)[X]`.

The proof is a direct application of the earlier theorem `GlobalTheory.SerSys.has_prod_of_inInd` with the same parameters $g$, the prime instance, $S$, $\pi$, $L$, the given `InInd` hypothesis, $F$, and the given `Has` hypothesis. The source proof uses a `first` tactic whose alternatives all amount to this same direct application; no other mathematical result is used. Thus this declaration is the same statement as `GlobalTheory.SerSys.has_prod_of_inInd`, placed under the name `GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain`.
