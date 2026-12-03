---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IndRestrictEqCardFixedByMulStatement.lean"
declarations: ["GlobalTheory.T.ind_restrict_eq_card_fixedBy_mul_of_classFn"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8dec0672ba1f972419d3adc9f120c284c48d1bda20a24d1424bf8ec7ce4baa31", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`. It introduces no ambient variables or global assumptions. The single declaration is a theorem, not a definition, so there is no noncomputability issue.

In the theorem statement, the types $L$ and $G$ are both required to lie in `Type` (the lowest universe, not an arbitrary universe). The type $L$ carries a field structure and the assumption `CharZero L`. The type $G$ carries a group structure and the assumption `Finite G`.

The theorem is placed in the namespace path `GlobalTheory.T`.

## D1. `GlobalTheory.T.ind_restrict_eq_card_fixedBy_mul_of_classFn`

Let $L$ be a type in `Type` with a field structure and with characteristic zero. Let $G$ be a type in `Type` with a group structure and with finiteness. Let $H$ be a subgroup of $G$. Let $\chi : G \to L$ be a function satisfying the conjugation-invariance condition

$$
\forall g,x \in G,\quad \chi(x^{-1} g x)=\chi(g).
$$

Then for every $g \in G$,

$$
\operatorname{ind}_H(\chi|_H)(g)
  =
  \left(\operatorname{Nat.card}\bigl(\operatorname{fixedBy}(G/H,g)\bigr) : L\right)\cdot \chi(g),
$$

where:

- $\operatorname{ind}$ is `GlobalTheory.BI.ind`;
- $\chi|_H$ is the function $H \to L$, $h \mapsto \chi(h)$;
- $G/H$ is the quotient $G \mathbin{/} H$;
- $\operatorname{fixedBy}(G/H,g)$ is the subtype of elements $q \in G/H$ fixed by the action of $g$, i.e. satisfying $g \bullet q = q$;
- $\operatorname{Nat.card}$ denotes the cardinality of that fixed-point subtype, coerced into $L$.

The hypotheses of the theorem are, in order: `Field L`, `CharZero L`, `Group G`, `Finite G`, the subgroup $H$, the function $\chi$, and the conjugation-invariance hypothesis. The parameters $L$, $G$, $H$, and $\chi$ are explicit; the field, characteristic-zero, group, and finiteness assumptions are instance-implicit.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.ind_restrict_eq_card_fixedBy_mul`. The reference theorem has the same hypotheses and conclusion, up to the same coercion of the fixed-point cardinality into $L$. The proof attempts to close the goal by that theorem directly; if necessary it introduces the hypotheses and applies the theorem, discharging the conjugation-invariance assumption from the given hypothesis. No other earlier results are used.
