---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharOfIsPrimitiveRoot.lean"
declarations: ["GlobalTheory.BI.isChar_of_isPrimitiveRoot"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e41fd48a6b82fb421b1b068e030ffe8e3e694a47413cb16af7fb5f4b17700f73", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.BI` and also opens `GlobalTheory.BI`. No ambient variables, section variables, notation, or global assumptions are introduced. The only declaration is a theorem; no declaration is marked noncomputable. All type parameters occurring in the theorem are written as `Type`, not as universe-polymorphic variables, so the types $K,L,G$ lie in `Type` as written.

## D1. `GlobalTheory.BI.isChar_of_isPrimitiveRoot`

This theorem states the following.

Let $K$ and $L$ be types in `Type`. Assume that $K$ and $L$ are fields, that $L$ is a $K$-algebra, that $K$ and $L$ both have characteristic zero, and that $L$ is algebraically closed. Let $m$ be a natural number and let $\zeta\in K$. Assume $m\neq 0$ and that $\zeta$ is a primitive $m$-th root of unity in $K$.

Let $G$ be a type in `Type` with a group structure, and assume $G$ is finite. Assume every element $g\in G$ satisfies $g^m=1$. Let $\chi:G\to L$ be a function. If `GlobalTheory.BI.IsChar L L χ` holds, then `GlobalTheory.BI.IsChar K L χ` holds.

The typeclass assumptions are implicit arguments; the data $K,L,m,\zeta,G,\chi$ and the hypotheses $m\neq 0$, primitivity of $\zeta$, the exponent condition on $G$, and `GlobalTheory.BI.IsChar L L χ` are explicit arguments.

Proof description: The proof fixes all of the above data and hypotheses. It first invokes `GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character` with the given hypothesis `GlobalTheory.BI.IsChar L L χ`. The remaining input needed for that result is membership of $\chi$ in `GlobalTheory.BI.Virt K L G`.

To prove this membership, the proof invokes `GlobalTheory.T.mem_virtualCharacters_of_abelianByPrimePower`. This requires showing that for every subgroup $H$ of $G$, if $H$ satisfies `GlobalTheory.BI.AbByP`, then every $L$-character on $H$ is also a $K$-character. For a fixed subgroup $H$, the proof assumes `GlobalTheory.BI.AbByP H`, takes $\psi:H\to L$, and assumes `GlobalTheory.BI.IsChar L L ψ`. It then applies `GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower` with the same $K,L,m,\zeta$ and their hypotheses, using $H$ in place of $G$. The required exponent condition on $H$ is obtained from the exponent condition on $G$: for $h\in H$, the equality $h^m=1$ in $H$ follows because the underlying element of $G$ has $m$-th power $1$.

Thus `GlobalTheory.T.mem_virtualCharacters_of_abelianByPrimePower` gives $\chi\in$ `GlobalTheory.BI.Virt K L G`. Combining this membership with the already established `GlobalTheory.BI.IsChar L L χ`, the initial application of `GlobalTheory.T.isCharacterOverSubfield_of_virtual_and_character` yields `GlobalTheory.BI.IsChar K L χ`.
