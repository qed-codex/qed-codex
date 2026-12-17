---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionTwoBlockCuspidalEqZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a vanishing theorem for two-block restrictions of cuspidal functions on general linear groups over a finite prime field. Its central idea is to apply the Harish-Chandra induction character restriction decomposition, write the restricted function as a finite sum of products of irreducible character components, and use the cusp condition at the identity together with positivity of character degrees to force the decomposition list to be empty. A small auxiliary lemma about sums of positive natural-valued complex numbers supplies the positivity step.

<!-- lean: GlobalTheory.GLq.list_sum_posNat -->
**Lemma 1 (Positive integrality of a sum of positive natural-valued complex numbers).** Let $I$ be an index set, let $\Lambda$ be a finite list of elements of $I$, and let $F:I\to\mathbb C$. Suppose that for every $p$ occurring in $\Lambda$ there is a positive integer $N_p$ such that $F(p)=N_p$ as a complex number. Then there is a natural number $m_0$ such that the sum of $F(p)$ over the entries of $\Lambda$ is $m_0$ as a complex number. Moreover, if $\Lambda$ is nonempty, then $m_0>0$.

**Proof.** Proceed by induction on the finite list $\Lambda$. If $\Lambda$ is empty, take $m_0=0$; the positivity clause is vacuous. If $\Lambda$ is obtained by adjoining a head element $p$ to a tail $\Lambda'$, choose a positive integer $N$ with $F(p)=N$. The hypothesis restricts to the elements of $\Lambda'$, so by induction there is a natural number $m'$ with the sum over $\Lambda'$ equal to $m'$. Then the sum over $p::\Lambda'$ equals $N+m'$, so we may take $m_0=N+m'$. If the list is nonempty, the head contributes $N>0$, hence $N+m'>0$. This proves the lemma. $\square$

Fix a prime $g$. For each $n\ge 0$, write

$$
G_n=\operatorname{GL}_n(\mathbb F_g).
$$

For natural numbers $a,b,n$ and a complex-valued function $\chi$ on $G_n$, the two-block restriction $\operatorname{res}_{a,b}\chi$ is the function on $G_a\times G_b$ defined by

$$
\operatorname{res}_{a,b}\chi(u,v)
=
g^{-ab}\sum_{w\in G_n}\chi(w),
$$

where the sum is over those $w$ lying in the standard block upper-triangular parabolic subgroup of type $(a,b)$, with top-left $a\times a$ block $u$ and bottom-right $b\times b$ block $v$; the summand is taken to be $0$ for all other $w$.

A complex-valued function $\chi$ on $G_d$ is called a cusp form (or cuspidal) if $d>0$, $\chi$ is an irreducible character of $G_d$ (the trace of a finite-dimensional irreducible complex representation), and for every natural number $a$ with $0<a<d$ one has

$$
\operatorname{res}_{a,d-a}\chi(1,1)=0,
$$

where $1$ denotes the identity matrices in the two factors.

<!-- lean: GlobalTheory.GLq.res_cusp_eq_zero -->
**Theorem 1 (Two-block restriction of a cuspidal function vanishes).** Let $g$ be a prime, let $d$ and $a$ be natural numbers, and let $\chi$ be a complex-valued function on $G_d$. If $\chi$ is a cusp form and $0<a<d$, then for every $x\in G_a$ and every $y\in G_{d-a}$,

$$
\operatorname{res}_{a,d-a}\chi(x,y)=0.
$$

**Proof.** The cusp hypothesis gives in particular that $\chi$ is irreducible and that

$$
\operatorname{res}_{a,d-a}\chi(1,1)=0,
$$

because $0<a<d$. The irreducibility part supplies the character hypothesis needed for the Harish-Chandra decomposition. The prime hypothesis makes $G_n=\operatorname{GL}_n(\mathbb F_g)$ a finite group over the field $\mathbb F_g$, so the Harish-Chandra induction character restriction decomposition applies.

The Harish-Chandra induction character restriction decomposition states that for a character $\chi$ on $G_d$, and natural numbers $a,b$ with $a+b=d$, the two-block restriction $\operatorname{res}_{a,b}\chi$ is a finite sum of products of irreducible characters on $G_a$ and $G_b$. Applying it with $b=d-a$, we obtain a finite list $\mathcal L$ of pairs $(\phi_P,\psi_P)$, where $\phi_P$ is an irreducible character of $G_a$ and $\psi_P$ is an irreducible character of $G_{d-a}$, such that for all $u\in G_a$ and $v\in G_{d-a}$,

$$
\operatorname{res}_{a,d-a}\chi(u,v)
=
\sum_{P\in\mathcal L}\phi_P(u)\psi_P(v).
\tag{1}
$$

For each irreducible character, its value at the identity element is the positive integer dimension (degree) of the underlying irreducible representation. Applying this to each component gives positive integers $r_P$ and $s_P$ with

$$
\phi_P(1)=r_P,\qquad \psi_P(1)=s_P.
$$

Set $c_P=\phi_P(1)\psi_P(1)=r_Ps_P$. Then each $c_P$ is a positive integer. By Lemma 1 applied to the finite list of complex numbers $c_P$, there is a natural number $M$ such that

$$
\sum_{P\in\mathcal L}c_P=M,
$$

and if $\mathcal L$ is nonempty, then $M>0$.

Evaluating (1) at $u=1$ and $v=1$, and using the cusp vanishing at the identity, gives

$$
0=\operatorname{res}_{a,d-a}\chi(1,1)=\sum_{P\in\mathcal L}c_P=M.
$$

Thus $M=0$. If $\mathcal L$ were nonempty, Lemma 1 would give $M>0$, a contradiction. Hence $\mathcal L$ is empty. Substituting the empty list into (1) shows that

$$
\operatorname{res}_{a,d-a}\chi(u,v)=0
$$

for all $u\in G_a$ and $v\in G_{d-a}$. In particular, for the given $x\in G_a$ and $y\in G_{d-a}$, we have $\operatorname{res}_{a,d-a}\chi(x,y)=0$. This proves the theorem. $\square$
