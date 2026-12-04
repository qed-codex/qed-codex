---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldZeroAndAddStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_zero_and_add"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bac962e9bb3ab47f524166f6e6f4c783e49029dc14b955219e3b4720fec8ecc5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so the unqualified name `IsChar` in the declaration denotes `GlobalTheory.BI.IsChar`. The single declaration is placed in the namespace `GlobalTheory.T` by its full name.

There are no ambient variables declared for the module; all parameters are quantified explicitly in the theorem. The types $K$, $L$, and $G$ are each required to lie in `Type`, i.e. `Type 0`, not in an arbitrary universe. The assumptions are, in order: `Field K`, `Field L`, `Algebra K L`, and `Group G`. The first three typeclass assumptions are instance-implicit; the type parameters $K,L,G$ are explicit. A local `maxHeartbeats` option is set before the theorem, but it has no mathematical content.

## D1. `GlobalTheory.T.isCharacterOverSubfield_zero_and_add`

For all types $K,L,G$ in `Type`, with `Field K`, `Field L`, `Algebra K L`, and `Group G`, the theorem asserts the conjunction of the following two statements:

1. The zero function $0 : G \to L$ satisfies `GlobalTheory.BI.IsChar K L`.
2. For all functions $a,b : G \to L$, if $a$ satisfies `GlobalTheory.BI.IsChar K L` and $b$ satisfies `GlobalTheory.BI.IsChar K L`, then their pointwise sum $a+b$ also satisfies `GlobalTheory.BI.IsChar K L`.

In symbols, the conclusion is

$$
\operatorname{IsChar}_{K,L}(0_{G\to L})
\;\land\;
\forall a,b:G\to L,\;
\operatorname{IsChar}_{K,L}(a)\to
\operatorname{IsChar}_{K,L}(b)\to
\operatorname{IsChar}_{K,L}(a+b),
$$

where $\operatorname{IsChar}_{K,L}$ abbreviates `GlobalTheory.BI.IsChar K L`. The addition is pointwise addition of $L$-valued functions.

The proof is by direct application of the earlier theorem `GlobalTheory.BI.isChar_zero_and_add`, whose statement is exactly this assertion with the same parameters. The tactic proof first tries `exact @GlobalTheory.BI.isChar_zero_and_add`; this closes the goal immediately. Thus no other earlier results are used, and the fallback branches of the `first` tactic are not needed.
