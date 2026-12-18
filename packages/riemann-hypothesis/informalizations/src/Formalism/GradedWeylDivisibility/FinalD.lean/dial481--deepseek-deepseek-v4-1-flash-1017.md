---
module: "src/Formalism/GradedWeylDivisibility/FinalD.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles the final foundational facts for graded Weyl divisibility. The main themes are: finiteness of the semistandard index set; existence of a semistandard weight basis by monic bideterminants; the covariance and diagonal-weight behaviour of the row action; containment and basis properties for the nabla module; a twist-membership criterion; and the compatibility of bases and lattices with tensor and block actions. The central mechanism is that row actions transport weight bases to bases of nabla and dual Weyl modules, while diagonal row actions rescale weight-homogeneous elements and block actions preserve tensor lattices.

Throughout, for a commutative ring $R$ and natural numbers $k,n$, write $\mathcal P_R(k,n)$ for the polynomial ring in the $k n$ variables $X_{a,t}$ indexed by row $a\in\{1,\ldots,k\}$ and column $t\in\{1,\ldots,n\}$, and write $M_k(R)$ for the ring of $k\times k$ matrices over $R$. The row action $\operatorname{rowAct}_g$ of a matrix $g\in M_k(R)$ is the $R$-algebra endomorphism of $\mathcal P_R(k,n)$ sending $X_{a,t}\mapsto \sum_{b=1}^k g_{a,b} X_{b,t}$. The row-weight grading assigns to a monomial the vector of total degrees in the $k$ rows, and the column-weight grading assigns the vector of total degrees in the $n$ columns. For a commutative ring $R$ and a weight $\nu:\{1,\ldots,n\}\to\mathbb N$, the dual Weyl module $W_R(k,n,\nu)\subseteq\mathcal P_R(k,n)$ consists of polynomials of column weight $\nu$ that are invariant under the formal unipotent column-addition maps $X_{a,j}\mapsto X_{a,j}+u X_{a,l}$ for all $l<j$. Given an algebra map $R\to K$ into a field $K$ and $g\in M_k(K)$, the nabla module $\nabla_R^K(k,n,\nu;g)\subseteq\mathcal P_K(k,n)$ is the preimage under $\operatorname{rowAct}_g$ of the image of $W_R(k,n,\nu)$ under scalar extension $R\to K$; for $m\in\mathbb N$ and $\lambda:\{0,\ldots,m\}\to\mathbb Z$ with last index $\ell=m$, the twisted nabla module is $\nabla^{\mathrm{tw}}_R{}^K(m,\lambda;g)=\det(g)^{-\lambda(\ell)}\nabla_R^K(m+1,m+1,\nu_\lambda;g)$, where $\nu_\lambda(u)=\max(\lambda(u)-\lambda(\ell),0)$. The semistandard index set for $(k,n,\nu)$ is the set of interlaced exponent matrices $m:\{1,\ldots,k\}\times\{1,\ldots,n\}\to\mathbb N$ with column-degree vector $\nu$ (i.e., $\sum_{a=1}^k m(a,t)=\nu(t)$ for all $t$). Here an exponent matrix $m$ is *interlaced* if for every adjacent pair of columns $(l,l+1)$ ($1\le l<n$) and every row $a\in\{1,\ldots,k\}$,
\[
\sum_{b\le a} m(b,l+1) \le \sum_{b<a} m(b,l).
\]
The *column-lex order* on monomials in $\mathcal P_R(k,n)$ orders exponent matrices $m,m':\{1,\ldots,k\}\times\{1,\ldots,n\}\to\mathbb N$ lexicographically in column-major order $(t,a)$—comparing columns $t=1,\ldots,n$ in increasing order and, within each column, rows $a=1,\ldots,k$ in increasing order—so that $m\prec m'$ if and only if $m(a,t)<m'(a,t)$ at the first pair $(a,t)$ in column-major order where $m(a,t)\neq m'(a,t)$. A weight basis for $\nu$ over $R$ with weights $\mu_i$ is an $R$-linearly independent family spanning $W_R(k,n,\nu)$ whose $i$-th element is row-weight homogeneous of weight $\mu_i$. For a finite set $S$, $\operatorname{blockEmb}_s:\mathcal P_B(k,n)\to\mathcal P_B(S\times\{1,\ldots,k\}\times\{1,\ldots,n\})$ renames $X_{a,t}\mapsto X_{s,a,t}$, $\operatorname{blockAct}_G$ is the blockwise algebra endomorphism sending $X_{s,a,t}\mapsto \sum_b (G_s)_{a,b} X_{s,b,t}$ for a family $G=(G_s)_{s\in S}$, and $\operatorname{tensorLat}_A^B(M)$ is the $A$-span of all products $\prod_{s\in S}\operatorname{blockEmb}_s(F_s)$ with $F_s\in M_s$.

<!-- lean: Formalism.GradedWeylDivisibility.sSIdxFinite -->
**Theorem 1 (Finiteness of semistandard indices).** For every natural numbers $k,n$ and every weight $\nu:\{1,\ldots,n\}\to\mathbb N$, the semistandard index set for $(k,n,\nu)$ is finite.

<!-- lean: Formalism.GradedWeylDivisibility.sSBasis -->
**Theorem 2 (Semistandard weight basis).** Let $R$ be a commutative domain, let $k,n$ be natural numbers, and let $\nu:\{1,\ldots,n\}\to\mathbb N$. There exists a family $(b_m)$ indexed by the semistandard index set (whose elements are interlaced exponent matrices $m$ of column weight $\nu$) such that:

- it is a weight basis for $\nu$ with weights given by the row weights of the exponent matrices $m$;
- for every index $m$, the polynomial $b_m$ has leading monomial $m$ with respect to the column-lex order and has leading coefficient $1$;
- there exist a natural number $r$, column lengths $\rho_1,\ldots,\rho_r$ with each $\rho_q\le n$, and strictly increasing maps $J_q:\{1,\ldots,\rho_q\}\to\{1,\ldots,k\}$ such that the shape degree of $\rho$ (defined by $t\mapsto\#\{q\in\{1,\ldots,r\} : t\le\rho_q\}$) is $\nu$ and $b_m$ is the bideterminant of shape $\rho$ with row selections $J_q$ (the product over $q$ of the minors in rows $J_q(1),\ldots,J_q(\rho_q)$ and the first $\rho_q$ columns).

<!-- lean: Formalism.GradedWeylDivisibility.rowActDiagWeight -->
**Theorem 3 (Diagonal row action on weight vectors).** Let $R$ be a commutative ring, let $k,n$ be natural numbers, let $t=(t_a)\in R^k$, let $\mu:\{1,\ldots,k\}\to\mathbb N$, and let $f\in\mathcal P_R(k,n)$. If $f$ is weighted homogeneous of row weight $\mu$, then
\[
\operatorname{rowAct}_{\operatorname{diag}(t)}(f)=\Bigl(\prod_{a=1}^k t_a^{\mu_a}\Bigr) f.
\]

<!-- lean: Formalism.GradedWeylDivisibility.rowActMul -->
**Theorem 4 (Composition of row actions).** Let $R$ be a commutative ring, let $k,n$ be natural numbers, and let $g,h\in M_k(R)$. Then
\[
\operatorname{rowAct}_g\circ\operatorname{rowAct}_h=\operatorname{rowAct}_{h g},
\]
where the composition applies $h$ first and then $g$, and $h g$ is the usual matrix product.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLLe -->
**Theorem 5 (Nabla contained in dual Weyl).** Let $R$ be a commutative ring, let $K$ be a field, and let $R\to K$ be an algebra map. For natural numbers $k,n$, a weight $\nu:\{1,\ldots,n\}\to\mathbb N$, and a matrix $g\in M_k(K)$ with nonzero determinant, every element of $\nabla_R^K(k,n,\nu;g)$ belongs to $W_K(k,n,\nu)$.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLBasis -->
**Theorem 6 (Nabla basis over the base ring).** Let $R$ be a commutative domain, let $K$ be a field, and let $R\to K$ be an injective algebra map. Let $k,n$ be natural numbers, let $\nu:\{1,\ldots,n\}\to\mathbb N$, let $I$ be an index set, let $(b_i)_{i\in I}$ be a weight basis for $\nu$ with weights $\mu_i:\{1,\ldots,k\}\to\mathbb N$, and let $g\in M_k(K)$ be invertible. Then the family
\[
i\longmapsto \operatorname{rowAct}_{g^{-1}}(\iota(b_i))
\]
is linearly independent over $R$, and its $R$-span equals $\nabla_R^K(k,n,\nu;g)$, where $\iota$ is scalar extension from $R$ to $K$.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLKBasis -->
**Theorem 7 (Nabla basis over the field).** With the same hypotheses as in Theorem 6, the family
\[
i\longmapsto \operatorname{rowAct}_{g^{-1}}(\iota(b_i))
\]
is linearly independent over $K$, and its $K$-span equals $W_K(k,n,\nu)$.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLDiag -->
**Theorem 8 (Diagonal twist of a nabla basis).** With the same base hypotheses as in Theorem 6, let $d=(d_a)\in K^k$ have all entries nonzero. Then the normalized family
\[
i\longmapsto \Bigl(\prod_{a=1}^k d_a^{\mu_i(a)}\Bigr)^{-1}\operatorname{rowAct}_{g^{-1}}(\iota(b_i))
\]
is linearly independent over $R$, and its $R$-span equals $\nabla_R^K(k,n,\nu;g\operatorname{diag}(d))$.

<!-- lean: Formalism.GradedWeylDivisibility.nablaLTwMem -->
**Theorem 9 (Twist membership criterion).** Let $R$ be a commutative ring, let $K$ be a field, and let $R\to K$ be an algebra map. Let $m$ be a natural number, let $\lambda:\{0,\ldots,m\}\to\mathbb Z$, and let $g\in M_{m+1}(K)$ have nonzero determinant. For $F\in\mathcal P_K(m+1,m+1)$, let $\ell$ be the last index of $\{0,\ldots,m\}$ and set
\[
\nu_\lambda(u)=\max(\lambda(u)-\lambda(\ell),0).
\]
Then $F\in\nabla^{\mathrm{tw}}_R{}^K(m,\lambda;g)$ if and only if
\[
\det(g)^{\lambda(\ell)}\operatorname{rowAct}_g(F)
\]
lies in the image under scalar extension $R\to K$ of the dual Weyl module $W_R(m+1,m+1,\nu_\lambda)$. Here the exponent $\lambda(\ell)$ is an integer power.

<!-- lean: Formalism.GradedWeylDivisibility.tensorBasis -->
**Theorem 10 (Tensor product of bases).** Let $R$ be a commutative domain, let $K$ be a fraction field of $R$, and let $S$ be a finite set. Let $k,n$ be natural numbers. For each $s\in S$, let $I_s$ be an index set, let $M_s$ be an $R$-submodule of $\mathcal P_K(k,n)$, and let $(b_{s,i})_{i\in I_s}$ be a family that is $R$-linearly independent and spans $M_s$ over $R$. Then the family
\[
i\longmapsto \prod_{s\in S}\operatorname{blockEmb}_s(b_{s,i_s}),
\]
indexed by $i\in\prod_{s\in S}I_s$, is $R$-linearly independent, and its $R$-span equals $\operatorname{tensorLat}_R^K(M)$.

<!-- lean: Formalism.GradedWeylDivisibility.blockActTensor -->
**Theorem 11 (Block action on tensor lattices).** Let $A$ and $B$ be commutative rings, let $A\to B$ be an algebra map, let $S$ be a finite set, let $k,n$ be natural numbers, and let $G_s\in M_k(B)$ for each $s\in S$. Write $G=(G_s)_{s\in S}$. Then:

1. For every $s\in S$ and $F\in\mathcal P_B(k,n)$,
\[
\operatorname{blockAct}_G(\operatorname{blockEmb}_s(F))
=
\operatorname{blockEmb}_s(\operatorname{rowAct}_{G_s}(F)).
\]

2. If $M_s$ and $M'_s$ are $A$-submodules of $\mathcal P_B(k,n)$ and $\operatorname{rowAct}_{G_s}(M_s)\subseteq M'_s$ for every $s\in S$, then
\[
\operatorname{blockAct}_G\bigl(\operatorname{tensorLat}_A^B(M)\bigr)
\subseteq
\operatorname{tensorLat}_A^B(M').
\]
