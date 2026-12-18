---
module: "src/Formalism/JacquetSubsetSums/JacquetSubsetSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement-only collection of ten declarations: two explicit auxiliary functions and eight named propositions. The main assertions are a no-fixed-sum trace assertion, a “good-implies-H” subset-sum assertion, a Jacquet subset-sum assertion, an Iwahori--Newton coefficient assertion, a packet-sum identity, a parity identity, and two character-independence assertions. The central ideas are trace orthogonality for finite groups with no nonzero invariants, subset-sum reductions, Newton-type divisibility for coefficients of characteristic polynomials, Vandermonde-weighted sums over permutation packets, and linear independence of characters or trace functions. The module does not supply proofs of the eight propositions; each is a named statement.

<!-- lean: Formalism.PacketSums.NoFixedSum -->
**Definition 1 (The no-fixed-sum proposition).** Let $G$ be a group, let $V$ be a finite-dimensional complex vector space, let $\pi$ be a complex representation of $G$ on $V$, and let $H$ be a finite subgroup of $G$. Suppose that the only vector of $V$ fixed by every element of $H$ is the zero vector. The proposition asserts that for all $x,y\in G$,
$$ \sum_{h\in H}\operatorname{tr}_V\bigl(\pi(x h y)\bigr)=0. $$
Here $\operatorname{tr}_V$ denotes the trace of a complex-linear endomorphism of $V$.

<!-- lean: Formalism.PacketSums.GoodImpliesH -->
**Definition 2 (The good-implies-H subset-sum proposition).** Let $m$ be a natural number, let $\mathcal A$ be an index set, and for each $\alpha\in\mathcal A$ let $C_\alpha$ be a finite set with a weight function $e_\alpha:C_\alpha\to\mathbb N$ satisfying
$$ \sum_{x\in C_\alpha}e_\alpha(x)=m $$
for every $\alpha$. Suppose that for every integer $\ell$ with $1\le \ell$ and $2\ell\le m$, there is an $\alpha$ such that no finite subset $J\subseteq C_\alpha$ satisfies $\sum_{x\in J}e_\alpha(x)=\ell$. The proposition asserts that then for every integer $\ell$ with $0<\ell<m$, there is an $\alpha$ such that no finite subset $J\subseteq C_\alpha$ satisfies $\sum_{x\in J}e_\alpha(x)=\ell$.

<!-- lean: Formalism.PacketSums.JacquetSubsetSum -->
**Definition 3 (The Jacquet subset-sum proposition).** Let $k$ be a field. Let $I$ be a finite ordered set with $n$ elements and $B$ a finite ordered set with $s$ elements, and let $\beta:I\to B$ be monotone. Let $Y$ be a complex vector space, and let $\rho$ assign to each invertible $n\times n$ matrix over $k$ a complex-linear endomorphism of $Y$. Identify $I$ with $\{0,\ldots,n-1\}$ when needed.

Assume the fixed-vector condition: for every finite subset $R\subseteq I$ for which there exist $i,j\in I$ with $\beta(i)=\beta(j)$, $i\in R$, and $j\notin R$, any vector $y\in Y$ that is fixed by every invertible matrix $u$ whose entries satisfy
$$ u_{ij}\ne \delta_{ij}\implies \beta(i)=\beta(j),\quad i\in R,\quad j\notin R $$
must be zero. Here $\delta_{ij}$ is the Kronecker delta.

The proposition then asserts: for every natural number $a$ with $a\le n$ and every function $\phi$ from invertible $n\times n$ matrices over $k$ to $Y$, if

1. for every invertible $q$ satisfying $q_{ij}=0$ whenever $\beta(j)<\beta(i)$, and every invertible $x$, one has $\phi(q x)=\rho(q)(\phi(x))$;
2. for every invertible $x$ and every invertible $z$ whose entries can differ from the identity matrix only in rows $i<a$ and columns $j\ge a$, one has $\phi(x z)=\phi(x)$;
3. $\phi$ is not identically zero,

then there exists a finite subset $J\subseteq B$ such that
$$ a=\sum_{c\in J}\#\{i\in I:\beta(i)=c\}. $$

<!-- lean: Formalism.PacketSums.IwahoriNewton -->
**Definition 4 (The Iwahori--Newton coefficient proposition).** Let $O$ be a commutative local ring with maximal ideal $\mathfrak m$, and let $\varpi\in\mathfrak m$. Let $m$ be a natural number and let $\lambda:\{0,\ldots,m-1\}\to\mathbb N$ be strictly decreasing. Let $P,Q$ be $m\times m$ matrices over $O$ such that every diagonal entry of $P$ and of $Q$ is a unit and every entry below the diagonal is divisible by $\varpi$. The proposition asserts that for every natural number $k\le m$ there is a unit $u\in O^\times$ such that
$$ [X^{m-k}]\,\operatorname{charpoly}\bigl(P\operatorname{diag}(\varpi^{\lambda(0)},\ldots,\varpi^{\lambda(m-1)})Q\bigr)
= u\,\varpi^{\sum_{\substack{0\le j<m\\ m-k\le j}}\lambda(j)}. $$
Here $[X^\ell]$ denotes the coefficient of $X^\ell$ in the characteristic polynomial.

<!-- lean: Formalism.PacketSums.numK -->
**Definition 5 (Numerator attached to a finite permutation subgroup).** Let $m$ be a natural number, let $K$ be a finite subgroup of the symmetric group on $\{0,\ldots,m-1\}$, let $\mu:\{0,\ldots,m-1\}\to\mathbb Z$, and let $\eta:\{0,\ldots,m-1\}\to\mathbb C$. Let $\operatorname{zpow}:\mathbb C\times\mathbb Z\to\mathbb C$ be the total integer power on $\mathbb C$, defined for $n\ge 0$ by the usual power and for $n<0$ by $(z^{-1})^{-n}$ with the convention $0^{-1}=0$. Define
$$ \mathcal N_{K,\mu}(\eta)
= \sum_{w\in K}\operatorname{sgn}(w)\prod_{i=0}^{m-1}\operatorname{zpow}\bigl(\eta(i),\mu(w^{-1}i)\bigr), $$
where $\operatorname{sgn}(w)$ denotes the sign of the permutation $w$, viewed as a complex number.

<!-- lean: Formalism.PacketSums.vdm -->
**Definition 6 (Vandermonde product).** Let $m$ be a natural number and let $\gamma:\{0,\ldots,m-1\}\to\mathbb C$. Define
$$ \mathcal V(\gamma)=\prod_{i=0}^{m-1}\prod_{\substack{j=0\\ i<j}}^{m-1}\bigl(\gamma(i)-\gamma(j)\bigr). $$

<!-- lean: Formalism.PacketSums.PacketSum -->
**Definition 7 (The packet-sum proposition).** Let $m$ be a natural number, let $K$ be a finite subgroup of the symmetric group on $\{0,\ldots,m-1\}$, and let $T$ be a finite subset of that symmetric group. Suppose the map
$$ K\times T\to S_m,\qquad (p,t)\mapsto t^{-1}p, $$
is bijective, where $S_m$ denotes the full symmetric group and the product is taken in that group. Let $\mu:\{0,\ldots,m-1\}\to\mathbb Z$ and let $\alpha:\{0,\ldots,m-1\}\to\mathbb C$ satisfy $\alpha(i)\ne0$ for all $i$ and be injective. The proposition asserts that
$$ \sum_{t\in T}
\frac{\mathcal N_{K,\mu}\bigl(i\mapsto\alpha(t^{-1}i)\bigr)}
{\mathcal V\bigl(i\mapsto\alpha(t^{-1}i)\bigr)}
=
\frac{\sum_{w\in S_m}\operatorname{sgn}(w)\prod_{i=0}^{m-1}\operatorname{zpow}\bigl(\alpha(i),\mu(w^{-1}i)\bigr)}
{\mathcal V(\alpha)}. $$

<!-- lean: Formalism.PacketSums.SignEven -->
**Definition 8 (The sign-even proposition).** For all natural numbers $p$ and $q$, if $p+q$ is odd, then
$$ (-1)^{p q}=1 $$
as an integer.

<!-- lean: Formalism.PacketSums.ConeCharIndep -->
**Definition 9 (Independence on a cone of characters).** Let $m$ be a natural number. Let $\mathbb Z^m$ be the additive group of integer vectors indexed by $\{0,\ldots,m-1\}$, and let $\mathcal X$ be the set of multiplicative characters $\chi:\mathbb Z^m\to\mathbb C^\times$. Let $\kappa:\mathcal X\to\mathbb C$ be a finitely supported function. The proposition asserts that if for every strictly decreasing vector $\lambda:\{0,\ldots,m-1\}\to\mathbb Z$ one has
$$ \sum_{\chi\in\mathcal X}\kappa(\chi)\,\chi(\lambda)=0, $$
then $\kappa=0$ identically.

<!-- lean: Formalism.PacketSums.SimpleCharIndep -->
**Definition 10 (Linear independence of simple-module trace functions).** Let $A$ be a ring equipped with a complex algebra structure. Let $\iota$ be a finite index set. For each $i\in\iota$, let $M_i$ be a finite-dimensional complex vector space that is also an $A$-module, with the complex scalar action compatible with the $A$-action. Suppose each $M_i$ is simple as an $A$-module, and $M_i$ and $M_j$ are not $A$-linearly isomorphic whenever $i\ne j$. For each $i$, let
$$ \tau_i:A\to\mathbb C,\qquad
\tau_i(a)=\operatorname{tr}_{M_i}\bigl(m\mapsto a\cdot m\bigr), $$
where the trace is taken over $\mathbb C$. The proposition asserts that the family $\{\tau_i:i\in\iota\}$ is linearly independent over $\mathbb C$.
