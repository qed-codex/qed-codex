---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeVariationUnbounded.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.PrimeOrderFinrank", "Formalism.LogVandermondeBounds.StandardLattice.PrimePowerSubgroupTrivial", "Formalism.LogVandermondeBounds.StandardLattice.WordPair"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4dde845f08944968c8fdadb7114a77cc30ac5485fa212e59d2c81de8f4492d32", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 8, "verified": 3, "wrong": 5}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and opens the `Finset` namespace. There are no ambient section variables. The symbols `range`, `univ`, and `Ico` refer to finite sets from `Finset`; sums and products indexed by these sets are finite sums and products. For a natural number $N$, $\operatorname{Fin}(N)$ denotes the standard finite index type with elements $0,\dots,N-1$, and comparisons between elements of $\operatorname{Fin}(N)$ are comparisons of their underlying natural values. The notation `Fin.last n` denotes the last element of $\operatorname{Fin}(n+1)$.

Every type named $F,K,L,R$ in the declarations lies in `Type` (the lowest universe), not in an arbitrary universe. All listed declarations are definitions. The only noncomputable declaration is `vandLog`. The declarations returning `Prop` define propositions; they are not theorems and carry no proof. There are no structure or class declarations in this module.

---

## D1. `Formalism.LogVandermondeBounds.StandardLattice.BlockDimensionIdentities`

This defines a closed proposition. It says: for all natural numbers $k,m,r_S,r$, if

$$
2\le m,\qquad m\text{ is even},\qquad r_S=\frac m2-1,\qquad r=k+1+2r_S,
$$

then, after defining the local function

$$
B(i)=
\begin{cases}
i, & i<r_S,\\
r_S, & r_S\le i<r_S+k+1,\\
i-k, & i\ge r_S+k+1,
\end{cases}
$$

and the natural number

$$
\dim N=\#\{(i,j):0\le i<r,\ 0\le j<r,\ i<j,\ B(i)\ne B(j)\},
$$

the following five equalities hold, in this order and in the integers:

$$
r=k+m-1,
$$

$$
2\dim N=r^2-(k+1)^2-2r_S,
$$

$$
2(r^2-\dim N)-k(k-1)=r^2+3k+1+2r_S,
$$

$$
2k^2-k(k-1)=k(k+1),
$$

$$
\bigl(r^2+3k+1+2r_S\bigr)-k(k+1)=m(2k+m-1).
$$

In these equalities all natural numbers are coerced to integers, and $\dim N$ is also coerced to an integer. The local definitions of $B$ and $\dim N$ are part of the quantified statement.

---

## D2. `Formalism.LogVandermondeBounds.StandardLattice.CardGeneralLinear`

This defines a closed proposition. For every type $F$ in `Type` equipped with a field structure, a finite type structure, and decidable equality, and for every natural number $n$, the following equality holds in the real numbers:

$$
\bigl|\mathrm{GL}_n(F)\bigr|
=
|F|^{\,n(n-1)/2}\cdot |F|^{\,n(n+1)/2}\cdot
\prod_{i=0}^{n-1}\left(1-\bigl(|F|^{-1}\bigr)^{i+1}\right).
$$

Here $\mathrm{GL}_n(F)$ is the general linear group `GL (Fin n) F` of invertible $n\times n$ matrices over $F$. The left side is the cardinality of this group cast to a real number. On the right, $|F|$ is the cardinality of $F$ cast to a real number, and the exponents $n(n-1)/2$ and $n(n+1)/2$ are natural-number exponents. The product runs over $i=0,\dots,n-1$.

---

## D3. `Formalism.LogVandermondeBounds.StandardLattice.CardUnitriangular`

This defines a closed proposition. For every finite field $F$ in `Type` with decidable equality, and every natural number $n$, the natural cardinality of the subtype of $n\times n$ matrices $A$ over $F$ satisfying

$$
(\forall i,j,\ j<i\implies A_{ij}=0)\quad\text{and}\quad(\forall i,\ A_{ii}=1)
$$

is

$$
|F|^{\,n(n-1)/2}.
$$

Thus it counts matrices that are zero strictly below the diagonal and have diagonal entries equal to $1$. The cardinality is `Nat.card` of the subtype, a natural number.

---

## D4. `Formalism.LogVandermondeBounds.StandardLattice.EulerProductBounds`

This defines a closed proposition. For every real number $q$ with $3\le q$, and for every natural number $n$,

$$
\frac12
\le
\prod_{i=0}^{n-1}\left(1-(q^{-1})^{i+1}\right)
\le
1.
$$

Both inequalities are in the real numbers. The product is over $i=0,\dots,n-1$, and $q^{-1}$ is the real inverse of $q$.

---

## D5. `Formalism.LogVandermondeBounds.StandardLattice.CardStabilizerVector`

This defines a closed proposition. For every finite field $F$ in `Type` with decidable equality, every natural number $n$, and every vector $v:\operatorname{Fin}(n)\to F$ with $v\ne 0$, consider the subtype of matrices $A\in \mathrm{GL}_n(F)$ such that the row vector $v$ multiplied by the underlying matrix of $A$ equals $v$. The proposition states

$$
\#\{A\in \mathrm{GL}_n(F): vA=v\}\cdot\bigl(|F|^n-1\bigr)
=
|\mathrm{GL}_n(F)|.
$$

The multiplication and equality are in the natural numbers. The condition $vA=v$ uses row-vector multiplication `Matrix.vecMul`.

---

## D6. `Formalism.LogVandermondeBounds.StandardLattice.PrimeOrderFinrank`

This defines a closed proposition. For every type $K$ in `Type` equipped with a field structure and a number-field structure, for all natural numbers $n,g$, and for every $n\times n$ matrix $A$ over $K$, if

$$
g\text{ is prime},\qquad A^g=1,\qquad A\ne 1,
$$

then

$$
g-1\le \operatorname{finrank}_{\mathbb Q}(K)\cdot n.
$$

Here $A^g=1$ means the $g$-th matrix power of $A$ is the identity matrix, and $A\ne1$ means $A$ is not the identity matrix. The quantity $\operatorname{finrank}_{\mathbb Q}(K)$ is the dimension of $K$ as a vector space over $\mathbb Q$. The inequality is in the natural numbers.

---

## D7. `Formalism.LogVandermondeBounds.StandardLattice.PrimePowerSubgroupTrivial`

This defines a closed proposition. For every number field $K$ in `Type`, every natural numbers $n,g$, and every subgroup $\Gamma$ of $\mathrm{GL}_n(K)$, if

$$
g\text{ is prime},\qquad \Gamma\text{ is finite},\qquad
\exists e\in\mathbb N,\ |\Gamma|=g^e,\qquad
\operatorname{finrank}_{\mathbb Q}(K)\cdot n<g-1,
$$

then $\Gamma$ is the trivial subgroup:

$$
\Gamma=\bot.
$$

The cardinality $|\Gamma|$ is `Nat.card Γ`, and the inequality is in the natural numbers.

---

## D8. `Formalism.LogVandermondeBounds.StandardLattice.vandLog`

This is a noncomputable definition. It has an implicit natural number parameter $N$ and an explicit function parameter $u:\operatorname{Fin}(N)\to\mathbb R$. It defines the real number

$$
\operatorname{vandLog}(u)
=
\sum_{a\in \operatorname{Fin}(N)}
\ \sum_{\substack{b\in \operatorname{Fin}(N)\\ a<b}}
\log(u_a-u_b),
$$

where $\log$ is the real logarithm. There are no positivity or monotonicity assumptions on $u$. If $N=0$, the sum is empty and equals $0$.

---

## D9. `Formalism.LogVandermondeBounds.StandardLattice.WordPair`

This defines a predicate with explicit parameters

$$
n:\mathbb N,\qquad \Delta:\mathbb R,\qquad u,u':\operatorname{Fin}(n+2)\to\mathbb R.
$$

The proposition `WordPair n Δ u u'` is the conjunction, in order, of the following conditions:

1. $0<\Delta$.
2. For all $a,b\in\operatorname{Fin}(n+2)$, if $a<b$, then $1\le u(a)-u(b)$.
3. For all $a,b\in\operatorname{Fin}(n+2)$, if $a<b$, then $1\le u'(a)-u'(b)$.
4. For all $i\in\operatorname{Fin}(n+2)$, $|u(i)-u'(i)|\le \Delta$.
5. $u(0)=u'(0)$.
6. $u(n+1)=u'(n+1)$, i.e. the values at the last index `Fin.last (n+1)` are equal.
7. For all $i,j\in\operatorname{Fin}(n+2)$, if $1\le i$, $j=i+1$ as natural values, and $j\le n$, then both

$$
3\Delta\le u(i)-u(j)
\quad\text{and}\quad
3\Delta\le u'(i)-u'(j).
$$

The last condition therefore controls the interior consecutive gaps from index $1$ through index $n$.

---

## D10. `Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariation`

This defines a closed proposition. For every natural number $n$, every real number $\Delta$, and every pair of sequences $u,u':\operatorname{Fin}(n+2)\to\mathbb R$, if `WordPair n Δ u u'` holds, then

$$
|\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|
\le
6(n+2)\bigl(1+\log(n+2)\bigr)+2\log(1+\Delta).
$$

Here $\log$ is the real logarithm, and $n+2$ is coerced to a real number where needed.

---

## D11. `Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariationOfLogLe`

This defines a closed proposition. For every natural number $n$, every real number $\Delta$, and every pair of sequences $u,u':\operatorname{Fin}(n+2)\to\mathbb R$, if `WordPair n Δ u u'` holds and

$$
\log(1+\Delta)\le n+2,
$$

then

$$
|\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|
\le
8(n+2)\bigl(1+\log(n+2)\bigr).
$$

Again $\log$ is the real logarithm, and $n+2$ is coerced to a real number on the right side.

---

## D12. `Formalism.LogVandermondeBounds.StandardLattice.LogVandermondeVariationUnbounded`

This defines a closed proposition. For every real number $M$, there exist a real number $\Delta$ and sequences $u,u':\operatorname{Fin}(4)\to\mathbb R$ such that

$$
1\le \Delta,\qquad
\operatorname{WordPair}(2,\Delta,u,u'),\qquad
M\le |\operatorname{vandLog}(u)-\operatorname{vandLog}(u')|.
$$

The sequences have length $4$, because `WordPair` is applied with $n=2$.

---

## D13. `Formalism.LogVandermondeBounds.StandardLattice.CardBilinearLevel`

This defines a closed proposition. For every finite field $F$ in `Type` with decidable equality, every natural number $M$, and every $\beta\in F$, if

$$
1\le M,\qquad \beta\ne 0,
$$

then the cardinality of the set of ordered pairs of vectors

$$
(x,y)\in F^M\times F^M
\quad\text{such that}\quad
\sum_{i\in\operatorname{Fin}(M)} x_i y_i=\beta
$$

is

$$
|F|^{\,M-1}\bigl(|F|^M-1\bigr).
$$

The cardinality is a natural number.

---

## D14. `Formalism.LogVandermondeBounds.StandardLattice.CardHermitianLevel`

This defines a closed proposition. For every finite field $L$ in `Type` with decidable equality, all natural numbers $q,M$, and every $\beta\in L$, if

$$
|L|=q^2,\qquad 1\le M,\qquad \beta\ne0,\qquad \beta^q=\beta,
$$

then, as an integer,

$$
\#\left\{x:\operatorname{Fin}(M)\to L
\ \middle|\
\sum_{i\in\operatorname{Fin}(M)} x_i^{\,q+1}=\beta
\right\}
=
q^{M-1}\bigl(q^M-(-1)^M\bigr).
$$

The left side is the cardinality of the subtype cast to $\mathbb Z$. The powers on the right are integer powers.

---

## D15. `Formalism.LogVandermondeBounds.StandardLattice.VandermondeAppendNeg`

This defines a closed proposition. For every commutative ring $R$ in `Type`, all natural numbers $a,m$, every sequence $v:\operatorname{Fin}(a)\to R$, and every sequence $b:\operatorname{Fin}(m)\to R$, let

$$
w=\operatorname{append}(v,(-b_0,-b_1,\dots,-b_{m-1}))
$$

be the sequence of length $a+m$ obtained by appending $v$ with the negated sequence of $b$. Then

$$
\prod_{i\in\operatorname{Fin}(a+m)}
\prod_{\substack{j\in\operatorname{Fin}(a+m)\\ i<j}}
(w_i-w_j)
=
\left(
\prod_{i\in\operatorname{Fin}(a)}
\prod_{\substack{j\in\operatorname{Fin}(a)\\ i<j}}
(v_i-v_j)
\right)
\left(
\prod_{i\in\operatorname{Fin}(m)}
\prod_{\substack{j\in\operatorname{Fin}(m)\\ i<j}}
(b_j-b_i)
\right)
\left(
\prod_{i\in\operatorname{Fin}(a)}
\prod_{j\in\operatorname{Fin}(m)}
(v_i+b_j)
\right).
$$

The equality is in $R$. Empty products are equal to $1$.

---

## D16. `Formalism.LogVandermondeBounds.StandardLattice.ProdFactorialShift`

This defines a closed proposition. For all natural numbers $k,r$, if $k\le r$, then

$$
\left(\prod_{M=k+1}^{r} (M-1)!\right)
\cdot
\left(\prod_{i=0}^{k-1} i!\right)
=
\prod_{i=0}^{r-1} i!.
$$

More exactly, the first product is over $M$ in the half-open natural interval `Ico (k+1) (r+1)`, i.e. $k+1\le M<r+1$, equivalently $k+1\le M\le r$. The equality is in the natural numbers.
