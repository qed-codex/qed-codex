---
module: "src/Formalism/GradedWeylDivisibility/FinalB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module assembles a chain of results about graded Weyl modules and their duals. The culminating statements are that, over $\mathbb{Q}$ and for every antitone highest weight with $n\le r$, the Weyl module equals the dual Weyl module, and that over $\mathbb{Z}$ every vector in the integral dual Weyl module has a nonzero integer multiple in the integral Weyl module. The central idea is to use the Fischer form on a polynomial ring: it is symmetric and positive definite, and the row-divided operators are adjoint to one another up to reversing the two row indices. This makes row-divided closed submodules graded by row weight, and it lets the highest-weight line control all row-divided closed submodules.

Let $P_{\Lambda}(r,n)$ denote the polynomial ring over a commutative ring $\Lambda$ in variables indexed by pairs $(i,j)\in\{0,\ldots,r-1\}\times\{0,\ldots,n-1\}$. For a field $K$ and a sequence $\nu=(\nu_0,\ldots,\nu_{n-1})$ of nonnegative integers, let $\mathcal{D}_K(r,n,\nu)$ and $\mathcal{W}_K(r,n,\nu)$ be the dual Weyl and Weyl submodules of $P_K(r,n)$; when $n\le r$, write $v_\nu$ for the associated highest-weight vector. A sequence $\nu$ is antitone when $i\le j$ implies $\nu(j)\le\nu(i)$. For row indices $a,b$ and $k\ge0$, let $T^{(k)}_{a,b}$ be the row-divided operator on $P_K(r,n)$. A submodule $M$ is row-divided closed if $T^{(k)}_{a,b}M\subseteq M$ for all $a,b,k\ge0$. On a polynomial ring over $\mathbb{Q}$ in any set of variables, let $\beta$ be the Fischer form; on $P_{\mathbb{Q}}(r,n)$, let $C_\mu(f)$ be the row-weight homogeneous component of $f$ with row-degree vector $\mu:\{0,\ldots,r-1\}\to\mathbb{N}$.

<!-- lean: Formalism.GradedWeylDivisibility.hwLine -->
**Theorem 1 (Highest-weight line).** Let $K$ be an infinite field, let $r,n\in\mathbb{N}$ with $n\le r$, and let $\nu$ be an antitone sequence of nonnegative integers of length $n$. If $f\in\mathcal{D}_K(r,n,\nu)$ satisfies $T^{(k)}_{a,b}f=0$ for every $a<b$ and every $k\ge1$, then there exists $\lambda\in K$ such that $f=\lambda v_\nu$.

This is the highest-weight-line statement: a vector in the dual Weyl module annihilated by all the positive row-divided operators is forced to lie on the highest-weight line.

<!-- lean: Formalism.GradedWeylDivisibility.hwLineTall -->
**Theorem 2 (Tall highest weights).** Let $K$ be an infinite field, let $r,n\in\mathbb{N}$, and let $\nu$ be a sequence of nonnegative integers of length $n$. Suppose there is an index $s$ with $r\le s$ and $\nu(s)>0$. If $f\in\mathcal{D}_K(r,n,\nu)$ satisfies $T^{(k)}_{a,b}f=0$ for every $a<b$ and every $k\ge1$, then $f=0$.

Thus in the “tall” case, where the weight has a positive entry at an index at least $r$, there is no nonzero highest-weight line in the dual Weyl module.

<!-- lean: Formalism.GradedWeylDivisibility.fockQPos -->
**Lemma 3 (Positivity of the Fischer form).** For every set $\sigma$ and all $f,g$ in the polynomial ring over $\mathbb{Q}$ with variables indexed by $\sigma$, one has $\beta(f,g)=\beta(g,f)$, and if $f\ne0$ then $\beta(f,f)>0$.

So the Fischer form is symmetric and positive definite over $\mathbb{Q}$.

<!-- lean: Formalism.GradedWeylDivisibility.fockQBilin -->
**Lemma 4 (Bilinearity of the Fischer form).** For every set $\sigma$, all $f,f',g$ in the polynomial ring over $\mathbb{Q}$ with variables indexed by $\sigma$, and every $\alpha\in\mathbb{Q}$,
$$
\beta(f+f',g)=\beta(f,g)+\beta(f',g),
\qquad
\beta(\alpha f,g)=\alpha\,\beta(f,g).
$$
Together with symmetry, this makes $\beta$ a symmetric bilinear form.

<!-- lean: Formalism.GradedWeylDivisibility.fockQRowDivAdj -->
**Lemma 5 (Adjointness of row-divided operators).** For all $r,n$, all row indices $a,b$, all $k\in\mathbb{N}$, and all polynomials $f,g\in P_{\mathbb{Q}}(r,n)$,
$$
\beta\bigl(T^{(k)}_{a,b}f,g\bigr)
=
\beta\bigl(f,T^{(k)}_{b,a}g\bigr).
$$
Thus the adjoint of $T^{(k)}_{a,b}$ with respect to the Fischer form is $T^{(k)}_{b,a}$.

<!-- lean: Formalism.GradedWeylDivisibility.rowDivClosedGraded -->
**Lemma 6 (Gradedness of row-divided closed submodules).** Let $M\subseteq P_{\mathbb{Q}}(r,n)$ be a row-divided closed submodule. Then for every $f\in M$ and every row-degree vector $\mu:\{0,\ldots,r-1\}\to\mathbb{N}$, the row-weight homogeneous component $C_\mu(f)$ belongs to $M$.

Hence a row-divided closed submodule is automatically graded by row weight.

<!-- lean: Formalism.GradedWeylDivisibility.hwInClosed -->
**Proposition 7 (Highest-weight vector in closed submodules).** Let $r,n\in\mathbb{N}$ with $n\le r$, and let $\nu$ be an antitone sequence of nonnegative integers of length $n$. Let $M\subseteq \mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ be a nonzero row-divided closed submodule. Then $v_\nu\in M$.

Proof. By Lemma 6, $M$ is graded by row weight. Choose a nonzero row-weight component of an element of $M$ having maximal row weight. For every $a<b$ and $k\ge1$, the operator $T^{(k)}_{a,b}$ raises row weight; by maximality and row-divided closedness, this operator must annihilate the chosen component. Since the base field is $\mathbb{Q}$, which is infinite, Theorem 1 applies and shows that the component is a nonzero scalar multiple of $v_\nu$. Hence $v_\nu\in M$.

<!-- lean: Formalism.GradedWeylDivisibility.closedEqNabla -->
**Theorem 8 (Closed submodules containing the highest-weight vector are everything).** Let $r,n\in\mathbb{N}$ with $n\le r$, let $\nu$ be an antitone sequence of nonnegative integers of length $n$, and let $M\subseteq \mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ be a row-divided closed submodule. If $v_\nu\in M$, then $M=\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$.

Proof. Consider the orthogonal complement $N$ of $M$ inside $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ with respect to the Fischer form $\beta$. Bilinearity is Lemma 4. If $g\in N$ and $m\in M$, then by Lemma 5,
$$
\beta\bigl(T^{(k)}_{a,b}g,m\bigr)
=
\beta\bigl(g,T^{(k)}_{b,a}m\bigr)=0,
$$
because $T^{(k)}_{b,a}m\in M$ by row-divided closedness. Hence $N$ is also row-divided closed. If $N\ne0$, Proposition 7 gives $v_\nu\in N$. But $v_\nu\in M$ as well, so $\beta(v_\nu,v_\nu)=0$, contradicting the positive definiteness of $\beta$ from Lemma 3 since $v_\nu\ne0$. Therefore $N=0$. Nondegeneracy of the Fischer form on the dual Weyl module then forces $M=\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$.

<!-- lean: Formalism.GradedWeylDivisibility.weylEqNablaQ -->
**Theorem 9 (Rational Weyl equals dual Weyl).** For all $r,n\in\mathbb{N}$ with $n\le r$ and every antitone sequence $\nu$ of nonnegative integers of length $n$,
$$
\mathcal{W}_{\mathbb{Q}}(r,n,\nu)=\mathcal{D}_{\mathbb{Q}}(r,n,\nu).
$$

Proof. The Weyl module $\mathcal{W}_{\mathbb{Q}}(r,n,\nu)$ is a row-divided closed submodule of $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ containing the highest-weight vector $v_\nu$. Applying Theorem 8 gives the equality.

<!-- lean: Formalism.GradedWeylDivisibility.weylRational -->
**Theorem 10 (Integral rationality).** For all $r,n\in\mathbb{N}$ with $n\le r$, every antitone sequence $\nu$ of nonnegative integers of length $n$, and every $f\in\mathcal{D}_{\mathbb{Z}}(r,n,\nu)$, there exists a nonzero integer $m$ such that $m f\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$.

Proof. By Theorem 9, after tensoring with $\mathbb{Q}$ the rational dual Weyl module agrees with the rational Weyl module. Thus $f$ lies in the rational span of the integral Weyl module $\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$. Since $f$ has only finitely many nonzero coefficients, one can clear the common denominators of a finite rational expression for $f$ and obtain a nonzero integer $m$ with $m f\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$.
