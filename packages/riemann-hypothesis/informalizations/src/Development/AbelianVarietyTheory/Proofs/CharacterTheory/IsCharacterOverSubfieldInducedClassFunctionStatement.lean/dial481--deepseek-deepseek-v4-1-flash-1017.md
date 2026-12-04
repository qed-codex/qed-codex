---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInducedClassFunctionStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_inducedClassFunction"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "98f3928909fd2dc8278b3092a78456cea26ff117397afdf7ca4477a1211ca299", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so unqualified uses of `IsChar` and `ind` refer to `GlobalTheory.BI.IsChar` and `GlobalTheory.BI.ind`. The single declaration is placed in the root namespace and has full name `GlobalTheory.T.isCharacterOverSubfield_inducedClassFunction`.

There are no ambient variables or assumptions at file level: all parameters are quantified explicitly in the theorem. The type parameters `K`, `L`, and `G` are Lean types in `Type`; `K` and `L` carry field structures, `L` is a `K`-algebra, both fields have characteristic zero, `G` is a finite group, `H` is a subgroup of `G`, and `ψ` is a function from the underlying type of `H` to `L`. Instance arguments are implicit; the parameters `K`, `L`, `G`, `H`, and `ψ`, and the hypothesis `IsChar K L ψ`, are explicit. The theorem is not marked noncomputable.

## D1. `GlobalTheory.T.isCharacterOverSubfield_inducedClassFunction`

For all types `K` and `L` with `[Field K]`, `[Field L]`, `[Algebra K L]`, `[CharZero K]`, and `[CharZero L]`, for every type `G` with `[Group G]` and `[Finite G]`, for every subgroup `H` of `G`, and for every function `ψ : H → L`, the implication

$$
\operatorname{IsChar}(K,L,\psi)\ \Longrightarrow\ \operatorname{IsChar}(K,L,\operatorname{ind}(H,\psi))
$$

holds.

Here `IsChar K L ψ` treats `ψ` as a function on the subgroup `H` viewed as a group, while `ind H ψ` is the induced function on the ambient group `G`, so the conclusion says that `ind H ψ` is a character over `K` with values in `L`.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.isChar_ind`, using the same fields, algebra structure, characteristic-zero assumptions, finite group, subgroup, function, and the given hypothesis that `ψ` is a character. No other earlier result is used.
