---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CuspidalCharacterLabelUniqueGLnStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module establishes a uniqueness theorem for cuspidal complex-valued functions on general linear groups over prime fields in the regime $p\ge 5$. If $(P,\chi)$ is a cusp pair for a label datum $L$ (meaning $P$ labels the cuspidal function $\chi$ on $\mathrm{GL}_d(\mathbb F_p)$), then the polynomial label $P$ is unique; and if the Green property is assumed, then the cuspidal function $\chi$ labeled by $P$ is unique. The proof is a direct application of the cusp-pair uniqueness lemma already established in the development.

## Notation and definitions

Fix a prime $p$, put $\mathbb F_p=\mathbb Z/p\mathbb Z$, and write

$$
G_{d,p}=\mathrm{GL}_d(\mathbb F_p).
$$

Let $\overline{\mathbb F}_p$ be the algebraic closure of $\mathbb F_p$, considered with its multiplicative monoid structure. A label datum for $p$ consists of a multiplicative monoid homomorphism

$$
T:\overline{\mathbb F}_p\to\mathbb C
$$

whose restriction to nonzero elements is injective, together with a sequence $u_n\in\overline{\mathbb F}_p$ indexed by natural numbers such that, for every positive integer $n$,

$$
\operatorname{ord}(u_n)=p^n-1,
$$

and, for all positive integers $n,m$,

$$
u_{nm}^{(p^{nm}-1)/(p^n-1)}=u_n.
$$

Given a label datum $L=(T,(u_n)_{n\ge 0})$ for $p$ and $d\ge 0$, define the theta kernel $\Theta_{L,d}:\overline{\mathbb F}_p\times\overline{\mathbb F}_p\to\mathbb C$ by setting $\Theta_{L,d}(x,z)=T(x)^n$ if $z=u_d^n$ for some natural number $n$ (choosing one such $n$), and $\Theta_{L,d}(x,z)=0$ otherwise. A polynomial $P\in\mathbb F_p[X]$ is called prime-labelled in degree $d$ if $P$ is monic, irreducible over $\mathbb F_p$, has nonzero constant term, and has degree $d$. A function $\chi:G_{d,p}\to\mathbb C$ is called cuspidal if $d>0$, $\chi$ is the character of a simple finite-dimensional complex representation of $G_{d,p}$, and for every $0<a<d$ its Harish-Chandra restriction at the identity vanishes:

$$
p^{-a(d-a)}\sum_{x\in U_{a,d-a}}\chi(x)=0,
$$

where $U_{a,d-a}\subseteq G_{d,p}$ is the subgroup of $a$-block upper triangular matrices whose top-left $a\times a$ and bottom-right $(d-a)\times(d-a)$ blocks are identity matrices.

For $P\in\mathbb F_p[X]$ and a function $\chi:G_{d,p}\to\mathbb C$, say that $P$ labels $\chi$ if the following three conditions hold. First, $P$ is prime-labelled in degree $d$. Second, $\chi$ is cuspidal. Third, for every root $x\in\overline{\mathbb F}_p$ of $P$, every $y\in G_{d,p}$ whose characteristic polynomial is irreducible over $\mathbb F_p$, and every root $z\in\overline{\mathbb F}_p$ of the characteristic polynomial of $y$,

$$
\chi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\Theta_{L,d}(x,z^{p^i}).
$$

When these conditions hold, call $(P,\chi)$ a cusp pair for $L$.

The Green property is the following global assertion. For every prime $q$, every label datum $M$ for $q$, and every positive integer $e$, there exists a map $\mathcal T$ assigning to each polynomial $Q\in\mathbb F_q[X]$ a function $\mathcal T(Q):\mathrm{GL}_e(\mathbb F_q)\to\mathbb C$ such that:

1. if $Q$ is prime-labelled in degree $e$, then $(Q,\mathcal T(Q))$ is a cusp pair for $M$, and

$$
\mathcal T(Q)(I)=\prod_{i=1}^{e-1}(q^i-1),
$$

where $I$ is the identity matrix;
2. if $Q,Q'$ are prime-labelled in degree $e$ and $\mathcal T(Q)=\mathcal T(Q')$, then $Q=Q'$;
3. every cuspidal function $\eta:\mathrm{GL}_e(\mathbb F_q)\to\mathbb C$ equals $\mathcal T(Q)$ for some prime-labelled $Q$.

## Theorem

<!-- lean: GlobalTheory.T.cuspidalCharacter_label_unique_GLn -->
Let $p$ be a prime with $p\ge 5$, let $L$ be a label datum for $p$, let $d$ be a natural number, let $P,P'\in\mathbb F_p[X]$, and let $\chi,\chi':G_{d,p}\to\mathbb C$. If $(P,\chi)$ is a cusp pair for $L$, then:

1. if $(P',\chi)$ is also a cusp pair for $L$, then $P=P'$;
2. if the Green property holds and $(P,\chi')$ is a cusp pair for $L$, then $\chi=\chi'$.

Proof. The theorem is the specialization of the cusp-pair uniqueness lemma already established in the development. Applying that lemma to $p$, $L$, $d$, $P$, $P'$, $\chi$, and $\chi'$, the hypothesis $p\ge 5$ supplies exactly the required bound. From the cusp-pair hypothesis for $(P,\chi)$, the first conclusion of the lemma gives $P=P'$ whenever $(P',\chi)$ is also a cusp pair for $L$. Under the Green hypothesis, the second conclusion gives $\chi=\chi'$ whenever $(P,\chi')$ is also a cusp pair for $L$. Thus the theorem records the label uniqueness and, under Green, the cuspidal-character uniqueness for $\mathrm{GL}_d(\mathbb F_p)$.
