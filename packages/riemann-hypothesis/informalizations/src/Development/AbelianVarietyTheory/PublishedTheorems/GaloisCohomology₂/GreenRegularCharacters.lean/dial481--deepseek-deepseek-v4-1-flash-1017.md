---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/GreenRegularCharacters.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is statement-only: it defines regular multiplicative characters of the units of a field and states the Green regular-character proposition without proving it. The proposition asserts that for a prime $g$, a positive integer $d$, and a field $K$ of degree $d$ over $\mathbb F_g$, there is an assignment $\tau$ from multiplicative characters of $K^\times$ to complex-valued functions on $\mathrm{GL}_d(\mathbb F_g)$ whose image on regular characters is exactly the cuspidal functions and whose fibers on regular characters are the orbits under the $g$-power map; on elements with irreducible characteristic polynomial it is given by Green’s explicit character sum.

<!-- lean: GlobalTheory.Published.IsRegularChar -->
**Definition 1 (Regular characters).** Let $K$ be a field, let $g,d$ be natural numbers, and let $\theta:K^\times\to\mathbb C^\times$ be a multiplicative character. For $m\ge 0$, let $\theta^m$ denote the character $x\mapsto \theta(x)^m$. Call $\theta$ regular of level $d$ relative to $g$ if for all $i,j$ with $0\le i,j<d$,

$$
\theta^{g^i}=\theta^{g^j}\quad\Longrightarrow\quad i=j.
$$

Equivalently, the $d$ characters $\theta^{g^0},\theta^{g^1},\ldots,\theta^{g^{d-1}}$ are pairwise distinct. For $d=1$ the condition is vacuous.

<!-- lean: GlobalTheory.Published.GreenRegularCharacters -->
**Definition 2 (Green regular-character assertion).** Let $g$ be prime and let $d\ge 1$. Put $\mathbb F_g=\mathbb Z/g\mathbb Z$ and $G_{g,d}=\mathrm{GL}_d(\mathbb F_g)$. For $0<a<d$, define the parabolic restriction operator $\operatorname{Res}_{a,d-a}$ on functions $\chi:G_{g,d}\to\mathbb C$ by
$$
(\operatorname{Res}_{a,d-a}\chi)(h_1,h_2)
=g^{-a(d-a)}\sum_{\substack{x\in G_{g,d}\\ x=\begin{pmatrix}h_1&*\\0&h_2\end{pmatrix}}}\chi(x)
\qquad (h_1\in G_{g,a},\; h_2\in G_{g,d-a}).
$$
Call a complex-valued function $\chi$ on $G_{g,d}$ cuspidal if $d>0$, $\chi$ is the character of an irreducible finite-dimensional complex representation of $G_{g,d}$, and for every $a$ with $0<a<d$ we have $(\operatorname{Res}_{a,d-a}\chi)(1,1)=0$. The assertion is that for every field $K$ with an $\mathbb F_g$-algebra structure and $\dim_{\mathbb F_g}K=d$, there exists a map

$$
\tau:\{\text{multiplicative characters }K^\times\to\mathbb C^\times\}\longrightarrow \{G_{g,d}\to\mathbb C\}
$$

such that, writing $\tau_\theta=\tau(\theta)$ and $e_{g,d}$ for the identity of $G_{g,d}$, the following hold.

1. For every regular $\theta$, the function $\tau_\theta$ is cuspidal,

$$
\tau_\theta(e_{g,d})=\prod_{r=1}^{d-1}(g^r-1),
$$

where $g^r$ is viewed in $\mathbb C$, and for every $y\in G_{g,d}$ whose characteristic polynomial $p_y$ as a $d\times d$ matrix in $M_d(\mathbb F_g)$ is irreducible over $\mathbb F_g$, and every $z\in K^\times$ satisfying $p_y(z)=0$,

$$
\tau_\theta(y)=(-1)^{d-1}\sum_{s=0}^{d-1}\theta(z^{g^s}).
$$

The product is empty, hence equal to $1$, when $d=1$; the powers $z^{g^s}$ are computed in $K^\times$, and the evaluation $p_y(z)$ uses the $\mathbb F_g$-algebra structure on $K$.

2. For regular $\theta,\theta'$,

$$
\tau_\theta=\tau_{\theta'}\quad\Longleftrightarrow\quad \exists k,\ 0\le k<d,\ \theta'=\theta^{g^k}.
$$

3. For every cuspidal function $\chi:G_{g,d}\to\mathbb C$, there exists a regular $\theta$ with $\chi=\tau_\theta$.

Thus the regular characters map onto the cusp functions, and two regular characters have the same image exactly when one is obtained from the other by one of the first $d$ powers of the $g$-power map. The formula in (1) is the explicit Green character sum on elements with irreducible characteristic polynomial.
