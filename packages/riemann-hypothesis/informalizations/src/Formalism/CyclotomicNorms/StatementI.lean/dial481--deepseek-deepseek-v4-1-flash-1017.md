---
module: "src/Formalism/CyclotomicNorms/StatementI.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states a family of named quantitative propositions—without proving them—together with their auxiliary definitions: a bounded bad-set count for exceptional primes, a root-of-unity count modulo prime powers, a selection estimate for overlapping bad sets, two permutation-group criteria, an irreducibility restriction statement for representations, two idempotent-lattice stability statements, a trace inequality for positive semidefinite matrices, and a squarefree-share estimate for monic polynomials over finite fields. The common theme is quantitative control: exceptional primes are rare, roots of unity are bounded, and exact idempotents (with a nonzero denominator preserving a lattice) and orthogonal projections preserve lattices and trace bounds up to explicitly controlled factors.

<!-- lean: Formalism.CyclotomicNorms.Exc -->
**Definition 1 (Exceptional prime).** For natural numbers $g,d,\ell$, the prime $\ell$ is exceptional for the pair $(g,d)$ when
$$ g^d<\ell^{\,4v_\ell(g^d-1)}, $$
where $v_\ell$ denotes the exponent of $\ell$ in the integer $g^d-1$.

<!-- lean: Formalism.CyclotomicNorms.BB -->
**Definition 2 (Bad set).** For natural numbers $M$ and $g$, define
$$ E(M,g)=\{g\}\cup\{\ell:\ \exists d,\ 1\le d\le M,\ \ell \text{ is exceptional for }(g,d)\}. $$
Thus $E(M,g)$ consists of $g$ together with all primes exceptional for some exponent $d$ with $1\le d\le M$.

<!-- lean: Formalism.CyclotomicNorms.BBCount -->
**Definition 3 (Bounded bad-set count).** For every integer $g\ge2$, the following hold. For every $d\ge1$, the set of primes exceptional for $(g,d)$ is finite and has at most three elements. Moreover, for every natural number $M$, the set $E(M,g)$ is finite and
$$ |E(M,g)|\le 3M+1. $$

<!-- lean: Formalism.CyclotomicNorms.RootsOfUnityCount -->
**Definition 4 (Root-of-unity count).** For every prime $r$ and integers $w,t\ge1$, the number of solutions of $x^t=1$ in $\mathbb Z/r^w\mathbb Z$ is at most $2t$. When $r$ is odd, this number is at most
$$ t\,r^{v_r(t)}, $$
where $v_r(t)$ is the exponent of $r$ in $t$.

<!-- lean: Formalism.CyclotomicNorms.ChoiceCount -->
**Definition 5 (Selection estimate).** Let $Y\ge2$ be real, and let $M\ge1$ and $g_1$ be natural numbers with $Y\le g_1\le 2Y$. Let $S$ be a finite set of natural numbers such that every $g\in S$ satisfies $Y\le g\le 2Y$ and
$$ E(M,g)\cap E(M,g_1)\neq\varnothing. $$
Then
$$ |S|\le (3M+1)\left(1+2M^2\bigl(Y^{3/4}+1\bigr)\right). $$

<!-- lean: Formalism.CyclotomicNorms.BlocksCycle -->
**Definition 6 (Block-system dichotomy).** Let a group $G$ act on a finite set $\Omega$. Let $\mathcal B$ be a finite set of finite subsets of $\Omega$ such that every block in $\mathcal B$ has cardinal $m$, distinct blocks are disjoint, the blocks cover $\Omega$, and the family $\mathcal B$ is invariant under the action of $G$. Let $p$ be prime with $|\Omega|<2p$. If an element $\gamma\in G$ acts on $\Omega$ as a cycle whose support has cardinal $p$, then
$$ |\mathcal B|=1 \quad\text{or}\quad |\mathcal B|=|\Omega|. $$

<!-- lean: Formalism.CyclotomicNorms.JordanTransitive -->
**Definition 7 (Jordan transitivity criterion).** Let a group $G$ act transitively on a finite set $\Omega$. Let $p$ be prime with $|\Omega|<2p$ and $p+3\le|\Omega|$. If an element $\gamma\in G$ acts on $\Omega$ as a cycle whose support has cardinal $p$, then the alternating group on $\Omega$ is contained in the image of $G$ in the symmetric group on $\Omega$, and $G$ is not solvable.

<!-- lean: Formalism.CyclotomicNorms.Restriction -->
**Definition 8 (Irreducibility under restriction).** Let $G$ be a group, $k$ a field, $V$ a $k$-vector space, and $\rho$ a representation of $G$ on $V$. Let $n\ge8$, and let $b_0,\dots,b_{n-1}$ be a $k$-basis of $V$. Let $H$ be a normal subgroup such that the quotient $G/H$ is finite and solvable, and let $J\le H$. Suppose that:

- $\rho$ is irreducible as a $G$-representation.
- For every $i$ and every $y\in J$, there is a scalar $\chi_i(y)\in k$ such that $\rho(y)b_i=\chi_i(y)b_i$.
- The characters $\chi_i$ are distinct on $J$: for $i\neq j$ there exists $y\in J$ with $\chi_i(y)\neq\chi_j(y)$.
- An element $\varphi\in G$ normalizes $J$.
- A permutation $\pi$ of $\{0,\dots,n-1\}$ satisfies
  $$ \chi_{\pi(i)}(y)=\chi_i(\varphi^{-1}y\varphi) $$
  for all $i$ and all $y\in J$.
- $p$ is prime, $n<2p$, $p+3\le n$, and the cycle type of $\pi$ contains $p$.

Then every $H$-invariant subspace $W\subseteq V$ is either $0$ or $V$.

<!-- lean: Formalism.CyclotomicNorms.IdemHyp -->
**Definition 9 (Idempotent lattice hypothesis).** Let $O$ be a commutative domain, let $K$ be its fraction field, and let $A$ be a $K$-vector space that is also an $O$-module compatibly with the scalar extension $O\to K$. Let $e:A\to A$ be $K$-linear, let $c\in O$ be nonzero, and let $L\subseteq A$ be an $O$-submodule. The idempotent lattice hypothesis holds when
$$ e^2=e \quad\text{and}\quad c\,e(L)\subseteq L. $$

<!-- lean: Formalism.CyclotomicNorms.IdempotentLattice -->
**Definition 10 (Idempotent lattice statement).** Under the idempotent lattice hypothesis for $e,c,L$, the following hold:

1. For every $u\in L$, the vector $c\,e(u)$ lies in $L$ and in the image of $e$.
2. Every element of $L$ that lies in the image of $e$ is $e(u)$ for some $u\in L$.
3. For every $u\in L$, the vector $c\,u$ is the sum of an element of $L\cap\operatorname{im}(e)$ and an element of $L\cap\operatorname{im}(\mathrm{id}_A-e)$.

<!-- lean: Formalism.CyclotomicNorms.IdempotentDrop -->
**Definition 11 (Idempotent drop).** Let $e,c,L$ satisfy the idempotent lattice hypothesis. Let $f$ and $Z$ be $K$-linear endomorphisms of $A$ such that:

- $f$ commutes with $e$;
- $f(L)\subseteq L$;
- $Z^2=Z$;
- $Z$ commutes with both $e$ and $f$;
- for every $u\in L$, the vector $f(Zu)$ lies in $L$ and in the image of $Z$.

Then for every $u\in L$, the vector $c\,f(e(Zu))$ lies in $L$ and in the image of the composite obtained by applying $Z$ first and then $e$.

<!-- lean: Formalism.CyclotomicNorms.Discard -->
**Definition 12 (Trace-discard inequality).** Let $Q$ and $P$ be complex $s\times s$ matrices, and let $\delta,D_*,\eta$ be real numbers. Suppose $Q$ is positive semidefinite, $P$ is Hermitian and idempotent, so $P$ is an orthogonal projection, $\delta\ge0$, $D_*>0$, $\operatorname{rank}(P)\le\delta D_*$, and $0\le\eta\le1$. If
$$ \operatorname{Re}\operatorname{tr}(Q^2)\le(1+\eta)\frac{(\operatorname{Re}\operatorname{tr}Q)^2}{D_*}, $$
then
$$ \operatorname{Re}\operatorname{tr}(PQ)\le\sqrt{2\delta}\,\operatorname{Re}\operatorname{tr}Q, $$
$$ \operatorname{Re}\operatorname{tr}\!\left(\left((\mathrm{Id}-P)Q(\mathrm{Id}-P)\right)^2\right)\le\operatorname{Re}\operatorname{tr}(Q^2), $$
and
$$ (1-\sqrt{2\delta})\operatorname{Re}\operatorname{tr}Q\le \operatorname{Re}\operatorname{tr}\!\left((\mathrm{Id}-P)Q(\mathrm{Id}-P)\right), $$
where $\mathrm{Id}$ is the identity matrix.

<!-- lean: Formalism.CyclotomicNorms.monicOf -->
**Definition 13 (Monic polynomial attached to coefficients).** For a field $F$, a natural number $N$, and a coefficient vector $\mathbf a=(a_0,\dots,a_{N-1})\in F^N$, define
$$ \mu_{\mathbf a}(X)=X^N+\sum_{i=0}^{N-1}a_iX^i. $$
This is a monic polynomial, with the usual interpretation when $N=0$.

<!-- lean: Formalism.CyclotomicNorms.SquarefreeShare -->
**Definition 14 (Squarefree share).** Let $F$ be a finite field and $N$ a natural number. Let $\mathcal C$ be the set of coefficient vectors $\mathbf a\in F^N$ for which $\mu_{\mathbf a}$ has nonzero constant coefficient, and let $\mathcal N\subseteq\mathcal C$ be the subset for which $\mu_{\mathbf a}$ is not squarefree. Then
$$ |\mathcal N|\,|F|\le2|\mathcal C|. $$
Equivalently, among monic degree $N$ polynomials over $F$ with nonzero constant coefficient, the proportion that fail to be squarefree is at most $2/|F|$.
