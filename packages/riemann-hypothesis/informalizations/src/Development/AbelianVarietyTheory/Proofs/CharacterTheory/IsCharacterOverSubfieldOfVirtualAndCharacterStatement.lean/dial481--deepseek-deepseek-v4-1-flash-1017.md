---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfVirtualAndCharacterStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7afb88b87c538904fe0ac9f10bf4ac32d4d67cb8fe73448b9d77c1f5a258d534", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, and the sole declaration is placed in the namespace `GlobalTheory.T` as the root theorem `GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character`. There are no ambient variables, local notation, or noncomputable definitions in this module. A high elaboration heartbeat limit is set for the theorem, but it has no mathematical content.

All types appearing in the declaration, namely $K$, $L$, and $G$, are types in Lean’s `Type`, not universe-polymorphic types. The assumptions on $K$, $L$, and $G$ are typeclass assumptions: $K$ and $L$ are fields, $L$ is a $K$-algebra, both $K$ and $L$ have characteristic zero, $G$ is a group, and $G$ is finite. The explicit parameters are the types $K,L,G$, the function $\chi$, and the two hypotheses of the theorem.

## D1. `GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character`

This theorem states the following. Let $K$ and $L$ be types in `Type`, each equipped with a field structure, let $L$ have a $K$-algebra structure, and suppose both $K$ and $L$ have characteristic zero. Let $G$ be a type in `Type` equipped with a group structure and a finiteness assumption. Let $\chi : G \to L$ be a function.

If:

1. $\chi$ satisfies `GlobalTheory.BI.IsChar` for the pair $(L,L)$, i.e. it is a character over $L$ with values in $L$;
2. $\chi$ belongs to `GlobalTheory.BI.Virt` for the triple $(K,L,G)$, i.e. it is a virtual character over $K$ with values in $L$;

then $\chi$ satisfies `GlobalTheory.BI.IsChar` for the pair $(K,L)$, i.e. it is a character over $K$ with values in $L$.

In symbols, using the reference predicates:

$$
\operatorname{IsChar}(L,L,\chi)
\;\longrightarrow\;
\chi\in \operatorname{Virt}(K,L,G)
\;\longrightarrow\;
\operatorname{IsChar}(K,L,\chi).
$$

The proof is a direct application of the earlier theorem `GlobalTheory.BI.isChar_of_isChar_of_mem_virt`. That theorem has exactly the same parameters and hypotheses, with the same conclusion. The proof supplies $K,L,G,\chi$ and the two hypotheses to that theorem; no further intermediate results are used. Thus this declaration is essentially a restatement, under the name `GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character`, of `GlobalTheory.BI.isChar_of_isChar_of_mem_virt`.
