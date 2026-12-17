---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/IsCharLab.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$. This module sets up local $p$-adic group actions and group-algebra operators used to formulate label tests and parabolic vectors for complex representations of $\mathrm{GL}_n(\mathbb{Q}_p)$. Its content is a sequence of definitions: the integral-to-rational inclusion, reduction modulo $p$, a chosen lift, the fixed space of the principal congruence subgroup, the induced action of the finite group algebra of $\mathrm{GL}_n(\mathbb{F}_p)$, irreducibility, label tests, block diagonal constructions, parabolic vectors, a top action, character labels, and an intertwining condition for block-upper-triangular matrices.

## The $p$-adic general linear groups

For $n\ge 0$, let $\mathrm{GL}_n(R)$ denote the group of invertible $n\times n$ matrices over a ring $R$.

<!-- lean: GlobalTheory.GLp.inc -->
The inclusion

$$
\iota_n:\mathrm{GL}_n(\mathbb{Z}_p)\longrightarrow \mathrm{GL}_n(\mathbb{Q}_p)
$$

applies the ring inclusion $\mathbb{Z}_p\hookrightarrow\mathbb{Q}_p$ to matrix entries.

<!-- lean: GlobalTheory.GLp.red -->
The reduction map

$$
\rho_n:\mathrm{GL}_n(\mathbb{Z}_p)\longrightarrow \mathrm{GL}_n(\mathbb{F}_p)
$$

applies reduction modulo $p$ to matrix entries.

<!-- lean: GlobalTheory.GLp.lift -->
The chosen lift

$$
\ell_n:\mathrm{GL}_n(\mathbb{F}_p)\longrightarrow \mathrm{GL}_n(\mathbb{Q}_p)
$$

sends a finite-field matrix to the image under $\iota_n$ of a chosen preimage under $\rho_n$.

## Fixed vectors and the finite group-algebra action

<!-- lean: GlobalTheory.GLp.fixK1 -->
Let $V$ be a complex vector space and let $\pi$ be a representation of $\mathrm{GL}_n(\mathbb{Q}_p)$ on $V$. Set

$$
K_1=\ker \rho_n\subseteq \mathrm{GL}_n(\mathbb{Z}_p).
$$

The fixed subspace is

$$
V^{K_1}_{\pi}
=
\bigcap_{k\in K_1}\ker\bigl(\pi(\iota_n(k))-\mathrm{id}_V\bigr).
$$

Thus $V^{K_1}_{\pi}$ consists of the vectors fixed by every element of the principal congruence subgroup $K_1$.

<!-- lean: GlobalTheory.GLp.actK -->
For $\alpha\in\mathbb{C}[\mathrm{GL}_n(\mathbb{F}_p)]$, write $\alpha_x$ for its coefficient at $x$. Define the complex-linear endomorphism

$$
A_{\alpha}^{\pi}
=
\sum_{x\in\mathrm{GL}_n(\mathbb{F}_p)}
\alpha_x\,\pi(\ell_n(x)).
$$

The sum is finite because $\mathrm{GL}_n(\mathbb{F}_p)$ is finite.

## Irreducibility

<!-- lean: GlobalTheory.GLp.IsIrrRep -->
For any group $G$, a complex representation $\pi$ of $G$ on $V$ is called irreducible if $V$ is nontrivial and every complex subspace $W\subseteq V$ satisfying

$$
\pi(g)W\subseteq W
\qquad\text{for all }g\in G
$$

is either $0$ or $V$.

## Label data and the label test

A label datum $L$ consists of a multiplicative map

$$
\tau_L:\overline{\mathbb{F}}_p\longrightarrow \mathbb{C}
$$

which is injective on nonzero elements, together with a sequence of elements $\gamma_d\in \overline{\mathbb{F}}_p$ for $d\ge 0$ such that:

- for every positive integer $d$,

$$
\gamma_d \text{ has order } p^d-1;
$$

- for all positive integers $d,e$,

$$
\gamma_{d e}^{\frac{p^{d e}-1}{p^d-1}}=\gamma_d.
$$

In particular, $\gamma_1$ has order $p-1$.

For $f\in\mathbb{F}_p[X]$, let

$$
E_{L,n,f}\in \mathbb{C}[\mathrm{GL}_n(\mathbb{F}_p)]
$$

be the finite sum, over irreducible characters of $\mathrm{GL}_n(\mathbb{F}_p)$ with label $f$, of the associated central group-algebra elements.

<!-- lean: GlobalTheory.GLp.HasLab -->
The label test $\mathrm{HasLab}(L,\pi,f)$ holds if there exists a vector

$$
v\in V^{K_1}_{\pi}
$$

such that

$$
A_{E_{L,n,f}}^{\pi}v\neq 0.
$$

## Block diagonal elements

<!-- lean: GlobalTheory.GLp.blk -->
For $a,b,n\ge 0$, $x\in\mathrm{GL}_a(\mathbb{F}_p)$, and $y\in\mathrm{GL}_b(\mathbb{F}_p)$, define

$$
B_{a,b,n}(x,y)\in M_n(\mathbb{F}_p)
$$

by

$$
(B_{a,b,n}(x,y))_{ij}=
\begin{cases}
x_{ij}, & i<a,\ j<a,\\
y_{i-a,j-a}, & a\le i,\ a\le j,\ i-a<b,\ j-a<b,\\
0, & \text{otherwise}.
\end{cases}
$$

Let

$$
\operatorname{blk}_{a,b,n}(x,y)\in \mathrm{GL}_n(\mathbb{F}_p)
$$

be the unit represented by $B_{a,b,n}(x,y)$ when this matrix is invertible, and the identity matrix otherwise. In the usual case $n=a+b$, this is the block diagonal matrix with diagonal blocks $x$ and $y$.

## Parabolic vectors

Let

$$
\omega:\mathbb{F}_p^\times\longrightarrow \mathbb{C}^\times
$$

be a multiplicative character and let $v\in V$. For $u\in\mathrm{GL}_n(\mathbb{F}_p)$ with matrix $U$, define $\operatorname{InPar}_a(U)$ by

$$
\operatorname{InPar}_a(U) \iff U_{ij}=0 \text{ whenever } j<a\le i.
$$

Let $\operatorname{tl}_a(U)\in M_a(\mathbb{F}_p)$ have entries

$$
\operatorname{tl}_a(U)_{ij}=
\begin{cases}
U_{ij}, & i<n,\ j<n,\\
0, & \text{otherwise},
\end{cases}
\qquad 0\le i,j<a,
$$

and let $\operatorname{br}_{a,b}(U)\in M_b(\mathbb{F}_p)$ have entries

$$
\operatorname{br}_{a,b}(U)_{ij}=
\begin{cases}
U_{a+i,a+j}, & a+i<n,\ a+j<n,\\
0, & \text{otherwise},
\end{cases}
\qquad 0\le i,j<b.
$$

<!-- lean: GlobalTheory.GLp.IsParVec -->
A vector $v$ is a parabolic vector of type $(a,b,\omega)$ if:

1. $v\in V^{K_1}_{\pi}$;
2. for every $u\in\mathrm{GL}_n(\mathbb{F}_p)$ with $\operatorname{InPar}_a(U)$, $\operatorname{tl}_a(U)=I_a$, and $\operatorname{br}_{a,b}(U)=I_b$, one has
   

$$
\pi(\ell_n(u))v=v;
$$

3. for every $y\in\mathrm{GL}_b(\mathbb{F}_p)$,
   

$$
\pi\bigl(\ell_n(\operatorname{blk}_{a,b,n}(I_a,y))\bigr)v
   =
   \omega(\det y)\,v.
$$

## The top action

<!-- lean: GlobalTheory.GLp.actTop -->
For $\eta\in\mathbb{C}[\mathrm{GL}_a(\mathbb{F}_p)]$, define the complex-linear endomorphism

$$
T_{\eta}^{\pi}
=
\sum_{x\in\mathrm{GL}_a(\mathbb{F}_p)}
\eta_x\,\pi\bigl(\ell_n(\operatorname{blk}_{a,b,n}(x,I_b))\bigr).
$$

Again the sum is finite.

## Character labels

<!-- lean: GlobalTheory.GLp.IsCharLab -->
Let

$$
\chi:\mathbb{F}_p^\times\longrightarrow \mathbb{C}^\times
$$

be a multiplicative character and let $c\in\mathbb{F}_p$. The relation $\mathrm{IsCharLab}(L,\chi,c)$ holds if $c\neq 0$ and, for every unit $u\in\mathbb{F}_p^\times$ whose image $\bar u$ in $\overline{\mathbb{F}}_p$ equals $\gamma_1$, one has

$$
\chi(u)=\tau_L(\bar c),
$$

where $\bar c$ is the image of $c$ in $\overline{\mathbb{F}}_p$.

## Intertwining with a block-upper-triangular subgroup

<!-- lean: GlobalTheory.GLp.MapsToInd -->
Let $W$ be a complex vector space, let $\sigma$ be a representation of $\mathrm{GL}_a(\mathbb{Q}_p)$ on $W$, and let

$$
\nu_1,\nu_2:\mathbb{Q}_p^\times\longrightarrow \mathbb{C}^\times
$$

be multiplicative characters. The relation

$$
\mathrm{MapsToInd}(\pi,a,b,\sigma,\nu_1,\nu_2)
$$

holds if there exists a nonzero complex-linear map

$$
\Phi:V\longrightarrow W
$$

such that, for all $P\in\mathrm{GL}_n(\mathbb{Q}_p)$, $X\in\mathrm{GL}_a(\mathbb{Q}_p)$, and $Y\in\mathrm{GL}_b(\mathbb{Q}_p)$ satisfying

- $P_{ij}=0$ whenever $j<a\le i$;
- for $0\le i,j<a$,
  

$$
X_{ij}=
  \begin{cases}
  P_{ij}, & i<n,\ j<n,\\
  0, & \text{otherwise};
  \end{cases}
$$

- for $0\le i,j<b$,
  

$$
Y_{ij}=
  \begin{cases}
  P_{a+i,a+j}, & a+i<n,\ a+j<n,\\
  0, & \text{otherwise},
  \end{cases}
$$

one has, for every $v\in V$,

$$
\Phi(\pi(P)v)
=
\bigl(\nu_1(\det X)\nu_2(\det Y)\bigr)\,
\sigma(X)(\Phi(v)).
$$

The scalar $\nu_1(\det X)\nu_2(\det Y)\in\mathbb{C}^\times$ is embedded in $\mathbb{C}$. The hypotheses do not constrain the upper-right block of $P$.
