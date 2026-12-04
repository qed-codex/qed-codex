---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterQuotientOfInjectiveIntertwiningStatement.lean"
declarations: ["GlobalTheory.T.exists_character_quotient_of_injective_intertwining"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "912391997ecda161686b5263f574931813be25f1fac5aa9774a6113bace41643", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains a single theorem, placed at the root-level name `GlobalTheory.T.exists_character_quotient_of_injective_intertwining`. It opens the namespace `GlobalTheory.BI`, so the predicate `IsChar` appearing in the statement is `GlobalTheory.BI.IsChar`. No new notation, variables, or definitions are introduced globally.

All type parameters in the theorem lie in `Type`; the theorem is not stated with arbitrary universe parameters. The ambient data are: fields $K$ and $L$, an algebra structure from $K$ to $L$, a group $G$, finite-dimensional $K$-vector spaces $V$ and $W$ (additive commutative groups with $K$-module structures), representations $\rho$ of $G$ on $V$ and $\sigma$ of $G$ on $W$, and an intertwining map $f$ for the pair $(\sigma,\rho)$. The parameters $K,L,G,V,W,\rho,\sigma,f$ are explicit; the field, algebra, group, module, and finite-dimensionality assumptions are typeclass arguments.

There are no definitions, structures, or instances in this module, and no noncomputability annotation is attached to the theorem.

## D1. `GlobalTheory.T.exists_character_quotient_of_injective_intertwining`

For every choice of $K,L,G,V,W,\rho,\sigma,f$ as above, if the underlying function of the intertwining map

$$
f : \operatorname{Representation.IntertwiningMap}(\sigma,\rho)
$$

is injective, then there exists a function $c : G \to L$ such that:

1. $c$ satisfies `GlobalTheory.BI.IsChar K L c`;
2. for every $g \in G$,

$$
(\operatorname{algebraMap}_{K,L})(\rho.\mathrm{character}(g))
=
(\operatorname{algebraMap}_{K,L})(\sigma.\mathrm{character}(g)) + c(g).
$$

Here $\rho.\mathrm{character}$ and $\sigma.\mathrm{character}$ are the characters of the two representations, and the addition and equality take place in $L$.

The proof is a direct application of the reference theorem `GlobalTheory.BI.exists_isChar_eq_add_of_injective`. The hypotheses of that theorem match the present theorem exactly: the same fields, algebra, group, finite-dimensional modules, representations, intertwining map, and injectivity assumption. Applying that earlier result immediately yields the required function $c$ with the stated `IsChar` property and character identity. No further constructions or additional lemmas are used.
