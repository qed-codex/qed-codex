---
module: "src/Formalism/FockGram/FockGramProofs/FockPerm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies a factorial-weighted coefficient pairing on multivariate polynomials over a commutative ring and two consequences for homogeneous polynomials of degree one. The central idea is that a homogeneous degree-one polynomial is completely determined by its coefficients on the one-variable monomials $X_a$, and formal differentiation in one variable recovers the corresponding coefficient. The main results are the linear representation theorem (Theorem 6), expressing such a polynomial as a finite sum of constant multiples of variables, and the derivative formula (Theorem 7), identifying its partial derivative with the corresponding constant. The preliminary results establish a support-enlargement formula and additivity of the weighted pairing, together with a combinatorial description of degree-one exponent vectors.

Throughout, let $A$ be a commutative ring and let $\tau$ be an arbitrary set of variables. Denote by $\mathcal{P}=A[X_a:a\in\tau]$ the polynomial ring in the variables $X_a$ with coefficients in $A$. For a finitely supported exponent vector $m:\tau\to\mathbb{N}$, write $X^m=\prod_a X_a^{m(a)}$. For $p\in\mathcal{P}$, let $\operatorname{supp}(p)$ be the finite set of exponent vectors $m$ for which the coefficient $\operatorname{coeff}_m(p)$ of $X^m$ is nonzero. Define the factorial weight

$$
w(m)=\prod_{a:\,m(a)\ne 0} m(a)!,
$$

viewed as an element of $A$ via the canonical map $\mathbb{N}\to A$; the empty product is $1$.

<!-- lean: Formalism.E.FockPermanent.bil -->
**Definition 1 (Factorial-weighted coefficient pairing).** The factorial-weighted coefficient pairing $\Phi$ on $\mathcal{P}$ is defined by

$$
\Phi(p,q)=\sum_{m\in\operatorname{supp}(p)}\operatorname{coeff}_m(p)\operatorname{coeff}_m(q)w(m)
$$

for $p,q\in\mathcal{P}$.

<!-- lean: Formalism.E.FockPermanent.bil_eq_of_subset -->
**Lemma 2 (Support enlargement).** Let $p,q\in\mathcal{P}$, and let $S$ be a finite set of exponent vectors containing $\operatorname{supp}(p)$. Then

$$
\Phi(p,q)=\sum_{m\in S}\operatorname{coeff}_m(p)\operatorname{coeff}_m(q)w(m).
$$

Indeed, for every $m\in S\setminus\operatorname{supp}(p)$ the coefficient $\operatorname{coeff}_m(p)$ is zero, so the extra terms vanish.

<!-- lean: Formalism.E.FockPermanent.bil_add_left -->
**Lemma 3 (Additivity in the first argument).** For all $p,p',q\in\mathcal{P}$,

$$
\Phi(p+p',q)=\Phi(p,q)+\Phi(p',q).
$$

Apply Lemma 2 with $S=\operatorname{supp}(p)\cup\operatorname{supp}(p')$, which contains the supports of $p$, $p'$, and $p+p'$. All three pairings are then sums over the same finite set $S$. Since $\operatorname{coeff}_m(p+p')=\operatorname{coeff}_m(p)+\operatorname{coeff}_m(p')$, distributivity in the commutative ring $A$ gives the identity term by term.

<!-- lean: Formalism.E.FockPermanent.bil_add_right -->
**Lemma 4 (Additivity in the second argument).** For all $p,q,q'\in\mathcal{P}$,

$$
\Phi(p,q+q')=\Phi(p,q)+\Phi(p,q').
$$

Rewrite all three pairings as sums over the finite set $\operatorname{supp}(p)$. Since $\operatorname{coeff}_m(q+q')=\operatorname{coeff}_m(q)+\operatorname{coeff}_m(q')$, distributivity in $A$ again gives the identity term by term.

<!-- lean: Formalism.E.FockPermanent.deg1 -->
**Lemma 5 (Degree-one exponent vectors).** Let $d:\tau\to\mathbb{N}$ be finitely supported, and let $|d|=\sum_a d(a)$. If $|d|=1$, then there exists $a\in\tau$ such that $d=e_a$, where $e_a$ is the finitely supported function equal to $1$ at $a$ and $0$ elsewhere.

Consider the multiset of variables in which each $a$ occurs with multiplicity $d(a)$. Its cardinal is $\sum_a d(a)=|d|=1$. Hence it consists of a single variable $a$ with multiplicity $1$, so $d(a)=1$ and $d(b)=0$ for $b\ne a$. Thus $d=e_a$. No ring structure is used here.

<!-- lean: Formalism.E.FockPermanent.lin_repr -->
**Theorem 6 (Linear representation).** Let $x\in\mathcal{P}$ be homogeneous of degree $1$, meaning that $\operatorname{coeff}_m(x)=0$ whenever $|m|\ne 1$. For a polynomial $x$, let $\operatorname{vars}(x)$ be the finite set of variables $a$ for which some monomial of $x$ with nonzero coefficient has positive exponent at $a$, and let $\operatorname{const}(r)$ denote the constant polynomial with value $r\in A$. Then

$$
x=\sum_{a\in\operatorname{vars}(x)}\operatorname{const}\bigl(\operatorname{coeff}_{e_a}(x)\bigr)X_a.
$$

Compare coefficients at an arbitrary exponent vector $n$. The coefficient at $n$ of the right-hand side is the sum over $a\in\operatorname{vars}(x)$ of $\operatorname{coeff}_{e_a}(x)$ times the coefficient of $X_a$ at $n$, which is $1$ when $n=e_a$ and $0$ otherwise. If $\operatorname{coeff}_n(x)=0$, every summand is zero: when $n=e_a$ the first factor is $\operatorname{coeff}_n(x)=0$, and otherwise the second factor is zero. If $\operatorname{coeff}_n(x)\ne0$, homogeneity of degree $1$ forces $|n|=1$; otherwise the coefficient would vanish. Lemma 5 then gives $n=e_a$ for a unique $a$, and $\operatorname{coeff}_n(x)\ne0$ implies $a\in\operatorname{vars}(x)$. The sum therefore reduces to the single term $\operatorname{coeff}_{e_a}(x)=\operatorname{coeff}_n(x)$. Thus the two polynomials have the same coefficient at every $n$, so they are equal. The commutative ring hypothesis supplies the standard coefficient rules for constant multiples and variables.

<!-- lean: Formalism.E.FockPermanent.pderiv_lin -->
**Theorem 7 (Derivative of a linear polynomial).** Let $z\in\mathcal{P}$ be homogeneous of degree $1$, and let $a\in\tau$. Let $\partial_a$ denote the formal partial derivative with respect to $X_a$. Then

$$
\partial_a z=\operatorname{const}\bigl(\operatorname{coeff}_{e_a}(z)\bigr).
$$

Fix an exponent vector $n$. The standard coefficient formula for formal partial derivatives gives

$$
\operatorname{coeff}_n(\partial_a z)=(n(a)+1)\operatorname{coeff}_{n+e_a}(z).
$$

If $n=0$, this equals $\operatorname{coeff}_{e_a}(z)$, which is also the coefficient at $0$ of the constant polynomial $\operatorname{const}(\operatorname{coeff}_{e_a}(z))$. If $n\ne0$, then $|n|\ge1$, so $|n+e_a|=|n|+1\ge2$. Homogeneity of degree $1$ therefore forces $\operatorname{coeff}_{n+e_a}(z)=0$, and the left-hand coefficient is zero; the right-hand constant polynomial also has coefficient $0$ at the nonzero exponent vector $n$. Thus the coefficients agree at every $n$. The commutative ring hypothesis is used in the formal derivative coefficient formula.
