---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelMulOfConstituentStatement.lean"
declarations: ["GlobalTheory.T.harishChandraSeriesLabel_mul_of_constituent"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d1bcef76b86b4959f123b59c731c10ddc920829407853c778bea0db87ef959a8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains no definitions, structures, classes, or instances; it contains a single theorem. It opens the namespaces `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens the scoped locale `Classical`. The theorem is declared with the fully qualified root name `GlobalTheory.T.harishChandraSeriesLabel_mul_of_constituent`. The declaration is preceded by a `maxHeartbeats` option set to 1000000, which affects only proof elaboration. No declaration is marked noncomputable. There are no universe parameters; all types appearing in the statement are the ordinary `Type`-valued objects from the reference material. The only ambient typeclass assumption is `[Fact g.Prime]`, asserting that the natural number `g` is prime.

## D1. `GlobalTheory.T.harishChandraSeriesLabel_mul_of_constituent`

For every natural number `g`, with the instance assumption `[Fact g.Prime]`, and for every label datum `L : LabelDatum g`, natural numbers `a b n : ℕ`, functions

$$
\chi : \operatorname{Gn} g n \to \mathbb C,\qquad
\alpha : \operatorname{Gn} g a \to \mathbb C,\qquad
\beta : \operatorname{Gn} g b \to \mathbb C,
$$

and polynomials `f₁ f₂ : (ZMod g)[X]`, the theorem states the following implication, with hypotheses in this order:

1. `n = a + b`;
2. `IsIrr χ`;
3. `IsIrr α`;
4. `IsIrr β`;
5. `HasLabel L α f₁`;
6. `HasLabel L β f₂`;
7. `ip χ (hc a b α β n) ≠ 0`.

Under these hypotheses, the conclusion is

$$
\text{HasLabel } L\ \chi\ (f_1 f_2),
$$

where `f₁ * f₂` is the product in the polynomial ring `(ZMod g)[X]`.

In terms of explicitness, `g` is an explicit parameter; `[Fact g.Prime]` is an implicit instance argument; `L`, `a`, `b`, `n`, `χ`, `α`, `β`, `f₁`, `f₂`, and the seven hypotheses above are explicit arguments.

The proof is a direct application of the earlier theorem `GlobalTheory.GLq.LabelMul.hasLabel_mul`. The source first tries to close the goal directly with that theorem with explicit arguments, then with its usual implicit arguments; as a final fallback it introduces the quantified parameters and hypotheses and applies the same theorem, discharging each resulting condition by the corresponding assumption. No other lemmas are used.
