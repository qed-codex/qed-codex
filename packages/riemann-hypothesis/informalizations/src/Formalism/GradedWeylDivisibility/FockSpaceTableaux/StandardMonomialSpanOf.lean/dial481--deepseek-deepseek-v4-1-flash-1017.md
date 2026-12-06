---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/StandardMonomialSpanOf.lean"
declarations: ["Formalism.GradedWeylDivisibility.standardMonomialSpanOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1cc656c55333f15476711e5038f548c370280f9a7760843fce8f82a76902a090", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`. It declares no ambient variables, hypotheses, notation, or universe parameters. The single declaration is a theorem, not an instance or a noncomputable definition. Its statement is a proposition. The proof specializes a hypothesis to the ring of integers `ℤ`, which is a type in `Type`; no other explicit type universe occurs in the theorem.

## D1. `Formalism.GradedWeylDivisibility.standardMonomialSpanOf`

This theorem has type `Formalism.GradedWeylDivisibility.StandardMonomialSpanOf`. By the reference definition, `StandardMonomialSpanOf` is the implication

$$
\texttt{StandardMonomialSpanDomain} \to \texttt{StandardMonomialSpan}.
$$

Thus the theorem proves that if the standard-monomial-span domain statement holds, then the standard-monomial-span statement holds.

In the proof, one first assumes the hypothesis `StandardMonomialSpanDomain`. To establish `StandardMonomialSpan`, one introduces its parameters in order: two natural numbers $r$ and $n$, a function $\nu : \mathrm{Fin}(n) \to \mathbb{N}$, and one further argument required by `StandardMonomialSpan` (which is not used). The assumed domain statement is then applied to the ring of integers `ℤ`, with its standard commutative-ring and integral-domain structures, and to the parameters $r$, $n$, and $\nu$. This yields exactly the goal, so the additional argument is discarded.
