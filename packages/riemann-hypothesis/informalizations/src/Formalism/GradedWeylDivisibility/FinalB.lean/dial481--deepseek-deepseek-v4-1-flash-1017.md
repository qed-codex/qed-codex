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

Let $P_{\Lambda}(r,n)=\Lambda[x_{a,j}]$ denote the polynomial ring over a commutative ring $\Lambda$ in variables indexed by pairs $(a,j)\in\{0,\ldots,r-1\}\times\{0,\ldots,n-1\}$. A sequence $\nu=(\nu_0,\ldots,\nu_{n-1})$ of nonnegative integers is antitone when $i\le j$ implies $\nu(j)\le\nu(i)$. The column weighting sends $x_{a,j}$ to $e_j\in\mathbb{N}^n$, and the row weighting sends $x_{a,j}$ to $e_a\in\mathbb{N}^r$; the row-degree vector of a monomial $x^m$ is $(\sum_{j=0}^{n-1} m(a,j))_{a=0}^{r-1}$, and on $P_{\mathbb{Q}}(r,n)$ the row-weight homogeneous component $C_\mu(f)$ of row-degree vector $\mu:\{0,\ldots,r-1\}\to\mathbb{N}$ is the sum of all terms of $f$ whose monomials have row-degree vector $\mu$.

For columns $l,j\in\{0,\ldots,n-1\}$, let $\widetilde{C}_{l,j}:P_{\Lambda}(r,n)\to\Lambda[t,x_{a,k}]$ be the $\Lambda$-algebra homomorphism sending $x_{a,j}\mapsto x_{a,j}+t\,x_{a,l}$ and fixing $x_{a,k}$ for $k\ne j$. The dual Weyl submodule $\mathcal{D}_{\Lambda}(r,n,\nu)\subseteq P_{\Lambda}(r,n)$ is the $\Lambda$-submodule of polynomials $f$ that are column-weighted homogeneous of weight $\nu$ and satisfy $\widetilde{C}_{l,j}(f)=f$ in $\Lambda[t,x_{a,k}]$ for all $l<j$. For row indices $a,b\in\{0,\ldots,r-1\}$ and $k\ge0$, the row-divided operator $T^{(k)}_{a,b}$ on $P_{\Lambda}(r,n)$ sends $f$ to the coefficient of $T^k$ in $\rho_{a,b}(f)\in (P_{\Lambda}(r,n))[T]$, where $\rho_{a,b}:P_{\Lambda}(r,n)\to (P_{\Lambda}(r,n))[T]$ is the $\Lambda$-algebra homomorphism sending $x_{b,j}\mapsto x_{b,j}+T\,x_{a,j}$ and fixing $x_{c,j}$ for $c\ne b$. A submodule $M\subseteq P_{\Lambda}(r,n)$ is row-divided closed if $T^{(k)}_{a,b}M\subseteq M$ for all $a,b$ and $k\ge0$. When $n\le r$, the highest-weight vector is
$$
v_\nu = \prod_{s=0}^{n-1}\bigl(\det(x_{p,q})_{0\le p,q\le s}\bigr)^{\nu_s\dot{-}\nu_{s+1}} \in P_{\Lambda}(r,n),
$$
with $\nu_n=0$ and truncated subtraction $u\dot{-}v=\max(u-v,0)$, and the Weyl submodule $\mathcal{W}_{\Lambda}(r,n,\nu)\subseteq P_{\Lambda}(r,n)$ is the $\Lambda$-submodule spanned by all polynomials obtained from $v_\nu$ by applying finite sequences of operators $T^{(k)}_{a,b}$. On the polynomial ring over $\mathbb{Q}$ in variables indexed by any set $\sigma$, the Fischer form $\beta$ is defined by
$$
\beta(f,g) = \sum_{m\in\operatorname{supp}(f)} f_m g_m \prod_{v\in\operatorname{supp}(m)} m(v)!.
$$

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

Proof. By Lemma 6, $M$ is graded by row weight. Assign to each row-degree vector $\mu:\{0,\ldots,r-1\}\to\mathbb{N}$ its height $h(\mu)=\sum_{a=0}^{r-1} a\,\mu(a)\in\mathbb{N}$. Since $M$ is nonzero and graded by row weight, the set of heights of nonzero row-weight homogeneous elements of $M$ is a nonempty subset of $\mathbb{N}$; by well-ordering of $\mathbb{N}$, choose a nonzero row-weight homogeneous element $v\in M$ whose height $h(\mu)$ is minimal. For every $a<b$ and $k\ge 1$, the operator $T^{(k)}_{a,b}$ replaces $k$ occurrences of row-$b$ variables by row-$a$ variables, so if $T^{(k)}_{a,b}v\ne 0$ it would be a nonzero row-weight homogeneous element of $M$ (by row-divided closedness) of row weight $\mu+k(e_a-e_b)$ and height $h(\mu)+k(a-b)<h(\mu)$, contradicting minimality. Hence $T^{(k)}_{a,b}v=0$ for all $a<b$ and $k\ge 1$. Since the base field is $\mathbb{Q}$, which is infinite, Theorem 1 applies and shows that $v$ is a nonzero scalar multiple of $v_\nu$. Hence $v_\nu\in M$.

<!-- lean: Formalism.GradedWeylDivisibility.closedEqNabla -->
**Theorem 8 (Closed submodules containing the highest-weight vector are everything).** Let $r,n\in\mathbb{N}$ with $n\le r$, let $\nu$ be an antitone sequence of nonnegative integers of length $n$, and let $M\subseteq \mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ be a row-divided closed submodule. If $v_\nu\in M$, then $M=\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$.

Proof. Consider the orthogonal complement $N$ of $M$ inside $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ with respect to the Fischer form $\beta$. Bilinearity is Lemma 4. If $g\in N$ and $m\in M$, then by Lemma 5,
$$
\beta\bigl(T^{(k)}_{a,b}g,m\bigr)
=
\beta\bigl(g,T^{(k)}_{b,a}m\bigr)=0,
$$
because $T^{(k)}_{b,a}m\in M$ by row-divided closedness. Since $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ is itself preserved by the operators $T^{(k)}_{a,b}$, it follows that $N$ is also a row-divided closed submodule of $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$. If $N\ne0$, Proposition 7 gives $v_\nu\in N$. But $v_\nu\in M$ as well, so $\beta(v_\nu,v_\nu)=0$, contradicting the positive definiteness of $\beta$ from Lemma 3 since $v_\nu\ne0$. Therefore $N=0$. Because $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ is finite-dimensional over $\mathbb{Q}$ (every polynomial in it lies in the fixed column-weight space of weight $\nu$ in finitely many variables), its submodule $M$ is also finite-dimensional, and the restriction of $\beta$ to $M$ is nondegenerate by positive definiteness. Consequently, for any $f\in\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$, the linear functional $m\mapsto\beta(f,m)$ on $M$ is represented by a vector $p\in M$ with $\beta(p,m)=\beta(f,m)$ for all $m\in M$, so $f-p\in N=0$ and hence $f=p\in M$. Thus $M=\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$.

<!-- lean: Formalism.GradedWeylDivisibility.weylEqNablaQ -->
**Theorem 9 (Rational Weyl equals dual Weyl).** For all $r,n\in\mathbb{N}$ with $n\le r$ and every antitone sequence $\nu$ of nonnegative integers of length $n$,
$$
\mathcal{W}_{\mathbb{Q}}(r,n,\nu)=\mathcal{D}_{\mathbb{Q}}(r,n,\nu).
$$

Proof. The Weyl module $\mathcal{W}_{\mathbb{Q}}(r,n,\nu)$ is a row-divided closed submodule of $\mathcal{D}_{\mathbb{Q}}(r,n,\nu)$ containing the highest-weight vector $v_\nu$. Applying Theorem 8 gives the equality.

<!-- lean: Formalism.GradedWeylDivisibility.weylRational -->
**Theorem 10 (Integral rationality).** For all $r,n\in\mathbb{N}$ with $n\le r$, every antitone sequence $\nu$ of nonnegative integers of length $n$, and every $f\in\mathcal{D}_{\mathbb{Z}}(r,n,\nu)$, there exists a nonzero integer $m$ such that $m f\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$.

Proof. Let $\iota:P_{\mathbb{Z}}(r,n)\to P_{\mathbb{Q}}(r,n)$ be the injective coefficient-extension map induced by $\mathbb{Z}\hookrightarrow\mathbb{Q}$. Then $\iota(f)\in\mathcal{D}_{\mathbb{Q}}(r,n,\nu)=\mathcal{W}_{\mathbb{Q}}(r,n,\nu)$ by Theorem 9. Since $\iota$ commutes with the operators $T^{(k)}_{a,b}$ and maps $v_\nu$ over $\mathbb{Z}$ to $v_\nu$ over $\mathbb{Q}$, it sends the generating set of $\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$ onto the generating set of $\mathcal{W}_{\mathbb{Q}}(r,n,\nu)$. Thus $\iota(f)$ is a finite $\mathbb{Q}$-linear combination of images $\iota(u_i)$ with $u_i\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$. Clearing the finitely many denominators gives a nonzero integer $m$ and an element $u\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$ such that $\iota(u)=m\,\iota(f)=\iota(mf)$. By injectivity of $\iota$, we obtain $mf=u\in\mathcal{W}_{\mathbb{Z}}(r,n,\nu)$.
