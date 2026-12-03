---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CardFixedByPowPrimePowModEqStatement.lean"
declarations: ["GlobalTheory.T.card_fixedBy_pow_prime_pow_modEq_card_fixedBy"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "01f27f2d15928f9a9143ec89e26190968c6dfa66a0bb8af2bd3d5c85f7a4e954", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains one theorem and no definitions, structures, classes, or instances. The theorem is placed in the namespace `GlobalTheory.T`; its full root-qualified name is `GlobalTheory.T.card_fixedBy_pow_prime_pow_modEq_card_fixedBy`. The source applies the local elaboration option `maxHeartbeats 1000000` to this declaration; this is only a resource setting and does not affect the mathematical statement.

The ambient types `G` and `X` both lie in `Type` (universe 0); the theorem is not universe-polymorphic. For a group $G$ acting on a type $X$, and for $g \in G$, write $\operatorname{Fix}_X(g)$ for the set of points fixed by $g$, i.e. the set of $y \in X$ with $g \cdot y = y$. Its cardinality is the natural-number cardinality of that set viewed as a type.

## D1. `GlobalTheory.T.card_fixedBy_pow_prime_pow_modEq_card_fixedBy`

Let $G$ be a type in `Type` with a group structure, let $X$ be a type in `Type` with a finite-type assumption and an action of $G$, let $x \in G$, and let $p,k \in \mathbb{N}$. Assume that $p$ is prime. Then

$$
\left|\operatorname{Fix}_X\!\left(x^{p^k}\right)\right|
\equiv
\left|\operatorname{Fix}_X(x)\right|
\pmod p.
$$

In order, the parameters and assumptions are:

1. $G$, an explicit type in `Type`;
2. a group structure on $G$, as an implicit instance;
3. $X$, an explicit type in `Type`;
4. a finiteness assumption on $X$, as an implicit instance;
5. an action of $G$ on $X$, as an implicit instance;
6. $x$, an explicit element of $G$;
7. $p$, an explicit natural number;
8. $k$, an explicit natural number;
9. an explicit hypothesis that $p$ is prime.

The conclusion is the congruence of natural numbers

$$
\operatorname{Nat.card}\bigl(\operatorname{MulAction.fixedBy} X (x^{p^k})\bigr)
\equiv
\operatorname{Nat.card}\bigl(\operatorname{MulAction.fixedBy} X x\bigr)
\pmod p,
$$

where the exponent is $p^k$, so the first fixed-point set is that of the group element $x^{p^k}$.

The proof uses only the earlier theorem `GlobalTheory.card_fixedBy_pow_prime_pow_modEq`, which has the same statement. The proof applies that theorem directly with the same arguments $G,X,x,p,k$, and the prime hypothesis $p.\mathrm{Prime}$ supplies the final assumption. A fallback branch of the proof introduces the quantified variables and then applies the same earlier theorem, discharging its assumptions by the corresponding hypotheses. No other earlier results are used.
