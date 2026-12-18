---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesIdempotentMulOfMapsToParabolicInductionStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a factorization theorem for the polynomial labels of a series-idempotent system. It states that if an irreducible complex representation $\pi$ of a $g$-adic general linear group is related, by a nonzero equivariant map on a standard parabolic subgroup, to a tensor product of two representations $\sigma$ and $\rho$, then every polynomial label $F$ realized by $\pi$ in the idempotent system splits as a product $F=ff'$, where $f$ is realized by $\sigma$ and $f'$ is realized by $\rho$. The proof is a direct application of the parabolic product theorem for series idempotents.

Fix a prime $g$, and write $Z_g=\mathbb Z/g\mathbb Z$ and $\mathbb Q_g$ for the $g$-adic field. For $m\ge 0$, let $G_m=\mathrm{GL}_m(\mathbb Q_g)$. A complex representation of $G_m$ means a representation on a complex vector space. Such a representation is irreducible if its space is nonzero and its only invariant subspaces are $0$ and the whole space.

A series-idempotent system $S$ for $g$ assigns, for every $m$ and every polynomial $F\in Z_g[X]$, an idempotent $e_m(F)$ in the complex monoid algebra $\mathbb C[\mathrm{GL}_m(Z_g)]$. These idempotents satisfy the following axioms: $e_m(F)^2=e_m(F)$; each $e_m(F)$ is central; $e_m(F)e_m(F')=0$ whenever $F\ne F'$; if $e_m(F)\ne 0$, then $F$ is monic of degree $m$ with nonzero constant coefficient; for each $m$ there is a finite set $T_m\subset Z_g[X]$ such that $\sum_{F\in T_m}e_m(F)=1$; and a block-multiplication axiom holds: for $m=a+b$, if a vector is fixed by the relevant block-unipotent subgroup and by the embedded idempotents $e_a(f)$ and $e_b(f')$, then it is fixed by $e_m(ff')$.

For a complex representation $\pi$ of $G_m$, let $K_1=\ker(\mathrm{GL}_m(\mathbb Z_g)\to\mathrm{GL}_m(Z_g))$ be the principal congruence subgroup, and for each $x\in\mathrm{GL}_m(Z_g)$ let $\tilde x\in\mathrm{GL}_m(\mathbb Z_g)\subset G_m$ be a chosen lift reducing to $x$ modulo $g$. The system $S$ is said to have a polynomial $F$ for $\pi$ if there exists a vector $v$ in the $K_1$-fixed subspace of $\pi$ such that $\sum_{x\in\mathrm{GL}_m(Z_g)} e_m(F)_x\,\pi(\tilde x)v\ne 0$.

The maps-to-product condition relates three representations $\pi,\sigma,\rho$ of $G_n,G_a,G_b$. It requires $n=a+b$ and the existence of unramified (trivial on $\mathbb Z_g^\times$) multiplicative characters $\nu_1,\nu_2:\mathbb Q_g^\times\to\mathbb C^\times$ and a nonzero complex-linear map

$$
\Lambda:V\to W\otimes_{\mathbb C}W'
$$

such that for every $p\in G_n$ whose lower-left $b\times a$ block is zero, with diagonal blocks $x\in G_a$ and $y\in G_b$, one has

$$
\Lambda(\pi(p)v) = \nu_1(\det x)\nu_2(\det y)\,(\sigma(x)\otimes\rho(y))(\Lambda v)
$$

for all $v\in V$.

<!-- lean: GlobalTheory.T.seriesIdempotent_mul_of_maps_to_parabolicInduction -->
**Theorem 1 (Factorization of series-idempotent labels).** Let $g$ be a prime, let $S$ be a series-idempotent system for $g$, and let $n,a,b$ be natural numbers. Let $\pi,\sigma,\rho$ be complex representations of $G_n,G_a,G_b$ on complex vector spaces $V,W,W'$, respectively. Assume that $\pi$ is irreducible and that the maps-to-product condition holds for the triple $(\pi,\sigma,\rho)$. Then for every polynomial $F\in Z_g[X]$, if $S$ has $F$ for $\pi$, there exist polynomials $f,f'\in Z_g[X]$ such that $S$ has $f$ for $\sigma$, $S$ has $f'$ for $\rho$, and

$$
F=ff'.
$$

In the proof, the prime hypothesis on $g$ provides the ambient setting in which the series-idempotent system is defined. The irreducibility of $\pi$ and the maps-to-product condition supply exactly the parabolic induction input needed to compare the idempotent label of $\pi$ with those of $\sigma$ and $\rho$. The assumption that $S$ has $F$ for $\pi$ supplies a nonzero vector on which the idempotent $e_n(F)$ acts nontrivially. Applying the parabolic product theorem for series idempotents to these data yields the two polynomials $f$ and $f'$ with the stated properties.
