---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInductionIrreducibleStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_induction_irreducible"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4aedfb3f3901ff9500f2509af605ed1fb76db2ee9cdd3907774c8b780cfb8ebd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`. Its only declaration is a theorem in the namespace `GlobalTheory.T`, with full name `GlobalTheory.T.isCharacterOverSubfield_induction_irreducible`. There are no section variables or notations introduced for mathematical content. The source also sets a heartbeat limit, which has no mathematical significance. No definitions occur, so there is no noncomputability status to record.

In the declaration, $K$, $L$, and $G$ are types lying in `Type` as written, not in arbitrary universes. The typeclass assumptions on $K$, $L$, and $G$ are implicit instance arguments. The predicate $Q$ is explicit.

## D1. `GlobalTheory.T.isCharacterOverSubfield_induction_irreducible`

Let $K$ and $L$ be types with field structures, an algebra structure $K \to L$, and characteristic zero on both $K$ and $L$. Let $G$ be a finite group. Let $Q$ be a predicate on functions $G \to L$.

The theorem states:

Assume first that $Q(0)$, where $0$ is the zero function $G \to L$. Assume second that for all functions $\varphi, c : G \to L$, if

1. `GlobalTheory.BI.IsIrrChar K L φ`,
2. `GlobalTheory.BI.IsChar K L c`,
3. $Q(c)$,

then $Q(\varphi + c)$, with addition taken pointwise.

Under these two hypotheses, for every function $a : G \to L$, if `GlobalTheory.BI.IsChar K L a`, then $Q(a)$.

In order, the explicit parameters are $K$, $L$, $G$, and $Q$. The implicit parameters are the typeclass assumptions `[Field K]`, `[Field L]`, `[Algebra K L]`, `[CharZero K]`, `[CharZero L]`, `[Group G]`, and `[Finite G]`. The hypotheses $Q(0)$, the closure hypothesis, the final function $a$, and the final hypothesis `GlobalTheory.BI.IsChar K L a` are all explicit arguments in the displayed implication.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.isChar_induction`. That theorem has the same quantified statement. The Lean proof tries a direct exact invocation of `GlobalTheory.BI.isChar_induction`; if needed, it introduces the arguments, applies that theorem, and discharges the resulting hypotheses using the corresponding assumptions. No other mathematical result is used in this module.
