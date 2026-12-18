---
module: "src/Formalism/LogVandermondeBounds/EvenOddPowerQuotientEqualityCases.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Below we state, without proof, a collection of named propositions and four auxiliary coefficient functions. The main arithmetic statements are a lower bound for the even-odd power quotient
$$\frac{(m^2)^u+m(m^2)^v}{m^2-1}-(u+v+1),$$
two recorded equality cases, and a Legendre-type factorial valuation bound. Four rational coefficient functions $L,G,A,B$ are then defined, followed by two identities relating them for each prime and a determinant phase identity for $1-\delta^{-1}$ when $\delta$ is unitary. The quotient and coefficient identities are formulated over the rationals, the Legendre bound is a natural-number inequality, and the determinant statement is over the complex numbers.

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientLowerBound -->
**Proposition (Lower bound for the even-odd power quotient).** For all natural numbers $m,u,v$ with $m\ge2$, $u\le v$, and $(u,v)\ne(0,0)$, the proposition asserts the rational inequality
$$m-2+\frac{1}{m-1}\le \frac{(m^2)^u+m(m^2)^v}{m^2-1}-(u+v+1).$$

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientEqualityCases -->
**Proposition (The two equality cases).** For every natural number $r\ge2$, the proposition asserts both rational equalities
$$\frac{(r^2)^0+r(r^2)^1}{r^2-1}-(0+1+1)=r-2+\frac{1}{r-1},$$
$$\frac{(r^2)^1+r(r^2)^1}{r^2-1}-(1+1+1)=r-2+\frac{1}{r-1}.$$

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.LegendreFactorialBound -->
**Proposition (Legendre factorial bound).** For every prime $q$ and every natural number $w\ge1$, the proposition asserts the natural-number inequality
$$(q-1)v_q(w!)\le w-1,$$
where $v_q(w!)$ denotes the $q$-adic valuation of $w!$ (the exponent of $q$ in the prime factorization of $w!$).

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.coefL -->
**Definition (Coefficient $L$).** For natural numbers $p$ and $a$, define $L(p,a)\in\mathbb Q$ as follows. If there exists a natural number $k$ with $a=(p^2)^k$, choose one such $k$ and set
$$L(p,a)=\frac{1}{p^k};$$
otherwise set $L(p,a)=0$. The choice of $k$ is fixed when it is not unique.

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.coefG -->
**Definition (Coefficient $G$).** For natural numbers $p$ and $a$, define $G(p,a)\in\mathbb Q$ as follows. If there exists a natural number $l$ with $a=p(p^2)^l$, choose one such $l$ and set
$$G(p,a)=\frac{1}{p^{l+1}};$$
otherwise set $G(p,a)=0$. The choice of $l$ is fixed when it is not unique.

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.coefA -->
**Definition (Coefficient $A$).** For natural numbers $p,a,b$, define $A(p,a,b)\in\mathbb Q$ as follows. If there exist natural numbers $i,j$ with $i\le j$, $a=(p^2)^i$, and $b=p(p^2)^j$, choose one such pair $(i,j)$ and set
$$A(p,a,b)=\frac{1}{p^{i+j+1}};$$
otherwise set $A(p,a,b)=0$. The choice of the pair is fixed when it is not unique.

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.coefB -->
**Definition (Coefficient $B$).** For natural numbers $p,a,b$, define
$$B(p,a,b)=A(p,b,a).$$

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.LogarithmSeriesIdentities -->
**Proposition (Logarithm series identities).** For every prime $p$, the proposition asserts two identities. First, for every natural number $a$,
$$
\begin{cases}
G(p,a/p), & p\mid a,\\
0, & p\nmid a,
\end{cases}
=
L(p,a)-
\begin{cases}
1, & a=1,\\
0, & a\ne1.
\end{cases}
$$
Second, for all natural numbers $a,b$,
$$
\begin{cases}
A(p,a/p,b/p), & p\mid a \text{ and } p\mid b,\\
0, & \text{otherwise},
\end{cases}
=
p\bigl(G(p,a)L(p,b)-B(p,a,b)\bigr).
$$
Here the scalar $p$ on the right is viewed in $\mathbb Q$.

<!-- lean: Formalism.LogVandermondeBounds.TaylorLogMetric.UnitaryDeterminantPhase -->
**Proposition (Unitary determinant phase).** Let $n$ be a natural number and let $\delta$ be an $n\times n$ unitary complex matrix ($\delta^*\delta=1$). If $\det(1-\delta^{-1})\ne0$, then the proposition asserts
$$
\frac{\overline{\det(1-\delta^{-1})}}{\det(1-\delta^{-1})}
=
(-1)^n\det\delta,
$$
where $1$ is the identity matrix, $\delta^{-1}$ is the inverse matrix, the bar denotes complex conjugation, and the right-hand side is viewed in $\mathbb C$.
