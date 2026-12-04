---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInducedClassFunction.lean"
declarations: ["GlobalTheory.BI.isChar_ind"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d67ee6d37182bb3aa63df5fc8970a3577e5da4ab865cedf7d33d84fbb56ae40f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in the namespace `GlobalTheory.BI` and opens that same namespace. It contains a single theorem. Throughout, the types $K$, $L$, and $G$ are types in `Type`, not in a universe-polymorphic `Type u`. The field, algebra, characteristic-zero, group, and finiteness assumptions are typeclass arguments. The explicit parameters are $K,L,G,H,\psi$ and the character hypothesis.

More precisely, $K$ and $L$ are fields in `Type`, $L$ is a $K$-algebra, and both $K$ and $L$ have characteristic zero. The type $G$ is a finite group in `Type`. $H$ is a subgroup of $G$, so its carrier has the inherited group structure. Finally, $\psi$ is a function from the carrier of $H$ to $L$. The predicate `GlobalTheory.BI.IsChar K L` is used both for $\psi$ on the subgroup $H$ and for the induced function on $G$. The induced function is `GlobalTheory.BI.ind H ψ`, as defined in the reference material.

## D1. `GlobalTheory.BI.isChar_ind`

For any fields $K$ and $L$ in `Type` with a $K$-algebra structure on $L$ and with $\operatorname{char} K = 0$ and $\operatorname{char} L = 0$, for any finite group $G$ in `Type`, any subgroup $H$ of $G$, and any function $\psi : H \to L$, if $\psi$ is a character over $L$ of the subgroup $H$, i.e.

$$
\texttt{GlobalTheory.BI.IsChar } K\, L\, \psi,
$$

then the induced function

$$
\texttt{GlobalTheory.BI.ind } H\, \psi : G \to L
$$

is a character over $L$ of $G$, i.e.

$$
\texttt{GlobalTheory.BI.IsChar } K\, L\, (\texttt{GlobalTheory.BI.ind } H\, \psi).
$$

In the first occurrence, `IsChar K L ψ` is interpreted with ambient group $H$; in the conclusion, `IsChar K L (ind H ψ)` is interpreted with ambient group $G$. The theorem only asserts that the induced function is a character in the sense of `IsChar`; it does not assert irreducibility or any other property.

The proof proceeds as follows.

1. Assume $h : \texttt{GlobalTheory.BI.IsChar } K\, L\, \psi$.
2. Apply `GlobalTheory.T.isCharacterOverSubfield_restrict_classFunction_one` to $K,L,H,\psi,h$. The second component of its conclusion gives conjugation invariance of $\psi$ on $H$:
   

$$
\psi(x^{-1} a x)=\psi(a)
   \qquad\text{for all } a,x\in H.
$$

3. Apply `GlobalTheory.T.inducedClassFunctionFromSubgroup_eq_finsum_cosets` to $L,G,H,\psi$ and this conjugation-invariance hypothesis. This uses the characteristic-zero assumption on $L$ and finiteness of $G$. It gives, for every $g\in G$,
   

$$
\texttt{ind } H\, \psi\, g
   =
   \sum_{q\in G/H}^{f}
   \texttt{ext0 } H\, \psi\bigl((\operatorname{out} q)^{-1} g \operatorname{out} q\bigr),
$$

   where $\operatorname{out} q$ denotes the chosen representative of the coset $q$. By function extensionality, `ind H ψ` is equal to the function
   

$$
g \longmapsto
   \sum_{q\in G/H}^{f}
   \texttt{ext0 } H\, \psi\bigl((\operatorname{out} q)^{-1} g \operatorname{out} q\bigr).
$$

4. Rewrite the goal using this equality.
5. Apply `GlobalTheory.T.isCharacter_finsum_conj_subgroupFunctionExtendByZero` to $K,L,G,H,\psi,h$. Its conclusion is exactly that the finite-sum function displayed above is a character over $L$ of $G$. This proves the desired result.

The characteristic-zero assumption on $K$ is part of the theorem statement; the proof steps described above use the characteristic-zero assumption on $L$ in the coset-sum formula.
