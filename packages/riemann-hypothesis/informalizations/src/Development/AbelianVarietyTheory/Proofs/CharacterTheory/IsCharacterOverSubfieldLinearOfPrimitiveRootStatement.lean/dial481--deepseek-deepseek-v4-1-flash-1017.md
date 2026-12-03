---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldLinearOfPrimitiveRootStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_linear_of_primitiveRoot"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5d240fe86d3d887336c63ff7099d450b89f98efb1f7aed9c6bc394695d99bd7b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`. It contains only one declaration, the theorem `GlobalTheory.T.isCharacterOverSubfield_linear_of_primitiveRoot`. There are no ambient variables or global assumptions beyond those appearing in that theorem. The types $K$, $L$, and $G$ are each required to lie in `Type` as written in the signature, not in an arbitrary universe. The parameters $K,L,G,m,\zeta,\lambda$ are explicit; the field, algebra, and group structures are typeclass arguments. The proof is preceded by a `maxHeartbeats` setting, which has no mathematical content. No definitions are declared, so no noncomputability marker is relevant.

## D1. `GlobalTheory.T.isCharacterOverSubfield_linear_of_primitiveRoot`

For any types $K,L,G$ in `Type`, with field structures on $K$ and $L$, a $K$-algebra structure on $L$, and a group structure on $G$, and for any natural number $m$, element $\zeta\in K$, and monoid homomorphism $\lambda:G\to L^\times$ from $G$ to the group of units of $L$, the following holds:

if
1. $m\neq 0$,
2. $\zeta$ is a primitive $m$-th root of unity in $K$,
3. every element $g\in G$ satisfies $g^m=1$,

then the function $\chi:G\to L$ defined by

$$
\chi(g)=(\lambda(g):L),
$$

where $\lambda(g)\in L^\times$ is coerced to its underlying element of $L$, satisfies `GlobalTheory.BI.IsChar K L χ`.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.isChar_linear`. The statement of this theorem is exactly the same as that of `GlobalTheory.BI.isChar_linear` with the same arguments $K,L,G,m,\zeta,\lambda$ and the same three hypotheses in the same order. The tactic first tries an exact application with explicit arguments, then an exact application with implicit arguments, then introduces the hypotheses and applies the lemma; in all cases the only earlier result used is `GlobalTheory.BI.isChar_linear`. No other lemmas or constructions are involved.
