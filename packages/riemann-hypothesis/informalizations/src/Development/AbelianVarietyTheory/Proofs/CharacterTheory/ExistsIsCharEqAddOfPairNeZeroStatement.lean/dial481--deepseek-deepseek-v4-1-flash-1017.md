---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsIsCharEqAddOfPairNeZeroStatement.lean"
declarations: ["GlobalTheory.T.exists_isChar_eq_add_of_pair_ne_zero'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "485b11e31df8507f69fed86786ec41a0a235cd8b7bf485cfce927724d591422b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so unqualified names in the theorem statement refer to declarations in that namespace. The sole theorem is placed in the namespace path `GlobalTheory.T`.

There are no ambient section variables or global assumptions. The theorem itself quantifies over all of its parameters. The types $K$, $L$, and $G$ are all in `Type` (universe $0$). The assumptions on them are, in order: $K$ is a field, $L$ is a field, $L$ is a $K$-algebra, $K$ has characteristic zero, $L$ has characteristic zero, $G$ is a group, and $G$ is finite. The functions $\varphi$ and $a$ are explicitly quantified as $G \to L$. There are no noncomputable definitions in this module.

## D1. `GlobalTheory.T.exists_isChar_eq_add_of_pair_ne_zero'`

For all types $K,L,G$ in `Type`, with $K$ and $L$ fields, $L$ a $K$-algebra, both $K$ and $L$ of characteristic zero, and $G$ a finite group, for all functions $\varphi : G \to L$ and $a : G \to L$, the following implication holds:

If `GlobalTheory.BI.IsIrrChar K L φ`, and `GlobalTheory.BI.IsChar K L a`, and `GlobalTheory.BI.pair a φ ≠ 0`, then there exists a function $c : G \to L$ such that `GlobalTheory.BI.IsChar K L c` and

$$
a = \varphi + c,
$$

where addition is pointwise addition of $L$-valued functions on $G$.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.exists_isChar_eq_add_of_pair_ne_zero`, using exactly the same parameters, typeclass assumptions, functions $\varphi$ and $a$, and the same three hypotheses. The module’s tactic proof tries several equivalent ways of applying that theorem, but no additional mathematical argument or auxiliary result is used.
