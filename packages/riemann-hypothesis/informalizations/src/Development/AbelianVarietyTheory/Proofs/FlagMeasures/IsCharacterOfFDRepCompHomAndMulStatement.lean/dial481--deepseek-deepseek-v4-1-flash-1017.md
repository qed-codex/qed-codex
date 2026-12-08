---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharacterOfFDRepCompHomAndMulStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOfFDRep_comp_hom_and_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4429810aca1909e602edb837e6ea42be438e3b5732d9ed729d36c746eb17f65", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and opens scoped classical logic. The sole theorem is placed in the namespace `GlobalTheory.T`, with full name `GlobalTheory.T.isCharacterOfFDRep_comp_hom_and_mul`.

There are no ambient variables or global hypotheses. All quantification occurs inside the theorem statement. The theorem refers to `GlobalTheory.GLq.IsChar`. The types `G` and `M` appearing in the theorem are types in `Type` in Lean’s universe `0`, not arbitrary universe-polymorphic types. The notation `G →* M` denotes group homomorphisms, and `ℂ` denotes the complex numbers. A local maximum-heartbeats elaboration setting of `1000000` is attached to the theorem; it has no mathematical content. The module introduces no definitions, structures, classes, instances, or noncomputable data.

## D1. `GlobalTheory.T.isCharacterOfFDRep_comp_hom_and_mul`

The theorem states the conjunction of the following two claims.

First, for every type `G` in `Type`, every type `M` in `Type`, group structures on `G` and `M`, every group homomorphism $\pi : G \to M$, and every function $\chi : M \to \mathbb C$, if $\chi$ satisfies `GlobalTheory.GLq.IsChar`, then the function

$$
x \mapsto \chi(\pi(x))
$$

on $G$ also satisfies `GlobalTheory.GLq.IsChar`.

Second, for every type `G` in `Type`, a group structure on `G`, and functions $\alpha,\beta : G \to \mathbb C$, if $\alpha$ and $\beta$ both satisfy `GlobalTheory.GLq.IsChar`, then the pointwise product function

$$
x \mapsto \alpha(x)\beta(x)
$$

on $G$ also satisfies `GlobalTheory.GLq.IsChar`.

Equivalently, the theorem asserts that `GlobalTheory.GLq.IsChar` is closed under precomposition with a group homomorphism and under pointwise multiplication of complex-valued functions.

The proof uses only the earlier theorem `GlobalTheory.GLm.isChar_comp_hom_and_mul`, whose statement is exactly this same conjunction. The conclusion is obtained by directly invoking that theorem; the source also contains fallback elaboration alternatives that introduce the quantified variables and apply the same theorem, discharging the hypotheses, but mathematically no further results are used.
