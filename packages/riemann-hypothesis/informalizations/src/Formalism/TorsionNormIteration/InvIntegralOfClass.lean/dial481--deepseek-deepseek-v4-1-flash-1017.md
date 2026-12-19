---
module: "src/Formalism/TorsionNormIteration/InvIntegralOfClass.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines eight named propositions concerning coefficientwise integrality and boundedness of formal power series over normed fields. It does not prove them. The central criterion is the inverse-integrality criterion: if a class of multivariate series contains all substitutions $f(P)$ of zero-constant integral $P$ and satisfies a low-degree coefficient bound, then every zero-constant solution $h$ of $f(h)$ in that class is itself integral. The remaining propositions supply a formal existence statement for compositional solutions, a low-degree coefficient bound for multivariate functional equations, preservation of integrality under substitution, a coefficient bound along powers of $q$, a power congruence, and a Frobenius congruence.

Throughout, $K$ is a normed field with norm $\lVert\cdot\rVert$. For an index set $\iota$, write $K[[X_i:i\in\iota]]$ for the ring of multivariate formal power series, and $K[[X]]$ for univariate formal power series. For $F\in K[[X_i:i\in\iota]]$ and a finitely supported exponent vector $d:\iota\to_0\mathbb N$, write $[d]F$ for the coefficient of $X^d$; for $f\in K[[X]]$ and $n\in\mathbb N$, write $[n]f$ for the coefficient of $X^n$. The constant coefficient is the coefficient at exponent $0$. The total degree of $d$ is $\deg(d)=\sum_i d_i$. Let $n_K$ denote the image of a natural number $n$ in $K$; in particular $p_K$ is the image of $p$.

A norm is nonarchimedean if $\lVert x+y\rVert\le\max(\lVert x\rVert,\lVert y\rVert)$. A univariate series $f$ is integral if $\lVert[n]f\rVert\le1$ for every $n$; a multivariate series $F$ is integral if $\lVert[d]F\rVert\le1$ for every exponent vector $d$. For a ring homomorphism $\sigma:K\to K$, let $U_\sigma$ denote coefficientwise application of $\sigma$ to a univariate series and $V_\sigma$ the coefficientwise application to a multivariate series. For a nonzero natural number $q$, let $E_q:K[[X_i:i\in\iota]]\to K[[X_i:i\in\iota]]$ denote the $K$-algebra endomorphism that substitutes $X_i^q$ for each indeterminate $X_i$ (equivalently, sending each monomial $cX^d$ to $cX^{qd}$). If $f\in K[[X]]$ and $H\in K[[X_i:i\in\iota]]$, then $f(H)$ denotes formal substitution of $H$ for $X$; if $g\in K[[X]]$, then $g(X^q)$ denotes substitution of $X^q$ into $g$.

A univariate series $f$ is of functional-equation type for $(p,q,\sigma)$ if $f-p_K^{-1}(U_\sigma f)(X^q)$ is integral; in this expression one first applies $\sigma$ coefficientwise to $f$ and then substitutes $X^q$. For $q\ne0$, a multivariate series $D$ is of multivariate functional-equation type for $(p,q,\sigma)$ if $D-p_K^{-1}E_q(V_\sigma D)$ is integral; here one first applies $\sigma$ coefficientwise to $D$ and then applies $E_q$. A triple $(p,q,\sigma)$ is a functional-equation setting if $p$ is prime, $q=p^e$ for some integer $e>0$, $\lVert p_K\rVert<1$, and $\sigma$ is a Frobenius lift, meaning that $\lVert\sigma(a)-a^q\rVert\le\lVert p_K\rVert$ for every $a\in K$ with $\lVert a\rVert\le1$.

<!-- lean: Formalism.LT.DivByMv -->
**Definition 1 (Coefficientwise boundedness by a scalar).** Let $K$ be a normed field, $\iota$ an index set, $x\in K$, and $F\in K[[X_i:i\in\iota]]$. The proposition $\operatorname{DivByMv}(x,F)$ asserts that for every finitely supported exponent vector $d:\iota\to_0\mathbb N$, one has $\lVert[d]F\rVert\le\lVert x\rVert$. Thus it is a coefficientwise bound of $F$ by the scalar $x$.

<!-- lean: Formalism.LT.SolveExists -->
**Definition 2 (Existence of a compositional solution).** The proposition $\operatorname{SolveExists}$ asserts the following. For every commutative ring $R$, every finite index set $\iota$, every univariate series $f\in R[[X]]$ with $[0]f=0$ and $[1]f=1$, and every multivariate series $G\in R[[X_i:i\in\iota]]$ with $[0]G=0$, there exists a multivariate series $h\in R[[X_i:i\in\iota]]$ such that $[0]h=0$ and $f(h)=G$.

<!-- lean: Formalism.LT.InvIntegralOfClass -->
**Definition 3 (Inverse-integrality criterion for a class of series).** The proposition $\operatorname{InvIntegralOfClass}$ asserts the following. Let $K$ be a nonarchimedean normed field, let $\iota$ be a finite index set, let $C$ be a predicate on $K[[X_i:i\in\iota]]$, and let $f\in K[[X]]$ satisfy $[0]f=0$ and $[1]f=1$. Assume:

1. $C$ is closed under subtraction: if $C(A)$ and $C(B)$, then $C(A-B)$.
2. For every $P\in K[[X_i:i\in\iota]]$ with $[0]P=0$ and $P$ integral, one has $C(f(P))$.
3. For every $D$ with $C(D)$ and every $N\ge1$, if $[d]D=0$ for all exponent vectors $d$ with $\deg(d)<N$, then $\lVert[d]D\rVert\le1$ for all $d$ with $\deg(d)=N$.

Then every $h\in K[[X_i:i\in\iota]]$ with $[0]h=0$ and $C(f(h))$ is integral.

<!-- lean: Formalism.LT.FunEqLowCoeff -->
**Definition 4 (Low-degree coefficient bound for multivariate functional equations).** The proposition $\operatorname{FunEqLowCoeff}$ asserts the following. Let $K$ be a normed field, $\iota$ an index set, $p,q$ natural numbers with $q\ne0$ and $q\ge2$, and $\sigma:K\to K$ a ring homomorphism. Let $D\in K[[X_i:i\in\iota]]$ be of multivariate functional-equation type for $(p,q,\sigma)$; that is, $D-p_K^{-1}E_q(V_\sigma D)$ is integral. If $N\ge1$ and $[d]D=0$ for every exponent vector $d$ with $\deg(d)<N$, then for every $d$ with $\deg(d)=N$, one has $\lVert[d]D\rVert\le1$.

<!-- lean: Formalism.LT.IntegralSubst -->
**Definition 5 (Integrality is preserved by substitution).** The proposition $\operatorname{IntegralSubst}$ asserts the following. Let $K$ be a nonarchimedean normed field, $\iota$ an index set, $f\in K[[X]]$ an integral univariate series, and $P\in K[[X_i:i\in\iota]]$ a zero-constant integral multivariate series. Then the substitution $f(P)$ is an integral multivariate series.

<!-- lean: Formalism.LT.CoeffBound -->
**Definition 6 (Coefficient bound for a functional equation).** The proposition $\operatorname{CoeffBound}$ asserts the following. Let $K$ be a nonarchimedean normed field of characteristic zero, let $p,q$ be natural numbers, and let $\sigma:K\to K$ be a ring homomorphism such that $(p,q,\sigma)$ is a functional-equation setting. Let $f\in K[[X]]$ satisfy $[0]f=0$ and be of functional-equation type for $(p,q,\sigma)$; that is, $f-p_K^{-1}(U_\sigma f)(X^q)$ is integral. Then for every $n\in\mathbb N$ there exists $k\in\mathbb N$ such that $q^k$ divides $n$ and $\lVert[n]f\rVert\cdot\lVert p_K\rVert^k\le1$.

<!-- lean: Formalism.LT.PowCongr -->
**Definition 7 (Power congruence).** The proposition $\operatorname{PowCongr}$ asserts the following. Let $K$ be a nonarchimedean normed field, $\iota$ an index set, and $p$ a prime natural number. Let $A,B\in K[[X_i:i\in\iota]]$ be integral multivariate series. Suppose that for some $r\ge1$ the difference $A-B$ is coefficientwise bounded by $p_K^r$, i.e. $\operatorname{DivByMv}(p_K^r,A-B)$ holds. Then for every $j,m\in\mathbb N$, the difference $A^{(p^j)m}-B^{(p^j)m}$ is coefficientwise bounded by $p_K^{r+j}$; that is, $\operatorname{DivByMv}(p_K^{r+j},A^{(p^j)m}-B^{(p^j)m})$ holds.

<!-- lean: Formalism.LT.FrobCongr -->
**Definition 8 (Frobenius congruence).** The proposition $\operatorname{FrobCongr}$ asserts the following. Let $K$ be a nonarchimedean normed field of characteristic zero, let $p,q$ be natural numbers with $q\ne0$, and let $\sigma:K\to K$ be a ring homomorphism such that $(p,q,\sigma)$ is a functional-equation setting. Then for every index set $\iota$ and every integral multivariate series $A\in K[[X_i:i\in\iota]]$, the difference $A^q-E_q(V_\sigma A)$ is coefficientwise bounded by $p_K$; that is, $\operatorname{DivByMv}(p_K,A^q-E_q(V_\sigma A))$ holds.
