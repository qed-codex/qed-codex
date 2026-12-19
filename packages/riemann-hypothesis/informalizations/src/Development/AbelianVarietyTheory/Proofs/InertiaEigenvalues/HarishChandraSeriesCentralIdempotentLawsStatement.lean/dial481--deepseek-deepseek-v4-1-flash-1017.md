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

The main result is the Harish-Chandra series central idempotent laws. For a prime $g\ge 5$, a label datum $L$, and under the Green hypothesis, the Harish-Chandra series elements $E_L^{(n)}(f)$ indexed by polynomials $f\in\mathbb F_g[X]$ are central idempotents in the complex group algebra $\mathbb C[\mathrm{GL}_n(\mathbb F_g)]$; distinct polynomial labels give orthogonal idempotents, the only possible nonzero labels are monic polynomials of degree $n$ with nonzero constant term, and the sum over that finite set of labels is the identity.

For a prime $\ell$ and $n\ge 0$, put $G_{\ell,n}=\mathrm{GL}_n(\mathbb F_\ell)$. A label datum $M=(\iota,(u_r)_{r\ge 1})$ for $\ell$ consists of a multiplicative homomorphism $\iota:\overline{\mathbb F}_\ell\to\mathbb C$ (from the algebraic closure $\overline{\mathbb F}_\ell$ of $\mathbb F_\ell$) that is injective on nonzero elements, together with a sequence $(u_r)_{r\ge1}$ in $\overline{\mathbb F}_\ell$ such that $u_r$ has multiplicative order $\ell^r-1$ and

$$
u_{rs}^{(\ell^{rs}-1)/(\ell^r-1)}=u_r
$$

for all positive integers $r,s$. Given $M$ and $d\ge 1$, define $\theta_{M,d}:\overline{\mathbb F}_\ell\times\overline{\mathbb F}_\ell\to\mathbb C$ by $\theta_{M,d}(x,z)=\iota(x)^k$ if $z=u_d^k$ for some $k\in\mathbb N$ (choosing a witness $k$, noting that $\iota(x)^{\ell^d-1}=1$ for $x\in\mathbb F_{\ell^d}^\times$), and $\theta_{M,d}(x,z)=0$ otherwise.

For $a,b,n\ge 0$, let $P_{a,n}\subset G_{\ell,n}$ be the subgroup of matrices $x$ whose entries $x_{ij}$ vanish whenever $j<a\le i$ (using $0$-based indexing), and write $\mathrm{tl}_a(x)=(x_{i,j})_{0\le i,j<a}$ for the $a\times a$ top-left block and $\mathrm{br}_{a,b}(x)=(x_{a+i,a+j})_{0\le i,j<b}$ for the $b\times b$ block starting at $(a,a)$ (both extended by zero outside the matrix bounds; when $a+b=n$, $\mathrm{br}_{a,b}(x)$ is the bottom-right $b\times b$ block). The two-block Harish-Chandra restriction of $\chi:G_{\ell,n}\to\mathbb C$ is

$$
\operatorname{res}_{a,b}\chi(h_1,h_2)=\ell^{-ab}\sum_{\substack{x\in P_{a,n}\\ \mathrm{tl}_a(x)=h_1,\ \mathrm{br}_{a,b}(x)=h_2}}\chi(x)
\qquad (h_1\in G_{\ell,a},\ h_2\in G_{\ell,b}),
$$

and for $\alpha:G_{\ell,a}\to\mathbb C$ and $\beta:G_{\ell,b}\to\mathbb C$, the two-block Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta):G_{\ell,n}\to\mathbb C$ is

$$
\operatorname{hc}_{a,b}(\alpha,\beta)(x)=|P_{a,n}|^{-1}\sum_{\substack{y\in G_{\ell,n}\\ y^{-1}xy\in P_{a,n}}}\alpha(\widetilde{\mathrm{tl}}_a(y^{-1}xy))\,\beta(\widetilde{\mathrm{br}}_{a,b}(y^{-1}xy)),
$$

where $\widetilde{M}\in G_{\ell,m}$ equals $M$ if $M$ is invertible and $1$ otherwise. For a finite list $Q=((d_1,\xi_1),\dots,(d_k,\xi_k))$ of pairs $(d_i,\xi_i)$ with $\xi_i:G_{\ell,d_i}\to\mathbb C$, the iterated Harish-Chandra product $\operatorname{hcL}(Q,n):G_{\ell,n}\to\mathbb C$ is defined recursively by $\operatorname{hcL}([],n)(x)=1$ and $\operatorname{hcL}((d_1,\xi_1)::Q',n)=\operatorname{hc}_{d_1,\sum_{i\ge 2}d_i}(\xi_1,\operatorname{hcL}(Q',\sum_{i\ge 2}d_i))$.

A polynomial $P\in\mathbb F_\ell[X]$ is prime-labelled of degree $d$ if it is monic, irreducible, of degree $d$, with nonzero constant term. A function $\chi:G_{\ell,d}\to\mathbb C$ is an irreducible character if it is the character of a simple finite-dimensional complex representation of $G_{\ell,d}$, and is cuspidal if $d>0$, $\chi$ is an irreducible character, and $\operatorname{res}_{a,d-a}\chi(1,1)=0$ for all $0<a<d$. It is a cuspidal character for $(M,P)$ if $P$ is prime-labelled of degree $d$, $\chi$ is cuspidal, and for every root $x\in\overline{\mathbb F}_\ell$ of $P$, every $y\in G_{\ell,d}$ whose characteristic polynomial is irreducible over $\mathbb F_\ell$, and every root $z\in\overline{\mathbb F}_\ell$ of that characteristic polynomial,

$$
\chi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_{M,d}(x,z^{\ell^i}).
$$

The Green hypothesis is the following. For every prime $\ell$, every label datum $M$ for $\ell$, and every positive integer $d$, there is a map $\tau$ from $\mathbb F_\ell[X]$ to complex-valued functions on $G_{\ell,d}$ such that $\tau$ carries prime-labelled polynomials of degree $d$ injectively onto the cuspidal characters of $G_{\ell,d}$, with each $\tau(P)$ a cuspidal character for $(M,P)$ whose value at the identity is

$$
\prod_{i=1}^{d-1}(\ell^i-1).
$$

For $\alpha,\beta:G_{g,n}\to\mathbb C$, define the pairing $\langle\alpha,\beta\rangle=|G_{g,n}|^{-1}\sum_{x\in G_{g,n}}\alpha(x)\beta(x^{-1})$. A polynomial $f\in\mathbb F_g[X]$ is a label for $\chi:G_{g,n}\to\mathbb C$ (with respect to $L$) if there exists a finite list of pairs $(P_i,(d_i,\xi_i))$ such that each $\xi_i$ is a cuspidal character for $(L,P_i)$, $\sum_i d_i=n$, $f=\prod_i P_i$, and $\langle\chi,\operatorname{hcL}(((d_i,\xi_i)),n)\rangle\ne 0$. For each $\chi:G_{g,n}\to\mathbb C$, define the element $z_\chi\in\mathbb C[G_{g,n}]$ by

$$
z_\chi=\frac{\chi(1)}{|G_{g,n}|}\sum_{x\in G_{g,n}}\chi(x^{-1})[x],
$$

where $[x]$ denotes the basis element of $\mathbb C[G_{g,n}]$ corresponding to $x$. Define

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
