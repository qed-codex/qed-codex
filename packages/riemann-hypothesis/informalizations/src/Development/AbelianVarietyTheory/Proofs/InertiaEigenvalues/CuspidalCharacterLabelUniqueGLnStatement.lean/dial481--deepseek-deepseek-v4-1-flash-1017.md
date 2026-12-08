---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CuspidalCharacterLabelUniqueGLnStatement.lean"
declarations: ["GlobalTheory.T.cuspidalCharacter_label_unique_GLn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c95a25cf16ccdff4ed0637d8042bf4f20741457d6d04ad814b78513cc3e8db5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses classical scoped notation. It does not introduce a namespace of its own; its sole declaration is placed at the absolute root name `GlobalTheory.T.cuspidalCharacter_label_unique_GLn`. It is a theorem, not a definition, and no noncomputable definitions are declared. An increased elaboration heartbeat limit is set for the proof; this has no mathematical content.

The ambient objects are a natural number `g` with a prime assumption packaged as an instance argument `Fact g.Prime`, a label datum `L : LabelDatum g`, and later a hypothesis `5 ≤ g`. The theorem also quantifies a natural number `d`, polynomials `P` and `P'` over `ZMod g`, and complex-valued functions `χ` and `χ'` on `Gn g d`. Here `Gn g d` is the general linear group `GL (Fin d) (ZMod g)`, which is an ordinary type in `Type`; `LabelDatum g`, `(ZMod g)[X]`, and `ℂ` are also ordinary types. The binder `Fact g.Prime` is instance-implicit; the other named parameters are explicit.

## D1. `GlobalTheory.T.cuspidalCharacter_label_unique_GLn`

For every natural number `g` with prime assumption `Fact g.Prime`, every label datum `L : LabelDatum g`, and every hypothesis `5 ≤ g`, the following holds. For every `d : ℕ`, every `P P' : (ZMod g)[X]`, and every `χ χ' : Gn g d → ℂ`, if

$$
\operatorname{IsCuspOf}(L,P,\chi)
$$

then

$$
\bigl(\operatorname{IsCuspOf}(L,P',\chi)\to P=P'\bigr)
\;\wedge\;
\bigl(\operatorname{Green}\to \operatorname{IsCuspOf}(L,P,\chi')\to \chi=\chi'\bigr).
$$

Equivalently, a fixed cuspidal character `χ` can be associated with at most one prime-labelled polynomial `P`, and, assuming `Green`, a fixed prime-labelled polynomial `P` determines the cuspidal character uniquely among functions satisfying `IsCuspOf`.

The proof is an immediate application of `GlobalTheory.GLq.isCuspOf_label_unique`. That earlier theorem has exactly the same statement after the arguments `g`, the prime instance, `L`, the hypothesis `5 ≤ g`, `d`, `P`, `P'`, `χ`, `χ'`, and the cusp hypothesis `IsCuspOf L P χ` are supplied. The proof either invokes that theorem directly, with or without exposing its implicit arguments, or introduces the quantified variables and applies it, discharging all remaining goals by the assumed hypotheses. No other results are used.
