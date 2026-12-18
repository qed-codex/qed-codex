---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsCuspidalListHarishChandraPairingNeZeroStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the existence of a cuspidal support for every irreducible complex character of a finite general linear group over a prime field. For a prime $q$ and an irreducible character $\chi$ of $\mathrm{GL}_n(\mathbb{F}_q)$, it produces a finite list $L$ of cuspidal irreducible characters of auxiliary general linear groups, whose degrees sum to $n$, such that $\chi$ has nonzero pairing with the iterated Harish-Chandra product $\operatorname{HC}_L$ of $L$. The argument is a direct application of the previously established cuspidal-list existence theorem.

Let $q$ be a prime number. For each $m\ge 0$, write

$$
G_m=\mathrm{GL}_m(\mathbb{F}_q).
$$

A complex-valued function on a finite group is called irreducible if it is the character of a simple finite-dimensional complex representation. For a finite group $\Gamma$, define the normalized inner product of complex-valued functions $\alpha,\beta$ on $\Gamma$ by

$$
\langle \alpha,\beta\rangle_\Gamma
=
\frac{1}{|\Gamma|}\sum_{x\in\Gamma}\alpha(x)\beta(x^{-1}).
$$

For $0\le a\le n$, let $P_{a,n}=\{x\in G_n : x_{i,j}=0\text{ whenever }j<a\le i<n\}$ be the standard block upper-triangular parabolic subgroup, and for $x\in G_n$ write $\operatorname{tl}_a(x)$ and $\operatorname{br}_{a,b}(x)$ for its raw upper-left $a\times a$ matrix block and its $b\times b$ matrix block starting at index $(a,a)$ (extended by zero outside $n$), and write $\widetilde{\operatorname{tl}}_a(x)\in G_a$ and $\widetilde{\operatorname{br}}_{a,b}(x)\in G_b$ for their invertible parts (mapped to the identity if non-invertible). For $\psi:G_n\to\mathbb C$, its two-block Harish-Chandra restriction $\operatorname{res}_{a,b}(\psi):G_a\times G_b\to\mathbb C$ is

$$
\operatorname{res}_{a,b}(\psi)(h_1,h_2)
=
q^{-ab}\sum_{\substack{x\in P_{a,n}\\ \operatorname{tl}_a(x)=h_1,\,\operatorname{br}_{a,b}(x)=h_2}}\psi(x).
$$

For $\alpha:G_a\to\mathbb C$ and $\beta:G_b\to\mathbb C$, their two-block Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta;n):G_n\to\mathbb C$ is

$$
\operatorname{hc}_{a,b}(\alpha,\beta;n)(x)
=
\frac{1}{|P_{a,n}|}\sum_{\substack{y\in G_n\\ y^{-1}xy\in P_{a,n}}}
\alpha\bigl(\widetilde{\operatorname{tl}}_a(y^{-1}xy)\bigr)\,
\beta\bigl(\widetilde{\operatorname{br}}_{a,b}(y^{-1}xy)\bigr).
$$

A cuspidal pair is a pair $(d,\psi)$ consisting of a natural number $d$ and a complex-valued function $\psi$ on $G_d$ such that $d>0$, $\psi$ is irreducible, and for every integer $a$ with $0<a<d$, $\operatorname{res}_{a,d-a}(\psi)(1,1)=0$. A finite list

$$
L=((d_1,\psi_1),\dots,(d_r,\psi_r))
$$

is cuspidal if every entry $(d_i,\psi_i)$ is cuspidal. Its total degree is

$$
\deg L=\sum_{i=1}^r d_i.
$$

For any finite list $L$ of pairs and any $n\ge 0$, define the iterated Harish-Chandra product $\operatorname{HC}_L^{(n)}:G_n\to\mathbb C$ recursively by setting $\operatorname{HC}_\varnothing^{(n)}\equiv 1$, and for $L=(d,\psi)::M$ setting $\operatorname{HC}_L^{(n)}=\operatorname{hc}_{d,\deg M}(\psi,\operatorname{HC}_M^{(\deg M)};n)$; when $\deg L=n$ we abbreviate $\operatorname{HC}_L=\operatorname{HC}_L^{(n)}$.

<!-- lean: GlobalTheory.T.exists_cuspidal_list_harishChandra_pairing_ne_zero -->
**Theorem.** Let $n\ge 0$, and let $\chi$ be an irreducible complex character of $G_n$. Then there exists a finite cuspidal list

$$
L=((d_1,\psi_1),\dots,(d_r,\psi_r))
$$

such that each $\psi_i$ is a cuspidal irreducible character of $G_{d_i}$, the total degree satisfies

$$
\sum_{i=1}^r d_i=n,
$$

and

$$
\langle \chi,\operatorname{HC}_L\rangle_{G_n}\neq 0.
$$

Equivalently, every irreducible character of $\mathrm{GL}_n(\mathbb{F}_q)$ has nonzero pairing with the iterated Harish-Chandra product $\operatorname{HC}_L$ of some cuspidal list $L$ of total degree $n$.

Proof. The primality of $q$ makes $\mathbb{F}_q$ a finite field, so each $G_m$ is a finite group and the normalized inner product is defined. The irreducibility of $\chi$ is the hypothesis required by the cuspidal-list existence theorem for general linear groups over finite fields, already established in the development. That theorem supplies a cuspidal list $L$ of total degree $n$ whose Harish-Chandra induced character has nonzero inner product with $\chi$. The conclusion records precisely the cuspidality of every entry, the total degree $n$, and the nonvanishing of the pairing.
