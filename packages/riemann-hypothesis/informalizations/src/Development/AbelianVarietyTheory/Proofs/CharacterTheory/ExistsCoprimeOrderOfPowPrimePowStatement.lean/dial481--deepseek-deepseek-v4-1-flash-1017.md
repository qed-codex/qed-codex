---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCoprimeOrderOfPowPrimePowStatement.lean"
declarations: ["GlobalTheory.T.exists_coprime_orderOf_pow_prime_pow'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "304443948ba0ce19aae6996cc3d18fab35e37af8c01a409d059e29132ea41ce1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains a single theorem in the namespace `GlobalTheory.T`. There are no module-level variables, definitions, instances, notations, or noncomputable declarations introduced. All quantified data appear in the theorem statement itself.

The group carrier `G` is a type in `Type` (Lean’s `Type`, not a universe-polymorphic `Type u`). The assumptions `[Group G]` and `[Finite G]` are typeclass assumptions saying that `G` is a group and is finite. The element `x : G`, the natural number `p : ℕ`, and the hypothesis that `p` is prime are explicit arguments. In the conclusion, `orderOf` denotes the order of a group element as a natural number, and `Nat.Coprime a b` means that the natural numbers `a` and `b` have gcd equal to `1`.

## D1. `GlobalTheory.T.exists_coprime_orderOf_pow_prime_pow'`

For every type `G` in `Type`, every group structure on `G`, every finite-type structure on `G`, every element `x : G`, every natural number `p : ℕ`, and every proof that `p` is prime, there exists a natural number `k : ℕ` such that

$$
\operatorname{Nat.Coprime}\bigl(\operatorname{orderOf}(x^{p^k}),\,p\bigr)
$$

holds. Equivalently, the order of the element $x^{p^k}$ is coprime to $p$. The exponent is parsed as $p^k$, so the element is $x^{(p^k)}$.

The proof is a direct application of the earlier theorem `GlobalTheory.exists_coprime_orderOf_pow_prime_pow`, whose statement has the same quantified hypotheses and the same conclusion, with the coprimality relation written as `(orderOf (x ^ p ^ k)).Coprime p`. The proof first tries to close the goal directly by that theorem. Its fallback branches introduce the universally quantified variables and apply the same earlier theorem, discharging the group, finiteness, and primality assumptions by the corresponding local assumptions. No other declarations are used.
