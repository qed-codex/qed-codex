---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/LabelUniqueOfIrreducibleStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a uniqueness theorem for labels of irreducible complex representations of $\mathrm{GL}_n(\mathbb{Q}_g)$: under the assumptions $g\ge 5$ and the Green condition, an irreducible representation has at most one label. The proof is a direct specialization of the one-label uniqueness theorem.

A label datum for a prime $g$ consists of a multiplicative homomorphism $\theta$ from the algebraic closure $\overline{\mathbb F}_g$ of $\mathbb F_g$ to $\mathbb{C}$, injective on nonzero elements, together with a sequence $(x_r)_{r\ge1}$ in $\overline{\mathbb F}_g$ such that $x_r$ has multiplicative order $g^r-1$ for every $r>0$, and

$$
x_{rs}^{(g^{rs}-1)/(g^r-1)}=x_r
$$

for all positive integers $r,s$.

For a prime $p$ and $d\ge 0$, write $G_{p,d}=\mathrm{GL}_d(\mathbb F_p)$. For $a,b,m\ge 0$ (using $0$-based matrix indices), let $P_{a,m}\subset G_{p,m}$ be the parabolic subgroup of matrices $y$ with $y_{ij}=0$ whenever $j<a\le i$, write $\operatorname{tl}_a(y)=(y_{i,j})_{0\le i,j<a}$ for the $a\times a$ top-left block and $\operatorname{br}_{a,b}(y)=(y_{a+i,a+j})_{0\le i,j<b}$ for the $b\times b$ block starting at $(a,a)$ (both extended by zero outside the matrix bounds; when $a+b=m$, $\operatorname{br}_{a,b}(y)$ is the bottom-right $b\times b$ block), and write $\widetilde{M}\in G_{p,k}$ for $M$ if $M$ is invertible and $1$ otherwise. Define the two-block Harish-Chandra restriction of $\chi:G_{p,m}\to\mathbb C$ by

$$
\operatorname{res}_{a,b}\chi(h_1,h_2)
=
p^{-ab}\sum_{\substack{y\in P_{a,m}\\ \operatorname{tl}_a(y)=h_1,\ \operatorname{br}_{a,b}(y)=h_2}}\chi(y)
\qquad (h_1\in G_{p,a},\ h_2\in G_{p,b}),
$$

and for $\alpha:G_{p,a}\to\mathbb C$, $\beta:G_{p,b}\to\mathbb C$, define the two-block Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta)_m:G_{p,m}\to\mathbb C$ by

$$
\operatorname{hc}_{a,b}(\alpha,\beta)_m(y)
=
|P_{a,m}|^{-1}\sum_{\substack{w\in G_{p,m}\\ w^{-1}yw\in P_{a,m}}}\alpha\bigl(\widetilde{\operatorname{tl}}_a(w^{-1}yw)\bigr)\,\beta\bigl(\widetilde{\operatorname{br}}_{a,b}(w^{-1}yw)\bigr).
$$

For a finite list $C=((d_1,\xi_1),\dots,(d_k,\xi_k))$ with $\xi_i:G_{p,d_i}\to\mathbb C$, define the iterated Harish-Chandra product $\operatorname{hcL}(C,m):G_{p,m}\to\mathbb C$ recursively by $\operatorname{hcL}([],m)(y)=1$ and $\operatorname{hcL}((d_1,\xi_1)::C',m)=\operatorname{hc}_{d_1,\sum_{i\ge 2}d_i}(\xi_1,\operatorname{hcL}(C',\sum_{i\ge 2}d_i))_m$.

Given a label datum $M=(\theta,(x_r)_{r\ge 1})$ for $p$, set $\Theta_{M,d}(x,z)=\theta(x)^k$ if $z=x_d^k$ for some $k\in\mathbb N$ (choosing a witness $k$) and $0$ otherwise. A polynomial $P\in\mathbb F_p[X]$ is a prime label at level $d$ if it is monic, irreducible, of degree $d$, with nonzero constant term. A function $\chi:G_{p,d}\to\mathbb C$ is a cusp function (cuspidal) if $d>0$, $\chi$ is an irreducible character (the character of a simple finite-dimensional complex representation of $G_{p,d}$), and $\operatorname{res}_{a,d-a}\chi(1,1)=0$ for all $0<a<d$; it is a cusp of $(M,P)$ if in addition $P$ is a prime label at level $d$ and for every root $x\in\overline{\mathbb F}_p$ of $P$, every $y\in G_{p,d}$ with irreducible characteristic polynomial, and every root $z\in\overline{\mathbb F}_p$ of that characteristic polynomial,

$$
\chi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\Theta_{M,d}(x,z^{p^i}).
$$

The Green condition is the following parameterization hypothesis. For every prime $p$, every label datum $M$ for $p$, and every positive integer $d$, there is a map $\tau$ assigning to each polynomial $Q$ over $\mathbb{Z}/p\mathbb{Z}$ a complex-valued function on $G_{p,d}$ such that:

- for every prime label $P$ at level $d$, the function $\tau(P)$ is a cusp of $(M,P)$ and
  

$$
\tau(P)(1)=\prod_{i=1}^{d-1}(p^i-1);
$$

- if $P$ and $P'$ are prime labels at level $d$ and $\tau(P)=\tau(P')$, then $P=P'$;
- every cusp function $\chi$ on $G_{p,d}$ is equal to $\tau(P)$ for some prime label $P$ at level $d$.

For $\alpha,\beta:G_{g,n}\to\mathbb C$, set $\langle\alpha,\beta\rangle=|G_{g,n}|^{-1}\sum_{y\in G_{g,n}}\alpha(y)\beta(y^{-1})$, and for $\chi:G_{g,n}\to\mathbb C$ define the group-algebra element $z_\chi=\frac{\chi(1)}{|G_{g,n}|}\sum_{y\in G_{g,n}}\chi(y^{-1})[y]\in\mathbb C[G_{g,n}]$. A polynomial $f\in(\mathbb Z/g\mathbb Z)[X]$ is a character label for $\chi:G_{g,n}\to\mathbb C$ with respect to $L$ if there exists a finite list $((P_1,(d_1,\xi_1)),\dots,(P_k,(d_k,\xi_k)))$ such that each $\xi_i$ is a cusp of $(L,P_i)$, $\sum_i d_i=n$, $f=\prod_i P_i$, and $\langle\chi,\operatorname{hcL}(((d_1,\xi_1),\dots,(d_k,\xi_k)),n)\rangle\ne 0$. Define the Harish-Chandra series element

$$
E_L^{(n)}(f)=\sum_{\substack{\chi\text{ irreducible}\\ f\text{ is a character label for }\chi\text{ w.r.t. }L}} z_\chi \in \mathbb C[G_{g,n}].
$$

Let $\operatorname{inc}:\mathrm{GL}_n(\mathbb Z_g)\to\mathrm{GL}_n(\mathbb Q_g)$ be the natural inclusion, let $\operatorname{red}:\mathrm{GL}_n(\mathbb Z_g)\to G_{g,n}$ be reduction modulo $g$, and let $\operatorname{lift}:G_{g,n}\to\mathrm{GL}_n(\mathbb Q_g)$ be $\operatorname{inc}\circ s$ where $s$ is a chosen right inverse to $\operatorname{red}$. For a representation $\pi$ of $\mathrm{GL}_n(\mathbb{Q}_g)$ on $V$, let $\pi^{K_1}=\{v\in V:\pi(\operatorname{inc}(k))v=v\text{ for all }k\in\ker(\operatorname{red})\}$ denote the subspace of vectors fixed by the first principal congruence subgroup $K_1=\ker(\operatorname{red})$, and for $a=\sum_{y\in G_{g,n}}a_y[y]\in\mathbb C[G_{g,n}]$ define the linear operator $\operatorname{act}_K(\pi,a)=\sum_{y\in G_{g,n}}a_y\,\pi(\operatorname{lift}(y))$ on $V$. A polynomial $f\in(\mathbb{Z}/g\mathbb{Z})[X]$ is a label for $\pi$ (with respect to $L$) if there exists $v\in \pi^{K_1}$ such that $\operatorname{act}_K(\pi,E_L^{(n)}(f))v\ne 0$.

An irreducible representation is one for which $V$ is nontrivial and the only complex subspaces stable under all group elements are $0$ and $V$.

<!-- lean: GlobalTheory.T.label_unique_of_irreducible -->
**Theorem (Label uniqueness).** Let $g$ be a prime with $g\ge5$, let $L$ be a label datum for $g$, and assume the Green condition. Let $n$ be a natural number, let $V$ be a complex vector space, and let $\pi$ be an irreducible representation of $\mathrm{GL}_n(\mathbb{Q}_g)$ on $V$. If $f,f'\in(\mathbb{Z}/g\mathbb{Z})[X]$ are both labels for $\pi$, then $f=f'$.

Proof. The proof is a direct specialization of the one-label uniqueness theorem. The assumptions $g\ge5$, the Green condition, and the irreducibility of $\pi$ supply its hypotheses, while the two label assertions for $f$ and $f'$ supply its two nonvanishing hypotheses. Applying that theorem yields $f=f'$.
