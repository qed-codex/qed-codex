---
module: "src/Formalism/LocalRingCardinality/SpanPowerMembership/ExampleRanksRankComplement.lean"
declarations: ["Formalism.BasicNotions.Examples₂.R0", "Formalism.BasicNotions.Examples₂.exampleRanks_e", "Formalism.BasicNotions.Examples₂.exampleRanks_k", "Formalism.BasicNotions.Examples₂.exampleRanks_m", "Formalism.BasicNotions.Examples₂.exampleRanks_t", "Formalism.BasicNotions.Examples₂.exampleRanks_f", "Formalism.BasicNotions.Examples₂.exampleRanks_n", "Formalism.BasicNotions.Examples₂.exampleRanks_order", "Formalism.BasicNotions.Examples₂.exampleRanks_frame", "Formalism.BasicNotions.Examples₂.exampleRanks_baseRank", "Formalism.BasicNotions.Examples₂.exampleRanks_o", "Formalism.BasicNotions.Examples₂.exampleRanks_h_injective", "Formalism.BasicNotions.Examples₂.exampleRanks_r", "Formalism.BasicNotions.Examples₂.exampleRanks_wittIndex", "Formalism.BasicNotions.Examples₂.exampleRanks_vertexCount", "Formalism.BasicNotions.Examples₂.exampleRanks_N_formula", "Formalism.BasicNotions.Examples₂.exampleRanks_rankComplement"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ac1daa4dc750bf3a12770bc735f28d98e84a4c2b7954a00e0cdce0cf5f2900fc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 0, "verified": 17, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.BasicNotions.Examples₂`. There are no ambient variables, section variables, or hypotheses stated once for the module. The only noncomputable declaration is the definition `R0`; all other listed declarations are theorems. The type `Formalism.BasicNotions.Ranks` is a `Type` (not a higher universe), and `R0` is an element of it. Natural-number subtraction is the usual truncated subtraction of `ℕ`.

The object `R0` is a `Formalism.BasicNotions.Ranks`, which extends `Formalism.HC.Frame`. Its inherited frame component is `Formalism.HC.cyclicFrame 2`; in particular its inherited `e` is `2` and its inherited `ord` is `4`.

---

## D1. `Formalism.BasicNotions.Examples₂.R0`

`R0` is the noncomputable definition of an element of `Formalism.BasicNotions.Ranks`. It has no parameters. Its inherited frame component is set to `Formalism.HC.cyclicFrame 2`, and the remaining fields are filled as follows, in order:

- `k : ℕ` is `8`.
- `m : ℕ` is `2`.
- `t : ℕ` is `15`.
- `k_even : Even k` is the proof that `8` is even, with witness `4`.
- `m_even : Even m` is the proof that `2` is even, with witness `1`.
- `t_odd : Odd t` is the proof that `15` is odd, with witness `7`.
- `two_le_m : 2 ≤ m` is the proof of `2 ≤ 2`.
- `m_add_three_le_k : m + 3 ≤ k` is the proof of `2 + 3 ≤ 8`.
- `rank_add_five_le : k + m - 1 + 5 ≤ t` is the proof of `8 + 2 - 1 + 5 ≤ 15`, i.e. `14 ≤ 15`.
- `three_m_lt_t : 3 * m < t` is the proof of `3 * 2 < 15`.
- `m_le_f : m ≤ 2 * ord` is the proof of `2 ≤ 2 * 4`; since the inherited `ord` is `4`, this is the numerical inequality `2 ≤ 2 * 2^2`.
- `f_le_k : 2 * ord ≤ k` is the proof of `2 * 4 ≤ 8`; numerically `2 * 2^2 ≤ 8`.
- `m_sq_le_N : m ^ 2 ≤ k + m * (t + 1)` is the proof of `2^2 ≤ 8 + 2 * (15 + 1)`, i.e. `4 ≤ 40`.

The inherited frame also supplies `e`, `ord`, the additive group structure on the frame’s `A`, the projection homomorphism, its surjectivity proof, the generator, and the generator injectivity condition; these are exactly those of `Formalism.HC.cyclicFrame 2`.

---

## D2. `Formalism.BasicNotions.Examples₂.exampleRanks_e`

The statement is `R0.e = 2`. There are no parameters. This is proved by reflexivity: the inherited frame is `Formalism.HC.cyclicFrame 2`, whose `e` field is definitionally `2`. The theorem is registered as a simplification lemma.

---

## D3. `Formalism.BasicNotions.Examples₂.exampleRanks_k`

The statement is `R0.k = 8`. There are no parameters. This is proved by reflexivity from the value assigned in the definition of `R0`. The theorem is registered as a simplification lemma.

---

## D4. `Formalism.BasicNotions.Examples₂.exampleRanks_m`

The statement is `R0.m = 2`. There are no parameters. This is proved by reflexivity from the value assigned in the definition of `R0`. The theorem is registered as a simplification lemma.

---

## D5. `Formalism.BasicNotions.Examples₂.exampleRanks_t`

The statement is `R0.t = 15`. There are no parameters. This is proved by reflexivity from the value assigned in the definition of `R0`. The theorem is registered as a simplification lemma.

---

## D6. `Formalism.BasicNotions.Examples₂.exampleRanks_f`

The statement is `R0.f = 8`. There are no parameters. Since `f` is defined as `2 * n` and `n` is defined as `ord`, the inherited `ord = 4` gives `2 * 4 = 8`. The proof is by reflexivity after unfolding these definitions. The theorem is registered as a simplification lemma.

---

## D7. `Formalism.BasicNotions.Examples₂.exampleRanks_n`

The statement is `R0.n = 4`. There are no parameters. Since `n` is defined as `ord`, and the inherited frame `Formalism.HC.cyclicFrame 2` has `ord = 4`, the equality is definitional. The proof is by reflexivity. The theorem is registered as a simplification lemma.

---

## D8. `Formalism.BasicNotions.Examples₂.exampleRanks_order`

The statement is `R0.ord = 4`. There are no parameters. The inherited frame is `Formalism.HC.cyclicFrame 2`, whose order is `2^2 = 4`; the equality is definitional. The proof is by reflexivity. The theorem is registered as a simplification lemma.

---

## D9. `Formalism.BasicNotions.Examples₂.exampleRanks_frame`

The statement is `R0.toFrame = Formalism.HC.cyclicFrame 2`. There are no parameters. This is proved by reflexivity, because `R0` was defined with exactly this inherited frame component.

---

## D10. `Formalism.BasicNotions.Examples₂.exampleRanks_baseRank`

The statement is `R0.n0 = 4`. There are no parameters.

The proof first views `R0.n0` as `(Formalism.HC.frameCyc 2 1).n0`, since `R0` uses the frame `Formalism.HC.cyclicFrame 2 = Formalism.HC.frameCyc 2 1`. It then applies `Formalism.HC.frameCyclic_order`, which gives that this `n0` is the additive order of the element `1` in `ZMod (2^2)`. Finally it applies `ZMod.addOrderOf_one`, so the additive order of `1` in `ZMod 4` is `4`.

---

## D11. `Formalism.BasicNotions.Examples₂.exampleRanks_o`

The statement is `R0.o = 1`. There are no parameters.

By definition, `o` is `ord / n0`. The proof uses D8, `R0.ord = 4`, and D10, `R0.n0 = 4`, to reduce the goal to `4 / 4 = 1`, which holds by arithmetic simplification.

---

## D12. `Formalism.BasicNotions.Examples₂.exampleRanks_h_injective`

The statement is that the homomorphism `R0.h` is injective. There are no parameters. Here `R0.h` is the projection homomorphism belonging to the inherited frame of `R0`.

The proof invokes `Formalism.HC.frameCyc_h_injective` with parameters `2` and `1`, which states that the corresponding projection for `Formalism.HC.frameCyc 2 1` is injective. Since `R0` is built from `Formalism.HC.cyclicFrame 2 = Formalism.HC.frameCyc 2 1`, this is exactly the required injectivity statement.

---

## D13. `Formalism.BasicNotions.Examples₂.exampleRanks_r`

The statement is `R0.r = 9`. There are no parameters. The definition of `r` is `k + m - 1`, so with `k = 8` and `m = 2` this is `8 + 2 - 1 = 9`. The proof is by reflexivity. The theorem is registered as a simplification lemma.

---

## D14. `Formalism.BasicNotions.Examples₂.exampleRanks_wittIndex`

The statement is `R0.rS = 0`. There are no parameters. The definition of `rS` is `m / 2 - 1`, so with `m = 2` this is `2 / 2 - 1 = 0`. The proof is by reflexivity. The theorem is registered as a simplification lemma.

---

## D15. `Formalism.BasicNotions.Examples₂.exampleRanks_vertexCount`

The statement is `R0.nV = 24`. There are no parameters. The definition of `nV` is `r + t`, so with `r = 9` and `t = 15` this is `9 + 15 = 24`. The proof is by reflexivity. The theorem is registered as a simplification lemma.

---

## D16. `Formalism.BasicNotions.Examples₂.exampleRanks_N_formula`

The statement is: for every natural number `j`, `R0.N j = 8 + j * 16`. The only parameter is the explicit natural number `j`.

The definition of `N j` is `k + j * (t + 1)`. With `k = 8` and `t = 15`, this becomes `8 + j * (15 + 1) = 8 + j * 16`. The proof is by reflexivity.

---

## D17. `Formalism.BasicNotions.Examples₂.exampleRanks_rankComplement`

The statement is `R0.rankX' = 39`. There are no parameters. The definition of `rankX'` is `r + m * t`, so with `r = 9`, `m = 2`, and `t = 15`, this is `9 + 2 * 15 = 39`. The proof is by reflexivity. The theorem is registered as a simplification lemma.
