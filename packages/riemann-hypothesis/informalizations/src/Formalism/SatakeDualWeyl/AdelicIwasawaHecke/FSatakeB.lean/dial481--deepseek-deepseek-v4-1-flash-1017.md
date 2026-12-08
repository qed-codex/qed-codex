---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatakeB.lean"
declarations: ["Formalism.UG.P.fSatake_borel_mul", "Formalism.UG.P.fSatake_borel_inv", "Formalism.UG.P.fSatake_borel_diag_mul", "Formalism.UG.P.fSatake_borel_diag_inv", "Formalism.UG.P.fSatake_rev_iff", "Formalism.UG.P.fSatake_cTJ", "Formalism.UG.P.fSatake_unit_diag", "Formalism.UG.P.fSatake_diag_exists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d1f2c560c7c7eabf46878b70f31235700aaa9ab04d083309403b4c247d5f7e2d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 8, "wrong": 3}
---

# Setting

The module is a `noncomputable section`. It opens the namespace `Formalism.UG` and works inside the namespace `Formalism.UG.P`. The ambient variables are:

- $L : \mathrm{Type}$, where this is Lean’s `Type` (Type 0), not an arbitrary universe;
- a field structure on $L$;
- a valuation structure $L \to \mathrm{WithZero}(\mathrm{Multiplicative}\,\mathbb Z)$ on $L$;
- a ring homomorphism $\sigma : L \to^+ L$;
- a natural number $n : \mathbb N$.

The valuation hypothesis is declared in the section, but it does not occur in the type of any of the eleven listed declarations, so it is not an argument of those resulting constants. All eleven declarations are theorems. No new definitions or structures are introduced in this module.

For $b : \mathrm{GU}(\sigma,n)$, write $B_b$ for the matrix in $\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,L)$ obtained by coercing $b$ first to $\mathrm{GL}(\mathrm{Fin}\,n,L)$ and then to matrices. Write $J_n = \operatorname{antiJ}(L,n)$, and write $cT_\sigma(M)$ for `Formalism.UG.cT σ M`. Also write $i^{\mathrm{rev}}$ for the reversal of $i : \mathrm{Fin}\,n$ (`Fin.rev`), and $\operatorname{diag}(e)$ for the diagonal matrix with entries $e_i$.

## D1. `Formalism.UG.P.fSatake_borel_iff`

For every $b : \mathrm{GU}(\sigma,n)$, the element $b$ satisfies `Formalism.UG.IsBorelU` if and only if the matrix $B_b$ is block triangular with respect to the identity map on $\mathrm{Fin}\,n$, i.e. every entry strictly below the diagonal is zero.

The element $b$ is an explicit argument; the ambient $L$, its field structure, $\sigma$, and $n$ are implicit. The proof is reflexivity of logical equivalence: `Formalism.UG.IsBorelU` is definitionally the same entrywise zero-below-diagonal condition as `Matrix.BlockTriangular id`.

## D2. `Formalism.UG.P.fSatake_borel_mul`

For $b,b' : \mathrm{GU}(\sigma,n)$, if `Formalism.UG.IsBorelU b` and `Formalism.UG.IsBorelU b'`, then `Formalism.UG.IsBorelU (b * b')`. Here $b$ and $b'$ are implicit arguments, while the two hypotheses are explicit.

The proof rewrites the two hypotheses and the goal using D1, so the goal becomes that the product of the two matrices $B_b$ and $B_{b'}$ is block triangular. It then uses the standard closure of block-triangular matrices under matrix multiplication. Finally it simplifies using the fact that the matrix of the group product $b * b'$ is the product of the matrices $B_b$ and $B_{b'}$.

## D3. `Formalism.UG.P.fSatake_borel_inv`

For $b : \mathrm{GU}(\sigma,n)$, if `Formalism.UG.IsBorelU b`, then `Formalism.UG.IsBorelU b⁻¹`. The element $b$ is implicit; the hypothesis is explicit.

The proof rewrites the hypothesis and the goal using D1. The matrix $B_b$ is invertible because it comes from an element of the general linear group. The theorem `Matrix.blockTriangular_inv_of_blockTriangular` gives that the inverse matrix is block triangular. Finally, `Matrix.coe_units_inv` identifies the matrix of $b^{-1}$ with the inverse of $B_b$, so the result follows by simplification.

## D4. `Formalism.UG.P.fSatake_diag_mul`

For matrices $M,N : \mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,L)$, suppose both $M$ and $N$ are block triangular with respect to the identity map on $\mathrm{Fin}\,n$, meaning that all entries strictly below the diagonal are zero. Then for every $i : \mathrm{Fin}\,n$,

$$
(MN)_{ii} = M_{ii}\,N_{ii}.
$$

The matrices $M,N$ are implicit; the two block-triangular hypotheses and the index $i$ are explicit. This declaration uses no $\sigma$ and no valuation hypothesis.

The proof expands $(MN)_{ii}$ as the sum over $j$ of $M_{ij}N_{ji}$. It applies `Finset.sum_eq_single i`. For $j \ne i$, either $j < i$, in which case $M_{ij}=0$, or $i < j$, in which case $N_{ji}=0$. Hence every term with $j \ne i$ vanishes, and only the $j=i$ term remains, namely $M_{ii}N_{ii}$.

## D5. `Formalism.UG.P.fSatake_borel_diag_mul`

For $b,b' : \mathrm{GU}(\sigma,n)$, if `Formalism.UG.IsBorelU b` and `Formalism.UG.IsBorelU b'`, then for every $i : \mathrm{Fin}\,n$,

$$
(B_{b*b'})_{ii} = (B_b)_{ii}\,(B_{b'})_{ii}.
$$

The elements $b,b'$ are implicit; the two Borel hypotheses and the index $i$ are explicit.

The proof applies D4 to the matrices $B_b$ and $B_{b'}$, using D1 to convert the Borel hypotheses into block-triangularity. It then simplifies using the fact that the matrix of $b*b'$ is $B_b B_{b'}$.

## D6. `Formalism.UG.P.fSatake_borel_diag_inv`

For $b : \mathrm{GU}(\sigma,n)$, if `Formalism.UG.IsBorelU b`, then for every $i : \mathrm{Fin}\,n$,

$$
(B_{b^{-1}})_{ii}\,(B_b)_{ii} = 1.
$$

The element $b$ is implicit; the Borel hypothesis and the index $i$ are explicit.

The proof uses D3 to know that $b^{-1}$ is Borel, then applies D5 to $b^{-1}$ and $b$. This gives

$$
(B_{b^{-1} * b})_{ii} = (B_{b^{-1}})_{ii}(B_b)_{ii}.
$$

Since $b^{-1} * b = 1$, the left side is the diagonal entry of the identity matrix, namely $1$. Thus the displayed product is $1$.

## D7. `Formalism.UG.P.fSatake_rev_iff`

For $k,l : \mathrm{Fin}\,n$,

$$
(k.\mathrm{val}) + (l.\mathrm{val}) + 1 = n \iff k = l^{\mathrm{rev}}.
$$

Here $n$ is implicit, while $k$ and $l$ are explicit. This theorem has no $L$, field, or $\sigma$ parameter.

The proof uses the bounds $k.\mathrm{val} < n$ and $l.\mathrm{val} < n$, rewrites equality of `Fin` elements via equality of their values, unfolds the value of `Fin.rev`, and finishes by the arithmetic decision procedure `omega`.

## D8. `Formalism.UG.P.fSatake_cTJ`

For every matrix $M : \mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,L)$ and every $i,l : \mathrm{Fin}\,n$,

$$
(cT_\sigma(M)\,J_n)_{i,l} = \sigma(M_{l^{\mathrm{rev}}, i}).
$$

The matrix $M$ and the indices $i,l$ are explicit; $L,\sigma,n$ are implicit.

The proof expands the matrix product entry as a sum over $j$:

$$
\sum_j (cT_\sigma(M))_{i,j}\,(J_n)_{j,l}.
$$

The entry $(J_n)_{j,l}$ is $1$ exactly when $j.\mathrm{val}+l.\mathrm{val}+1=n$, and D7 identifies this condition with $j = l^{\mathrm{rev}}$; otherwise the entry is $0$. Applying `Finset.sum_eq_single l.rev` leaves only the $j=l^{\mathrm{rev}}$ term. At that term, $(J_n)_{l^{\mathrm{rev}},l}=1$, and the definition of $cT_\sigma$ gives $(cT_\sigma(M))_{i,l^{\mathrm{rev}}}=\sigma(M_{l^{\mathrm{rev}},i})$.

## D9. `Formalism.UG.P.fSatake_unit_diag_mat`

Let $M : \mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,L)$. Suppose:

1. $M_{i,j}=0$ whenever $j<i$ (i.e. $M$ is block triangular with respect to the identity);
2. $(cT_\sigma(M)\,J_n)\,M = J_n$.

Then for every $i : \mathrm{Fin}\,n$,

$$
\sigma(M_{i,i})\,M_{i^{\mathrm{rev}},i^{\mathrm{rev}}} = 1.
$$

The matrix $M$ is implicit; the two hypotheses and the index $i$ are explicit.

The proof applies the equality $(cT_\sigma(M)J_n)M=J_n$ to the entry at $(i,i^{\mathrm{rev}})$. Expanding the product gives

$$
\sum_l (cT_\sigma(M)J_n)_{i,l}\,M_{l,i^{\mathrm{rev}}}
=
(J_n)_{i,i^{\mathrm{rev}}}.
$$

By D8, the summand is $\sigma(M_{l^{\mathrm{rev}},i})M_{l,i^{\mathrm{rev}}}$. The proof applies `Finset.sum_eq_single i.rev`. For $l\ne i^{\mathrm{rev}}$, if $l<i^{\mathrm{rev}}$, then $i<l^{\mathrm{rev}}$, so the first hypothesis gives $M_{l^{\mathrm{rev}},i}=0$; if $i^{\mathrm{rev}}<l$, then the first hypothesis gives $M_{l,i^{\mathrm{rev}}}=0$. Thus only $l=i^{\mathrm{rev}}$ contributes. At that index one gets $\sigma(M_{i,i})M_{i^{\mathrm{rev}},i^{\mathrm{rev}}}$. On the right, D7 together with $i=(i^{\mathrm{rev}})^{\mathrm{rev}}$ gives $(J_n)_{i,i^{\mathrm{rev}}}=1$.

## D10. `Formalism.UG.P.fSatake_unit_diag`

For $b : \mathrm{GU}(\sigma,n)$, if `Formalism.UG.IsBorelU b`, then for every $i : \mathrm{Fin}\,n$,

$$
\sigma((B_b)_{i,i})\,(B_b)_{i^{\mathrm{rev}},i^{\mathrm{rev}}} = 1.
$$

The element $b$ is implicit; the Borel hypothesis and the index $i$ are explicit.

The proof applies D9 to the matrix $M=B_b$. The Borel hypothesis is exactly the zero-below-diagonal condition for $B_b$, and the membership proof of $b$ in $\mathrm{GU}(\sigma,n)$ supplies the identity $(cT_\sigma(B_b)J_n)B_b=J_n$. Hence D9 gives the conclusion.

## D11. `Formalism.UG.P.fSatake_diag_exists`

Let $e : \mathrm{Fin}\,n \to L$, and suppose that for every $i : \mathrm{Fin}\,n$,

$$
\sigma(e_i)\,e_{i^{\mathrm{rev}}} = 1.
$$

Then there exists $d : \mathrm{GU}(\sigma,n)$ such that

$$
B_d = \operatorname{diag}(e)
$$

and

$$
B_{d^{-1}} = \operatorname{diag}\bigl(i \mapsto e_i^{-1}\bigr).
$$

The map $e$ and the hypothesis are explicit; $L,\sigma,n$ are implicit.

The proof first shows that every $e_i$ is nonzero. If $e_i=0$, then using the hypothesis at $i^{\mathrm{rev}}$ and $(i^{\mathrm{rev}})^{\mathrm{rev}}=i$ gives $1=\sigma(e_{i^{\mathrm{rev}}})e_i=0$, a contradiction.

It then defines an element $g$ of $\mathrm{GL}(\mathrm{Fin}\,n,L)$ whose underlying matrix is $\operatorname{diag}(e)$ and whose inverse matrix is $\operatorname{diag}(i\mapsto e_i^{-1})$. The inverse laws are verified using the diagonal multiplication formula and the nonzero facts $e_i\ne0$.

Next it shows that $g$ lies in $\mathrm{GU}(\sigma,n)$. The relevant membership condition is that

$$
cT_\sigma(\operatorname{diag}(e))\,J_n\,\operatorname{diag}(e)=J_n.
$$

The proof computes

$$
cT_\sigma(\operatorname{diag}(e))=\operatorname{diag}(i\mapsto \sigma(e_i)).
$$

Multiplying by $J_n$ on the right and by $\operatorname{diag}(e)$ on the left, the $(i,l)$-entry is $\sigma(e_i)e_l$ when $i.\mathrm{val}+l.\mathrm{val}+1=n$, and is $0$ otherwise. By D7, the condition is equivalent to $l=i^{\mathrm{rev}}$. Then the hypothesis $\sigma(e_i)e_{i^{\mathrm{rev}}}=1$ shows that the resulting matrix is exactly $J_n$. Thus $g\in \mathrm{GU}(\sigma,n)$. Taking $d=\langle g,\text{this membership proof}\rangle$, the two displayed matrix equalities hold by construction.
