---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesCentralIdempotentLawsStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Harish-Chandra series central idempotent laws. For a prime $g\ge 5$, a label datum $L$, and under the Green hypothesis, the Harish-Chandra series elements attached to polynomials over $\mathbb F_g$ are central idempotents in the complex group algebra of $\mathrm{GL}_n(\mathbb F_g)$; distinct polynomial labels give orthogonal idempotents, the only possible nonzero labels are monic polynomials of degree $n$ with nonzero constant term, and the sum over that finite set of labels is the identity.

For a prime $g$, a label datum for $g$ consists of a multiplicative homomorphism from the algebraic closure $\overline{\mathbb F}_g$ of $\mathbb F_g$ to $\mathbb C$, injective on nonzero elements, together with a sequence $(u_r)_{r\ge1}$ in $\overline{\mathbb F}_g$ such that $u_r$ has multiplicative order $g^r-1$ and

$$
u_{rs}^{(g^{rs}-1)/(g^r-1)}=u_r
$$

for all positive integers $r,s$.

A polynomial $P\in\mathbb F_\ell[X]$ is prime-labelled of degree $d$ if it is monic, irreducible, of degree $d$, with nonzero constant term. A complex-valued function $\chi$ on $\mathrm{GL}_d(\mathbb F_\ell)$ is cuspidal if $d>0$, $\chi$ is an irreducible character, and its proper two-block Harish-Chandra restrictions vanish at the identity pair; it is a cuspidal character for $(M,P)$ if in addition $P$ is prime-labelled of degree $d$ and $\chi$ satisfies Green's character formula determined by $M$ and $P$ on elements with irreducible characteristic polynomial.

The Green hypothesis is the following. For every prime $\ell$, every label datum $M$ for $\ell$, and every positive integer $d$, there is a map $\tau$ from $\mathbb F_\ell[X]$ to complex-valued functions on $\mathrm{GL}_d(\mathbb F_\ell)$ such that $\tau$ carries prime-labelled polynomials of degree $d$ injectively onto the cuspidal characters of $\mathrm{GL}_d(\mathbb F_\ell)$, with each $\tau(P)$ a cuspidal character for $(M,P)$ whose value at the identity is

$$
\prod_{i=1}^{d-1}(\ell^i-1).
$$

Put $G_{g,n}=\mathrm{GL}_n(\mathbb F_g)$. A polynomial $f\in\mathbb F_g[X]$ is a label for a function $\chi:G_{g,n}\to\mathbb C$ (with respect to $L$) if $f$ is the product of prime-labelled polynomials $P_i$ paired with cuspidal characters $\xi_i$ for $(L,P_i)$ of total degree $n$ whose iterated Harish-Chandra product has nonzero inner product with $\chi$. For each irreducible character $\chi$ of $G_{g,n}$, let $z_\chi$ be its associated central idempotent in $\mathbb C[G_{g,n}]$. Define

$$
E_L^{(n)}(f)
=
\sum_{\substack{\chi \text{ irreducible}\\ f \text{ is a label for } \chi \text{ w.r.t. } L}}
z_\chi .
$$

<!-- lean: GlobalTheory.T.harishChandraSeriesCentralIdempotent_laws -->
**Theorem 1 (Harish-Chandra series central idempotent laws).** Let $g$ be a prime, let $L$ be a label datum for $g$, assume $5\le g$ and the Green hypothesis, and let $n\ge0$. Then for all $f,f'\in\mathbb F_g[X]$ and all $a\in\mathbb C[G_{g,n}]$:

1. $E_L^{(n)}(f)^2=E_L^{(n)}(f)$;
2. $E_L^{(n)}(f)a=aE_L^{(n)}(f)$;
3. if $f\ne f'$, then $E_L^{(n)}(f)E_L^{(n)}(f')=0$;
4. if $f$ fails to be monic of degree $n$ with nonzero constant coefficient, then $E_L^{(n)}(f)=0$;
5. there exists a finite set $S\subseteq\mathbb F_g[X]$ such that $f\in S$ exactly when $f$ is monic, $\deg f=n$, and $f(0)\ne0$, and

$$
\sum_{f\in S} E_L^{(n)}(f)=1.
$$

The theorem is the assembled form of the already established laws for these Harish-Chandra series elements. The assumptions that $g$ is prime, $5\le g$, and the Green hypothesis are exactly the hypotheses under which those laws are available. The first three conclusions say that the elements are central idempotents and that distinct labels are orthogonal. The fourth says that the only possible nonzero members are indexed by monic degree-$n$ polynomials with nonzero constant term. The fifth says that the sum of these idempotents over that finite indexing set is the identity, so the nonzero members of the family form an orthogonal decomposition of the identity in the complex group algebra.
