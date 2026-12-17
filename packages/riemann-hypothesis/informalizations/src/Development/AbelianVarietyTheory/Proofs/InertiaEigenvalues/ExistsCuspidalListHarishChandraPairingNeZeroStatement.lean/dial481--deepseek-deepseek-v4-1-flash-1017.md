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

The main result is the existence of a cuspidal support for every irreducible complex character of a finite general linear group over a prime field. For a prime $q$ and an irreducible character $\chi$ of $\mathrm{GL}_n(\mathbb{F}_q)$, it produces a finite list of cuspidal irreducible characters of auxiliary general linear groups, whose degrees sum to $n$, such that $\chi$ has nonzero pairing with the Harish-Chandra induced character attached to that list. The argument is a direct application of the previously established cuspidal-list existence theorem.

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

A cuspidal pair is a pair $(d,\psi)$ consisting of a natural number $d$ and a complex-valued function $\psi$ on $G_d$ such that $d>0$, $\psi$ is irreducible, and for every integer $a$ with $0<a<d$, the Harish-Chandra restriction of $\psi$ from $G_d$ to the standard Levi subgroup $G_a\times G_{d-a}$ vanishes at the identity of that Levi subgroup. A finite list

$$
L=((d_1,\psi_1),\dots,(d_r,\psi_r))
$$

is cuspidal if every entry $(d_i,\psi_i)$ is cuspidal. Its total degree is

$$
\deg L=\sum_{i=1}^r d_i.
$$

For such a list with total degree $n$, let $\operatorname{HC}_L$ be the Harish-Chandra induced character on $G_n$ from the standard Levi subgroup $G_{d_1}\times\cdots\times G_{d_r}$ of the tensor product $\psi_1\otimes\cdots\otimes\psi_r$. For the empty list, $\operatorname{HC}_L$ is the trivial character of $G_0$.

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

Equivalently, every irreducible character of $\mathrm{GL}_n(\mathbb{F}_q)$ has nonzero pairing with the Harish-Chandra induced character attached to some cuspidal list of total degree $n$.

Proof. The primality of $q$ makes $\mathbb{F}_q$ a finite field, so each $G_m$ is a finite group and the normalized inner product is defined. The irreducibility of $\chi$ is the hypothesis required by the cuspidal-list existence theorem for general linear groups over finite fields, already established in the development. That theorem supplies a cuspidal list $L$ of total degree $n$ whose Harish-Chandra induced character has nonzero inner product with $\chi$. The conclusion records precisely the cuspidality of every entry, the total degree $n$, and the nonvanishing of the pairing.
