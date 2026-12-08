---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsCuspidalListHarishChandraPairingNeZeroStatement.lean"
declarations: ["GlobalTheory.T.exists_cuspidal_list_harishChandra_pairing_ne_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4bf3cb99e2ba857acf03a35f8124dfc4b98c1065c3f5fd550f2f0503cc4764c5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and it opens the scoped namespace `Classical`. It sets a large heartbeat limit for the single theorem, which is an implementation detail and not part of the mathematical content.

There are no module-level ambient variables or assumptions. The only declaration is a theorem in the namespace `GlobalTheory.T`. All quantification is contained inside that theorem. No definition, structure, or class is introduced, and nothing in this module is declared noncomputable. The types involved are ordinary types in `Type`; the theorem introduces no universe-polymorphic objects.

## D1. `GlobalTheory.T.exists_cuspidal_list_harishChandra_pairing_ne_zero`

This theorem states the following.

For every natural number $g$, with an implicit typeclass assumption that $g$ is prime, for every natural number $n$, and for every complex-valued function

$$
\chi : \operatorname{Gn}_g(n) \to \mathbb{C},
$$

if $\chi$ is an irreducible character, in the sense of `GlobalTheory.GLq.IsIrr χ`, then there exists a list $L$ of elements of `GlobalTheory.GLq.Pc g` such that:

1. every element $p$ of $L$ has cuspidal second component, i.e. `GlobalTheory.GLq.IsCusp p.snd`;
2. the total degree of the list is $n$, i.e. `GlobalTheory.GLq.degL L = n`;
3. the Harish-Chandra pairing of $\chi$ with the corresponding product `GlobalTheory.GLq.hcL L n` is nonzero:

$$
\operatorname{ip}\bigl(\chi,\ \operatorname{hcL}(L,n)\bigr) \neq 0.
$$

Thus the conclusion is an existential assertion of a list $L$ satisfying the conjunction of these three properties.

For the proof, after introducing $g$, the prime hypothesis on $g$, $n$, $\chi$, and the irreducibility hypothesis on $\chi$, the theorem directly applies the previously established result `GlobalTheory.GLq.SuppCusp.exists_cusp_list` with exactly these arguments. That result has the same hypotheses and the same existential conclusion. The proof uses only this direct application, with alternative syntactic forms of the same application; no additional mathematical argument is involved.
