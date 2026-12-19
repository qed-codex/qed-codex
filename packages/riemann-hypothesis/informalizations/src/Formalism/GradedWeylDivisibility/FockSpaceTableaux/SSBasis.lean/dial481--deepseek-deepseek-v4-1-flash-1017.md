---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSBasis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the semistandard basis theorem, namely the proposition `SSBasis`. It states that for every commutative domain $R$, every pair of natural numbers $k,n$, and every composition vector $\nu$ on an $n$-element set, the dual Weyl module inside the polynomial ring in variables indexed by pairs $(a,t)$ has a basis indexed by the admissible exponents `ssIdx k n ν`, consisting of bideterminants whose column-lexicographic leading exponents are exactly the indexing exponents and whose leading coefficients are $1$. The central idea is to choose, for each admissible exponent, a semistandard bideterminant with that exponent, then use triangular elimination with respect to the column-lexicographic monomial order to prove spanning; the prescribed leading exponents and monicity give linear independence.

## Setting

Let $R$ be a commutative domain. Let $k,n\in\mathbb N$, and let $\nu:\operatorname{Fin} n\to\mathbb N$. The polynomial ring is $R[x_{a,t}]$ with variables indexed by $(a,t)\in\operatorname{Fin} k\times\operatorname{Fin} n$. A monomial exponent $m:\operatorname{Fin} k\times\operatorname{Fin} n\to_0\mathbb N$ satisfies `Interlaced` if for all adjacent columns $l,j\in\operatorname{Fin} n$ with $j=l+1$ and every $a\in\operatorname{Fin} k$, $\sum_{b\le a} m(b,j)\le \sum_{b<a} m(b,l)$. The index set `ssIdx k n ν` is the set of exponents $m$ that satisfy `Interlaced` and have column sums $\sum_{a} m(a,t)=\nu(t)$ for every $t\in\operatorname{Fin} n$; for $\alpha\in\operatorname{ssIdx}\,k\,n\,\nu$, write $e(\alpha)$ for its underlying exponent.

The submodule `dualWeyl R k n ν` consists of polynomials of column weight $\nu$ (i.e. weighted homogeneous for `colW k n` sending $(a,t)$ to the $t$-th standard basis vector) that are invariant under all upper-triangular column-addition maps $x_{a,j}\mapsto x_{a,j}+T x_{a,l}$ ($l<j$) into $R[x_{a,t},T]$, where $T$ is a formal indeterminate (i.e., each map agrees on the polynomial with the natural inclusion $R[x_{a,t}]\hookrightarrow R[x_{a,t},T]$). The column-lexicographic monomial order `colLex k n` orders exponents lexicographically in column-major order. The row weight `rowW k n` assigns to $(a,t)$ the $a$-th standard basis vector in $\mathbb N^k$, and `rowWt m` is the row-degree vector $a\mapsto \sum_t m(a,t)$. For a tuple of row lengths $\sigma:\operatorname{Fin} K\to\mathbb N$ with $\sigma_i\le n$, `shapeDeg σ` is the composition $t\mapsto \#\{i : t < \sigma_i\}$. For row maps $J_i:\operatorname{Fin}(\sigma_i)\to\operatorname{Fin} k$, the initial minor $\operatorname{initMinor}_R(J_i)$ is the determinant of the $\sigma_i\times\sigma_i$ matrix with $(p,q)$-entry $x_{J_i(p),q}$ ($p,q\in\operatorname{Fin}(\sigma_i)$), the bideterminant $\operatorname{bideterminant}_R(\sigma,J)$ is the product $\prod_{i\in\operatorname{Fin} K}\operatorname{initMinor}_R(J_i)\in R[x_{a,t}]$, and `bidetExp σ ... J` is the exponent $\sum_{i}\sum_{p<\sigma_i} \delta_{(J_i(p),p)}$ of the diagonal product of these initial minors.

## Preliminary Facts Used in the Proof

**Lemma 1 (Existence of a bideterminant for each admissible exponent).** For every index $\alpha$ in `ssIdx k n ν`, there exist a natural number $K$, row lengths $\sigma_i$ with $\sigma_i\le n$ for all $i$, and strictly increasing row maps $J_i$ from a set of size $\sigma_i$ into a set of size $k$, such that `shapeDeg σ = ν` and the exponent `bidetExp σ ... J` of $\operatorname{bideterminant}_R(\sigma,J)$ equals $e(\alpha)$. This is the content of `sSYTExists` applied to the admissibility data carried by $\alpha$.

**Lemma 2 (Degree and leading coefficient of a bideterminant).** For a shape $\sigma$ with $\sigma_i\le n$ and strictly increasing row maps $J_i$, the bideterminant $\operatorname{bideterminant}_R(\sigma,J)$ has `colLex` degree equal to its exponent `bidetExp σ ... J` and has `colLex` leading coefficient $1$. This is `column_lex_bideterminant`.

**Lemma 3 (Membership in the dual Weyl module).** If `shapeDeg σ = ν`, then $\operatorname{bideterminant}_R(\sigma,J)$ lies in `dualWeyl R k n ν`. This is `bidetMem`.

**Lemma 4 (Linear independence from distinct monic leading degrees).** If a family of polynomials over $R$ has pairwise distinct `colLex` degrees and every leading coefficient is $1$, then the family is linearly independent over $R$. This is `ldbasis_linearIndependent`.

**Lemma 5 (Admissibility of leading exponents).** If $p$ is a nonzero element of `dualWeyl R k n ν`, then its `colLex` degree exponent satisfies the imported interlacing condition `Interlaced` and has column sums equal to $\nu$: for each column $t$, the sum of the exponent over the row index $a$ equals $\nu(t)$. The interlacing assertion is `leadInterlaced`; the column-sum assertion is `colSums`, using that the degree exponent lies in the support of $p$ because $p\ne0$.

**Lemma 6 (Leading-term cancellation lowers degree).** Let $p$ be a nonzero polynomial, and let $B$ have the same `colLex` degree as $p$ and leading coefficient $1$. If $\lambda$ is the `colLex` leading coefficient of $p$ and $p-\lambda B\ne0$, then $p-\lambda B$ has strictly smaller `colLex` degree than $p$. This is `lcassem_sub_lt`.

**Lemma 7 (Weighted homogeneity of bideterminants).** Any bideterminant is weighted homogeneous for `rowW k n`; if its exponent is $e$, then its weight is `rowWt e`. This follows from `ldbasis_bidet_rowHom` and `ldbasis_rowWt_bidetExp`.

## Theorem (Semistandard basis)

For every commutative domain $R$, all $k,n\in\mathbb N$, and every $\nu$ on an $n$-element set, there exists a family
$$
(b_\alpha)_{\alpha\in \texttt{ssIdx}\, k\, n\, \nu}
$$
in the polynomial ring over $R$ such that:

1. The predicate `IsWeightBasis R k n ν b (fun α => rowWt e(α))` holds. In the proof this amounts to three assertions: the family $(b_\alpha)$ is linearly independent over $R$, its span is exactly `dualWeyl R k n ν`, and each $b_\alpha$ is weighted homogeneous with respect to `rowW k n` with weight `rowWt e(α)`.

2. For every index $\alpha$, under the column-lexicographic order `colLex k n`, one has
$$
\deg(b_\alpha)=e(\alpha)
\qquad\text{and}\qquad
\operatorname{lc}(b_\alpha)=1.
$$

3. For every index $\alpha$, there exist $K\in\mathbb N$, row lengths $\sigma_i\le n$, and strictly increasing row maps $J_i$ such that `shapeDeg σ = ν` and $b_\alpha = \operatorname{bideterminant}_R(\sigma,J)$.

## Proof

Choose, for each index $\alpha$, the shape data $\sigma$ and strictly increasing row maps $J_i$ supplied by Lemma 1, and define $b_\alpha = \operatorname{bideterminant}_R(\sigma,J)$. Lemma 2 gives
$$
\deg(b_\alpha)=e(\alpha)
\qquad\text{and}\qquad
\operatorname{lc}(b_\alpha)=1.
$$
Lemma 3, together with the chosen equality `shapeDeg σ = ν`, gives $b_\alpha\in$ `dualWeyl R k n ν`.

For linear independence, suppose two basis elements $b_\alpha$ and $b_\beta$ have the same `colLex` degree. By the degree formula, $e(\alpha)=e(\beta)$. Since $\alpha$ and $\beta$ are indices with the same exponent coordinate, they are equal. Thus the family has pairwise distinct degrees, and Lemma 4 gives linear independence over $R$.

For spanning, first observe that every $b_\alpha$ lies in `dualWeyl R k n ν`, so the span of the family is contained in this submodule. Conversely, take $p\in$ `dualWeyl R k n ν`. Prove $p$ lies in the span by well-founded induction on the `colLex` degree class. If $p=0$, this is immediate. Otherwise let $e=\deg(p)$. By Lemma 5, the exponent $e$ satisfies the interlacing condition and has column sums $\nu$; hence it determines an index $\alpha$ with $e(\alpha)=e$. The corresponding $b_\alpha$ has the same `colLex` degree $e$ and leading coefficient $1$. Let $\lambda$ be the `colLex` leading coefficient of $p$ and set
$$
p'=p-\lambda b_\alpha.
$$
Since `dualWeyl R k n ν` is a submodule and both $p$ and $b_\alpha$ lie in it, also $p'\in$ `dualWeyl R k n ν`. If $p'=0$, then $p=\lambda b_\alpha$ is in the span. If $p'\ne0$, Lemma 6 gives that $p'$ has strictly smaller `colLex` degree than $p$. By the induction hypothesis, $p'$ lies in the span; since $p=p'+\lambda b_\alpha$, also $p$ lies in the span. Therefore the span of the family equals `dualWeyl R k n ν`.

Finally, for weighted homogeneity, Lemma 7 shows that each bideterminant $b_\alpha$ is weighted homogeneous for `rowW k n`; because its exponent is $e(\alpha)$, its weight is `rowWt e(α)`. Thus all three requirements of `IsWeightBasis` hold, and the additional degree, leading-coefficient, and bideterminant-shape properties hold by construction. This proves `SSBasis`.
