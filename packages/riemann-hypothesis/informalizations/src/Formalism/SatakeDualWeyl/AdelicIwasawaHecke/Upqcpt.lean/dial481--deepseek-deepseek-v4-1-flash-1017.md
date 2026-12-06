---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Upqcpt.lean"
declarations: ["Formalism.UG.P.isCompact_of_unitary", "Formalism.UG.P.isCompact_units_of_unitary", "Formalism.UG.P.mem_Upq_iff", "Formalism.UG.P.Jpq_zero", "Formalism.UG.P.indefinite_unitary_compact", "Formalism.UG.P.Jpq_eq_diagonal", "Formalism.UG.P.Jpq_mul_self", "Formalism.UG.P.JpqUnit", "Formalism.UG.P.mem_blockDiag_iff", "Formalism.UG.P.maximal_compact_subgroup_compact"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c26b9034d103d7fc001085c7a31eac7ab48baa51f3a46d3d199da2f06326d17", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 1, "verified": 10, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.UG.P`, with the `Matrix` namespace opened. The main ambient variable is a type $n$ in `Type` (universe $0$), equipped with finiteness and decidable equality instances. These instances are used only when the statement needs finite matrix sums or the matrix identity. The module works over the complex numbers $\mathbb C$, and `star` denotes conjugate transpose on complex matrices.

For natural numbers $p,q$, the index type $\operatorname{Fin}p \oplus \operatorname{Fin}q$ is the disjoint sum of the first $p$ and first $q$ natural-number indices. $\mathrm{GL}_n(\mathbb C)$ denotes the group of units of $n\times n$ complex matrices. All types appearing in the declarations lie in `Type`, not in a higher universe. The module uses the earlier definitions `Formalism.UG.cT`, `Formalism.UG.UJ`, `Formalism.UG.Jpq`, `Formalism.UG.Upq`, `Formalism.UG.blockDiag`, `Formalism.UG.UpqCompact`, and `Formalism.UG.KpqSubgroupCompact` without redefining them. I write $J_{p,q}$ for `Formalism.UG.Jpq p q`, $U_{p,q}$ for `Formalism.UG.Upq p q`, and $B_{p,q}$ for `Formalism.UG.blockDiag p q`.

## D1. `Formalism.UG.P.cT_conj_eq_star`

For any type $n$ and any $n\times n$ complex matrix $M$, the theorem states

$$
\operatorname{cT}_{\overline{\ \cdot\ }}(M)=M^*,
$$

where $\operatorname{cT}_\sigma$ is the transpose of the entrywise application of $\sigma$, and $M^*$ is the conjugate transpose. The statement does not require $n$ to be finite or to have decidable equality.

The proof unfolds the definition of `Formalism.UG.cT`, proves equality of matrices by extensionality on entries, and simplifies the $(i,j)$-entry: both sides are $\overline{M_{j i}}$. It uses the entry formulas for matrix star, transpose, and matrix map.

## D2. `Formalism.UG.P.isCompact_of_unitary`

Let $n$ be a finite type with decidable equality, and let $T$ be a set of $n\times n$ complex matrices. Suppose:

1. $T$ is closed;
2. for every $M\in T$, one has
   

$$
M^*M=I.
$$

Then $T$ is compact as a subset of the finite-dimensional space of complex matrices.

The proof looks at the $(j,j)$-entry of $M^*M=I$. This gives

$$
\sum_i \overline{M_{i j}}M_{i j}=1,
$$

so the sum of the nonnegative real numbers $\operatorname{normSq}(M_{i j})$ is $1$. Hence each $\operatorname{normSq}(M_{i j})\le 1$, and therefore each entry $M_{i j}$ lies in the closed ball of radius $1$ in $\mathbb C$. Thus $T$ is contained in the finite product over all entries of the closed unit ball. That product is compact, and a closed subset of it is compact; using closedness of $T$, the theorem concludes compactness.

## D3. `Formalism.UG.P.isCompact_units_of_unitary`

Let $n$ be a finite type with decidable equality, and let $T$ be a set of $n\times n$ complex matrices. Suppose $T$ is closed and that every $M\in T$ satisfies

$$
M^*M=I.
$$

Then the set

$$
\{\,g\in \mathrm{GL}_n(\mathbb C)\mid (g\text{ as a matrix})\in T\,\}
$$

is compact.

The proof first applies D2 to get compactness of $T$. It uses an auxiliary private lemma: for a square complex matrix $M$, if $M^*M=I$, then also $MM^*=I$. Thus every $M\in T$ determines a unit of the matrix ring with underlying matrix $M$ and inverse $M^*$. One defines a map from the compact subtype $T$ to $\mathrm{GL}_n(\mathbb C)$ by $M\mapsto (M,M^*)$. This map is continuous because taking the underlying matrix and taking star are continuous. Its range is exactly the set of units whose underlying matrix lies in $T$. A continuous image of a compact space is compact, giving the result.

## D4. `Formalism.UG.P.mem_Upq_iff`

For natural numbers $p,q$ and $g\in \mathrm{GL}(\operatorname{Fin}p\oplus \operatorname{Fin}q,\mathbb C)$, the theorem states

$$
g\in U_{p,q}
\iff
g^* J_{p,q}\, g = J_{p,q},
$$

where $g$ on the right denotes its underlying matrix.

The proof unfolds $U_{p,q}$ as the subgroup $UJ$ attached to the complex conjugation and $J_{p,q}$. The defining condition of $UJ$ is

$$
\operatorname{cT}_{\overline{\ \cdot\ }}(g)\,J_{p,q}\,g=J_{p,q}.
$$

By D1, $\operatorname{cT}_{\overline{\ \cdot\ }}(g)=g^*$, so the two conditions are identical.

## D5. `Formalism.UG.P.Jpq_zero`

For every natural number $p$,

$$
J_{p,0}=I
$$

as a matrix indexed by $\operatorname{Fin}p\oplus \operatorname{Fin}0$.

The proof unfolds $J_{p,0}$ as the block matrix

$$
\begin{pmatrix}1&0\\0&-1\end{pmatrix}
$$

with the second index set empty. The lower-right block is the negative identity on the empty type, hence is empty. The whole block matrix is therefore the identity matrix on the disjoint sum $\operatorname{Fin}p\oplus \operatorname{Fin}0$. The proof uses the standard identification of a block diagonal matrix with a single identity block as the identity matrix and extensionality over the empty summand.

## D6. `Formalism.UG.P.indefinite_unitary_compact`

The theorem proves the proposition `Formalism.UG.UpqCompact`; explicitly, for every natural number $p$, the set

$$
U_{p,0}\subseteq \mathrm{GL}(\operatorname{Fin}p\oplus \operatorname{Fin}0,\mathbb C)
$$

is compact.

The proof fixes $p$ and considers

$$
T=\{\,M\mid M^*M=I\,\}
$$

inside the matrix space indexed by $\operatorname{Fin}p\oplus \operatorname{Fin}0$. This $T$ is closed because it is the zero set of the continuous matrix-valued map $M\mapsto M^*M-I$. D3 then gives compactness of the units whose underlying matrix lies in $T$. By D4, membership in $U_{p,0}$ is equivalent to

$$
g^*J_{p,0}g=J_{p,0}.
$$

By D5, $J_{p,0}=I$, so this is equivalent to $g^*g=I$. Thus $U_{p,0}$ is exactly the compact set produced by D3.

## D7. `Formalism.UG.P.Jpq_eq_diagonal`

For all natural numbers $p,q$,

$$
J_{p,q}
=
\operatorname{diag}\bigl(s\bigr),
$$

where $s$ is the function on $\operatorname{Fin}p\oplus \operatorname{Fin}q$ defined by

$$
s(\mathrm{inl}\,i)=1,\qquad s(\mathrm{inr}\,j)=-1.
$$

Equivalently, $J_{p,q}$ is the diagonal matrix with the first $p$ diagonal entries equal to $1$ and the remaining $q$ diagonal entries equal to $-1$.

The proof is by entrywise extensionality. One splits both the row index and column index into the left and right summands. In the left-left block, the comparison is with the identity block and the diagonal entries; in the right-right block, the comparison is with the negative identity block; and in the two off-diagonal blocks both sides are zero.

## D8. `Formalism.UG.P.Jpq_mul_self`

For all natural numbers $p,q$,

$$
J_{p,q}\,J_{p,q}=I.
$$

The proof uses D7 to replace $J_{p,q}$ by the diagonal matrix with entries $1$ on the left summand and $-1$ on the right summand. The product of two diagonal matrices is diagonal, with entrywise products. Since $1\cdot1=1$ and $(-1)\cdot(-1)=1$, the product is the diagonal matrix all of whose entries are $1$, i.e. the identity matrix.

## D9. `Formalism.UG.P.JpqUnit`

For natural numbers $p,q$, `JpqUnit p q` is an element of

$$
\mathrm{GL}(\operatorname{Fin}p\oplus \operatorname{Fin}q,\mathbb C).
$$

Its underlying matrix is $J_{p,q}$, and its inverse is also $J_{p,q}$. Thus it is a self-inverse unit of order at most two.

The definition uses D8 for both unit-inverse axioms: the product $J_{p,q}J_{p,q}$ is the identity matrix in both orders.

## D10. `Formalism.UG.P.mem_blockDiag_iff`

For natural numbers $p,q$ and $g\in \mathrm{GL}(\operatorname{Fin}p\oplus \operatorname{Fin}q,\mathbb C)$, the theorem states

$$
g\in B_{p,q}
\iff
J_{p,q}\,g = g\,J_{p,q},
$$

where $g$ on the right is its underlying matrix.

Recall that $B_{p,q}$ is the set of units whose matrix has zero entries in the two off-diagonal blocks: for all $i\in\operatorname{Fin}p$ and $j\in\operatorname{Fin}q$,

$$
g_{\mathrm{inl}\,i,\mathrm{inr}\,j}=0,
\qquad
g_{\mathrm{inr}\,j,\mathrm{inl}\,i}=0.
$$

The proof rewrites $J_{p,q}$ using D7 as the diagonal matrix with signs $1$ on the left and $-1$ on the right. If $g$ has zero off-diagonal blocks, then comparing the entries of $J_{p,q}g$ and $gJ_{p,q}$ shows they agree: within each block the signs multiply equally, and across blocks both products vanish. Conversely, if $J_{p,q}g=gJ_{p,q}$, then looking at an $\mathrm{inl}$-row and $\mathrm{inr}$-column gives

$$
g_{\mathrm{inl}\,i,\mathrm{inr}\,j}
=
-g_{\mathrm{inl}\,i,\mathrm{inr}\,j},
$$

so that entry is zero; looking at an $\mathrm{inr}$-row and $\mathrm{inl}$-column similarly gives

$$
-g_{\mathrm{inr}\,j,\mathrm{inl}\,i}
=
g_{\mathrm{inr}\,j,\mathrm{inl}\,i},
$$

so that entry is also zero. Hence $g\in B_{p,q}$.

## D11. `Formalism.UG.P.maximal_compact_subgroup_compact`

The theorem proves the proposition `Formalism.UG.KpqSubgroupCompact`. Explicitly, for every pair of natural numbers $p,q$, there exists a subgroup

$$
H\le \mathrm{GL}(\operatorname{Fin}p\oplus \operatorname{Fin}q,\mathbb C)
$$

such that, as a set,

$$
H = U_{p,q}\cap B_{p,q},
$$

and such that $H$ is compact.

The proof chooses

$$
H = U_{p,q}\cap C_{\mathrm{GL}}(J_{p,q}^{\mathrm{unit}}),
$$

where $C_{\mathrm{GL}}(J_{p,q}^{\mathrm{unit}})$ is the centralizer in the general linear group of the singleton consisting of the unit `JpqUnit p q` from D9. For a unit $g$, belonging to this centralizer is equivalent, by extensionality of units, to the underlying matrices satisfying

$$
J_{p,q}g=gJ_{p,q}.
$$

By D10, this is equivalent to $g\in B_{p,q}$. Therefore the underlying set of $H$ is indeed $U_{p,q}\cap B_{p,q}$.

For compactness, consider the set $T$ of all matrices $M$ satisfying both

$$
M^*J_{p,q}M=J_{p,q}
\qquad\text{and}\qquad
J_{p,q}M=MJ_{p,q}.
$$

This set is closed, because both conditions are equalities of continuous matrix-valued functions. If $M\in T$, then using $J_{p,q}^2=I$ from D8 and the commutation $J_{p,q}M=MJ_{p,q}$, one computes

$$
M^*M
=
M^*M J_{p,q}^2
=
M^*(MJ_{p,q})J_{p,q}
=
M^*(J_{p,q}M)J_{p,q}
=
(M^*J_{p,q}M)J_{p,q}
=
J_{p,q}J_{p,q}
=
I.
$$

Thus $T$ satisfies the hypotheses of D3. D3 gives compactness of the set of units whose underlying matrix lies in $T$. By D4, the first condition defining $T$ is exactly membership in $U_{p,q}$; by D10, the second condition is exactly membership in $B_{p,q}$. Hence the compact set obtained from D3 is precisely $H=U_{p,q}\cap B_{p,q}$. This proves `Formalism.UG.KpqSubgroupCompact`.

The statement proved contains no maximality assertion; it asserts only the existence of a compact subgroup whose underlying set is $U_{p,q}\cap B_{p,q}$.
