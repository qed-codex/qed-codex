---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionCuspidalProductSumSubsetStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a subset-sum formula for Harish-Chandra restriction of a product of cuspidal functions on general linear groups over a finite field. It says that restricting a product at a block decomposition of total size $a+b$ decomposes as the sum, over all ways of choosing a subproduct of total degree $a$, of the product of the chosen subproduct (evaluated at the first block argument) and the complementary subproduct (evaluated at the second block argument).

Let $g$ be a prime number, let $F=\mathbb F_g$, and for $n\ge 0$ let

$$
G_n=\mathrm{GL}_n(F).
$$

A degree-function pair of degree $d$ is a pair $(d,\chi)$, where $\chi:G_d\to\mathbb C$ is a complex-valued function. For a list

$$
L=((d_1,\chi_1),\ldots,(d_m,\chi_m))
$$

of such pairs, define its total degree by

$$
\deg L=\sum_{i=1}^m d_i.
$$

For $r,s\ge 0$ and a function $\chi:G_{r+s}\to\mathbb C$, define the Harish-Chandra restriction

$$
\operatorname{R}_{r,s}\chi:G_r\times G_s\to\mathbb C
$$

by

$$
(\operatorname{R}_{r,s}\chi)(u,v)
=
g^{-rs}
\sum_{\substack{w\in G_{r+s}\\ w\text{ lies in the standard }(r,s)\text{-parabolic}\\ \text{with upper-left block }u\text{ and lower-right block }v}}
\chi(w).
$$

Thus the sum is over matrices in the standard block parabolic subgroup whose upper-left $r\times r$ block is $u$ and whose lower-right $s\times s$ block is $v$, normalized by $g^{-rs}$.

A function $\chi:G_d\to\mathbb C$ is cuspidal if $d>0$, $\chi$ is the character of a simple finite-dimensional complex representation of $G_d$, and for every integer $r$ with $0<r<d$,

$$
(\operatorname{R}_{r,d-r}\chi)(\mathbf 1_r,\mathbf 1_{d-r})=0,
$$

where $\mathbf 1_r$ and $\mathbf 1_{d-r}$ are the identity matrices in $G_r$ and $G_{d-r}$.

For $r,s,n\ge 0$, let $P_r^{(n)}=\{w\in G_n : w_{i,j}=0\text{ whenever }j<r\le i<n\}$ be the standard block upper-triangular parabolic subgroup of $G_n$, and for $w\in G_n$ write $\operatorname{tl}_r(w)\in G_r$ and $\operatorname{br}_{r,s}(w)\in G_s$ for the invertible parts of the top-left $r\times r$ block and the $s\times s$ block starting at index $(r,r)$ (extended by zero outside $n$ and mapped to the identity if non-invertible). For $\alpha:G_r\to\mathbb C$ and $\beta:G_s\to\mathbb C$, their Harish-Chandra product $\operatorname{hc}_{r,s}(\alpha,\beta;n):G_n\to\mathbb C$ is

$$
\operatorname{hc}_{r,s}(\alpha,\beta;n)(x)
=
\frac{1}{|P_r^{(n)}|}
\sum_{\substack{y\in G_n\\ y^{-1}xy\in P_r^{(n)}}}
\alpha\bigl(\operatorname{tl}_r(y^{-1}xy)\bigr)\,
\beta\bigl(\operatorname{br}_{r,s}(y^{-1}xy)\bigr).
$$

Let $\mathcal P_L$ denote the iterated Harish-Chandra product of the list $L$, defined recursively: the empty list gives the constant function $1$ on $G_0$, and if $L$ has first datum $(d,\chi)$ and tail $M$, then $\mathcal P_L=\operatorname{hc}_{d,\deg M}(\chi,\mathcal P_M;d+\deg M)$ on $G_{d+\deg M}$.

For a subset $I\subseteq\{1,\ldots,m\}$, let $L_I$ be the sublist of $L$ formed by the pairs indexed by $I$, in increasing order, and let $L_{I^c}$ be the complementary sublist, again in increasing order.

<!-- lean: GlobalTheory.T.harishChandraRestriction_cuspidal_product_sum_subsets -->
**Theorem.** Let $g$ be prime, let $L=((d_1,\chi_1),\ldots,(d_m,\chi_m))$ be a list of degree-function pairs, and let $a,b\ge 0$ satisfy

$$
\deg L=a+b.
$$

Assume that every $\chi_i$ is cuspidal. Then for every $u\in G_a$ and $v\in G_b$,

$$
(\operatorname{R}_{a,b}\mathcal P_L)(u,v)
=
\sum_{\substack{I\subseteq\{1,\ldots,m\}\\ \deg L_I=a}}
\mathcal P_{L_I}(u)\,\mathcal P_{L_{I^c}}(v).
$$

The sum is over all subsets of indices whose selected sublist has total degree $a$; the complementary sublist then has total degree $b$.

The proof is the cuspidal product-sum theorem for Harish-Chandra products. The primality of $g$ ensures that the base ring is the field $\mathbb F_g$, so the groups $G_n$ are general linear groups over a field. The cuspidality of each component is exactly the hypothesis needed for the product-sum decomposition. The degree identity $\deg L=a+b$ identifies the ambient group of $\mathcal P_L$ with $G_{a+b}$, making the restriction $\operatorname{R}_{a,b}$ available. The displayed formula is precisely the resulting decomposition into contributions from subproducts of total degree $a$ and their complementary subproducts.
