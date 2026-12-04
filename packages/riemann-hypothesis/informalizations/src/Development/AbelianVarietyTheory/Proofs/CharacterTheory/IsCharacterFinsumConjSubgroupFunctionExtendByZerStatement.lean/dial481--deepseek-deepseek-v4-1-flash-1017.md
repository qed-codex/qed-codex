---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterFinsumConjSubgroupFunctionExtendByZerStatement.lean"
declarations: ["GlobalTheory.T.isCharacter_finsum_conj_subgroupFunctionExtendByZero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "87ac168e8b0656a67cf0a5bf0dde1d76fad44a8816a7f2e5b0a929228a8e0e47", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains a single theorem in the namespace `GlobalTheory.T`, and it opens `GlobalTheory.BI`, so names such as `IsChar`, `ext0`, and `isChar_finsum_conj_ext0_of_isChar` refer to declarations in `GlobalTheory.BI`. No ambient variables are declared outside the theorem; all data and hypotheses are quantified inside it.

All quantified types are in Lean’s `Type` (universe 0), not in arbitrary universes: $K$, $L$, and $G$ are each of type `Type`. Consequently the subgroup $H$ of $G$ and the quotient $G/H$ also have underlying types in `Type`. The theorem is not marked noncomputable; the module introduces no definitions.

## D1. `GlobalTheory.T.isCharacter_finsum_conj_subgroupFunctionExtendByZero`

Let $K$, $L$, and $G$ be types in `Type`. Assume $K$ and $L$ are fields, $K$ is an algebra over $L$ via an algebra structure $K \to L$, $G$ is a group, and $G$ is finite. Let $H$ be a subgroup of $G$, and let $\psi : H \to L$ be a function on $H$. Assume that $\psi$ is a character over $K$ with values in $L$, i.e. that `GlobalTheory.BI.IsChar K L ψ` holds.

Then the function $F : G \to L$ defined by

$$
F(g)
=
\sum_{q \in G/H}
\operatorname{ext0}_H(\psi)\!\left(\operatorname{out}(q)^{-1}\, g\, \operatorname{out}(q)\right)
$$

is also a character over $K$ with values in $L$, i.e.

$$
\texttt{IsChar } K L F
$$

holds. Here the sum is the finite sum over the quotient $G/H$, $\operatorname{out}(q)$ is the chosen representative of the coset $q$, and $\operatorname{ext0}_H(\psi)$ is the extension-by-zero of $\psi$ from $H$ to $G$, namely `GlobalTheory.BI.ext0 H ψ`.

All parameters $K,L,G,H,\psi$ are explicit. The field, algebra, group, and finiteness assumptions are typeclass assumptions; the character hypothesis `IsChar K L ψ` is an explicit assumption.

**Proof.** The proof applies the earlier theorem
`GlobalTheory.BI.isChar_finsum_conj_ext0_of_isChar` directly. That theorem has exactly the same hypotheses—fields $K,L$, algebra structure $K \to L$, group $G$, finiteness of $G$, subgroup $H$, function $\psi : H \to L$, and the assumption `IsChar K L ψ`—and concludes the same `IsChar` statement for the finite sum over $G/H$ of the conjugated extension-by-zero values. The source proof introduces the universally quantified data and assumptions and then invokes this lemma; no other earlier results are used. The notation `q.out` in the module is the same as `Quotient.out q` in the cited lemma.
