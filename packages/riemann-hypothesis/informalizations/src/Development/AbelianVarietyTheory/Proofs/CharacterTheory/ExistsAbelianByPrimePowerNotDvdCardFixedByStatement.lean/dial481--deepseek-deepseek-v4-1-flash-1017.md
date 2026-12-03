---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsAbelianByPrimePowerNotDvdCardFixedByStatement.lean"
declarations: ["GlobalTheory.T.exists_abelianByPrimePower_not_dvd_card_fixedBy"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1cbb19d0f7e4b5f60705e6dc0c342ad2b6f0e5b7ab4fa7a39ad7589d8acf48f9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`. Its sole declaration is placed in the namespace `GlobalTheory.T`; its full name is `GlobalTheory.T.exists_abelianByPrimePower_not_dvd_card_fixedBy`.

There are no ambient variables, section variables, or global assumptions outside the theorem. The theorem is not marked noncomputable, and the module contains no definitions or instances. The type `G` in the theorem is explicitly a `Type`, so it lies in the lowest universe `Type` rather than in an arbitrary universe.

The theorem refers to `GlobalTheory.BI.AbByP`, `GlobalTheory.BI.exists_abelianByPrimePower_not_dvd_card_fixedBy₂`, `Nat.card`, `MulAction.fixedBy`, and the quotient notation `G ⧸ H`. In the conclusion, when `AbByP` is applied to a subgroup `H : Subgroup G`, the subgroup is regarded as the subtype group `↥H`.

## D1. `GlobalTheory.T.exists_abelianByPrimePower_not_dvd_card_fixedBy`

Let `G` be a group whose underlying type lies in `Type`, and suppose `G` is finite. Let `x : G` and let `p : ℕ`. If `p` is prime, then there exists a subgroup `H : Subgroup G` such that:

1. `GlobalTheory.BI.AbByP H` holds, where `H` is viewed as the subgroup group `↥H`; and
2. `p` does not divide the natural number
   

$$
\operatorname{Nat.card}\bigl(\operatorname{MulAction.fixedBy}(G \mathbin{/} H, x)\bigr),
$$

   that is, the cardinality of the set of elements of the quotient `G ⧸ H` that are fixed by `x` under the natural action of `G` on that quotient.

No normality condition is imposed on `H`.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.exists_abelianByPrimePower_not_dvd_card_fixedBy₂`. That theorem has exactly the same hypotheses: a finite group `G`, an element `x : G`, a natural number `p`, and a proof that `p` is prime. Its conclusion supplies a subgroup `H : Subgroup G` satisfying `GlobalTheory.BI.AbByP ↥H` and the stated non-divisibility condition on the cardinality of the fixed-point set of `x` on `G ⧸ H`. The source proof tries the appropriate direct application of this result, with the same arguments and the prime hypothesis, so the desired existential follows immediately. No other earlier result is used in the mathematical argument.
