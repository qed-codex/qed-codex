---
module: "src/Formalism/LocalToGlobal/ProjectiveLattices/ExistsOfValILeOne.lean"
declarations: ["Formalism.L2.Pj.upper_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e813e363a0763bf00592acb300bbba2d383e2c9ab053a82aaec639d06bd6e00e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 1, "wrong": 4}
---

# Setting

Throughout, $V$ and $F$ are types in Lean’s `Type` (not in an arbitrary universe). The ambient assumptions, all implicit, are:

- $V$ is a commutative ring, an integral domain, and a discrete valuation ring;
- $F$ is a field;
- there is an algebra structure $V \to F$;
- $F$ is a fraction ring of $V$.

Let $\iota : V \to F$ denote the algebra map. The module is a noncomputable section in the namespace `Formalism.L2.Pj`, and it opens names from `Matrix` and `IsDedekindDomain`. For a natural number $n$, write $M_n(R)$ for the ring of $n \times n$ matrices over $R$ with rows and columns indexed by $\operatorname{Fin} n$. A matrix is called upper triangular when its $(i,j)$-entry is zero whenever $j<i$; in Lean this is `BlockTriangular id`. “Unit” means unit in the relevant ring.

## D1. `Formalism.L2.Pj.valI`

This is an abbreviation with one explicit parameter $V$. The field $F$ and all ambient assumptions are implicit. It defines

$$
\operatorname{valI}_V : \operatorname{Valuation}\bigl(F,\ \operatorname{WithZero}(\operatorname{Multiplicative}\mathbb Z)\bigr)
$$

to be the valuation on $F$ associated to the maximal ideal of the discrete valuation ring $V$:

$$
\operatorname{valI}_V
=
(\operatorname{maximalIdeal} V).\operatorname{valuation} F.
$$

Its values lie in the value group $\operatorname{WithZero}(\operatorname{Multiplicative}\mathbb Z)$. The declaration is noncomputable.

## D2. `Formalism.L2.Pj.exists_of_valI_le_one`

With $V,F$ and all ambient assumptions implicit, let $x\in F$ be implicit and let $h$ be the explicit hypothesis

$$
\operatorname{valI}_V(x)\le 1.
$$

Then there exists $a\in V$ such that

$$
\iota(a)=x.
$$

Equivalently, every element of $F$ whose valuation at the maximal ideal of $V$ is at most $1$ lies in the image of $V$ under the algebra map.

In the proof, one first shows that every height-one prime of $V$ is equal to the maximal ideal. For such a prime $w$, this follows by extensionality of height-one primes and the fact that a maximal ideal in the local ring is the unique maximal ideal. Using this equality for all height-one primes, the hypothesis $h$ gives the valuation-at-every-height-one-prime condition required by `IsDedekindDomain.HeightOneSpectrum.mem_integers_of_valuation_le_one`. Applying that result to $F$ and $x$ produces an element $a\in V$ with $\iota(a)=x$, as required.

## D3. `Formalism.L2.Pj.exists_clear_col`

Let $n$ be a natural number (implicit), let $A\in M_{n+1}(F)$ be explicit, and let the explicit hypothesis be

$$
\det(A)\ne 0.
$$

Then there exists a matrix $Q\in M_{n+1}(V)$ such that

$$
\operatorname{det}(Q)\text{ is a unit of }V,
$$

and such that for every $i\in \operatorname{Fin} n$,

$$
\bigl(\iota(Q)\,A\bigr)_{i+1,\,0}=0.
$$

Here $\iota(Q)$ is the matrix over $F$ obtained by applying the algebra map entrywise to $Q$. Thus left multiplication by the mapped matrix $\iota(Q)$ clears the first column of $A$ below the top entry.

The proof proceeds as follows. One chooses a row $p$ for which the value $\operatorname{valI}_V(A_{r,0})$ is maximal among all rows $r$. Since $\det(A)\ne0$, the first column is not identically zero, using `Matrix.det_eq_zero_of_column_eq_zero`. The maximality of $p$, together with the zero characterization of the valuation, implies $A_{p,0}\ne0$. Let $\sigma$ be the transposition of rows $0$ and $p$, and let $P$ be the corresponding permutation matrix. For each row $i$, the quotient

$$
A_{\sigma(i),0}/A_{p,0}
$$

has valuation at most $1$ by maximality of $p$. By D2, one can choose $c_i\in V$ with

$$
\iota(c_i)=A_{\sigma(i),0}/A_{p,0}.
$$

Define a lower unitriangular matrix $E$ by $E_{ii}=1$, $E_{i0}=-c_i$ for $i\ne0$, and all other entries $0$. Set

$$
Q=E P.
$$

The determinant of $E$ is $1$ by lower triangularity, and the determinant of $P$ is a sign, hence a unit; therefore $\det(Q)$ is a unit. For the first-column condition, compute that $(\iota(P)A)_{r,0}=A_{\sigma(r),0}$. Then in row $i+1$ of $\iota(E)\iota(P)A$, the only contributing terms give

$$
A_{\sigma(i+1),0}-c_{i+1}A_{p,0}=0
$$

by the choice of $c_{i+1}$. Hence all required entries below the top of the first column vanish.

## D4. `Formalism.L2.Pj.iwasawa`

For every natural number $n$ (implicit), every matrix $A\in M_n(F)$ (explicit), and every explicit hypothesis

$$
\det(A)\ne0,
$$

there exist matrices $k\in M_n(V)$ and $U\in M_n(F)$ such that:

1. $\det(k)$ is a unit of $V$;
2. $U$ is upper triangular, i.e. `U.BlockTriangular id`;
3. $U_{ii}\ne0$ for every $i$;
4. 

$$
A=\iota(k)\,U.
$$

The proof is by induction on $n$. For $n=0$, the matrix ring has only the empty matrix; one takes $k$ to be the identity matrix over $V$ and $U=A$. All triangular and diagonal conditions are vacuous, and the equality is immediate.

For the induction step from $n$ to $n+1$, apply D3 to $A$ to obtain $Q\in M_{n+1}(V)$ with unit determinant and with the first column of

$$
B:=\iota(Q)A
$$

zero below the top entry. Expanding the determinant along the first column gives

$$
\det(B)=B_{0,0}\cdot \det(B_{>0,>0}),
$$

where $B_{>0,>0}$ is the submatrix obtained by deleting row $0$ and column $0$. Since

$$
\det(B)=\det(\iota(Q))\det(A)
=\iota(\det Q)\det(A),
$$

and both factors are nonzero, $\det(B)\ne0$. Hence $B_{0,0}\ne0$, and the lower-right submatrix $B_{>0,>0}$ also has nonzero determinant.

Apply the induction hypothesis to $B_{>0,>0}$. This gives $k'\in M_n(V)$ and $U'\in M_n(F)$ such that $\det(k')$ is a unit, $U'$ is upper triangular, all diagonal entries of $U'$ are nonzero, and

$$
B_{>0,>0}=\iota(k')U'.
$$

Form the block matrices

$$
K=\begin{pmatrix}1&0\\0&k'\end{pmatrix}\in M_{n+1}(V),
\qquad
U=\begin{pmatrix}B_{0,0}&B_{0,1}&\cdots&B_{0,n}\\
0&&&\\
\vdots&&U'&\\
0&&&
\end{pmatrix}\in M_{n+1}(F),
$$

so the first row of $U$ is the first row of $B$, the first column of $U$ below the top entry is zero, and the lower-right block is $U'$. One verifies that

$$
\iota(K)U=B
$$

by checking the top row, the cleared lower part of the first column, and the lower-right block. Also $\det(K)=\det(k')$ by expansion along the first column.

Finally take

$$
k=Q^{-1}K\in M_{n+1}(V).
$$

Since $\det(Q)$ is a unit, $\det(Q^{-1})$ is a unit, and $\det(K)=\det(k')$ is a unit, it follows that $\det(k)$ is a unit. The matrix $U$ is upper triangular with nonzero diagonal entries by construction from $U'$ and $B_{0,0}\ne0$. The equality $A=\iota(k)U$ follows from

$$
\iota(k)U
=\iota(Q^{-1})\iota(K)U
=\iota(Q^{-1})B
=\iota(Q^{-1})\iota(Q)A
=\iota(Q^{-1}Q)A
=A.
$$

## D5. `Formalism.L2.Pj.upper_inv`

Let $m$ be a natural number (implicit), let $U\in M_m(F)$ be explicit, let $h_U$ be the explicit hypothesis that $U$ is upper triangular (`U.BlockTriangular id`), and let $h_d$ be the explicit hypothesis that

$$
U_{ii}\ne0
$$

for every $i$. Then

$$
U^{-1}
$$

is upper triangular, every diagonal entry of $U^{-1}$ is nonzero, and

$$
U U^{-1}=1.
$$

Here $U^{-1}$ is the nonsingular matrix inverse over the field $F$.

The proof first shows $\det(U)\ne0$. Since $U$ is upper triangular, its determinant is the product of its diagonal entries; because every diagonal entry is nonzero and $F$ is a field, the product is nonzero. Thus $\det(U)$ is a unit of $F$, so the nonsingular inverse $U^{-1}$ exists.

The upper triangularity of $U^{-1}$ follows from `Matrix.blockTriangular_inv_of_blockTriangular` applied to $U$. To prove that $(U^{-1})_{ii}\ne0$, use

$$
(U^{-1}U)_{ii}=1,
$$

which is the left-inverse identity for the nonsingular inverse. Expanding the $(i,i)$-entry of $U^{-1}U$ as a sum over $k$, the terms with $k<i$ vanish because $U^{-1}$ is upper triangular, and the terms with $k>i$ vanish because $U$ is upper triangular. Only the $k=i$ term remains, so

$$
(U^{-1})_{ii}U_{ii}=1.
$$

Since $U_{ii}\ne0$, this forces $(U^{-1})_{ii}\ne0$. Finally, the right-inverse identity

$$
U U^{-1}=1
$$

is the standard `Matrix.mul_nonsing_inv` identity for a matrix whose determinant is a unit.

## D6. `Formalism.L2.Pj.iwasawa'`

For every natural number $n$ (implicit), every matrix $A\in M_n(F)$ (explicit), and every explicit hypothesis

$$
\det(A)\ne0,
$$

there exist matrices $k\in M_n(V)$ and $N\in M_n(F)$ such that:

1. $\det(k)$ is a unit of $V$;
2. $N$ is upper triangular, i.e. `N.BlockTriangular id`;
3. $N_{ii}\ne0$ for every $i$;
4. 

$$
A N=\iota(k).
$$

The proof applies D4 to $A$, obtaining $k\in M_n(V)$ and an upper triangular matrix $U\in M_n(F)$ with nonzero diagonal entries, unit determinant for $k$, and

$$
A=\iota(k)U.
$$

Then apply D5 to $U$. It gives that $U^{-1}$ is upper triangular, has nonzero diagonal entries, and satisfies $U U^{-1}=1$. Take

$$
N=U^{-1}.
$$

Then the required triangularity and diagonal conditions for $N$ hold by D5, and

$$
A N
=(\iota(k)U)U^{-1}
=\iota(k)(U U^{-1})
=\iota(k).
$$

Thus $A N=\iota(k)$, as required.
