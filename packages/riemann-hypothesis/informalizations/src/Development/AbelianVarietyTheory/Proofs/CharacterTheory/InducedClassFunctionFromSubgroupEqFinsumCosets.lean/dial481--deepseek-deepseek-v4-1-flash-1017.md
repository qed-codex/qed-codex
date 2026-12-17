---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/InducedClassFunctionFromSubgroupEqFinsumCosets.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module establishes the coset formula for the induced function attached to a class function on a subgroup. The central idea is to decompose a finite group into left cosets of the subgroup and use conjugation invariance to collapse the inner sum over the subgroup. Two supporting results are also proved: an invariance property of extension by zero under conjugation by subgroup elements, and a bijection between left cosets times the subgroup and the ambient group.

Throughout, let $G$ be a group, let $H\le G$ be a subgroup, and let $L$ be a field. For a function $\psi:H\to L$, define its extension by zero $\widetilde{\psi}:G\to L$ by

$$
\widetilde{\psi}(s)=
\begin{cases}
\psi(s), & s\in H,\\
0, & s\notin H,
\end{cases}
$$

where in the first case $s$ is regarded as an element of $H$.

When $G$ is finite, let $\kappa_H\in L$ be the image of the cardinality $|H|$ under the natural map from the integers to $L$. Define the induced function $\mathcal{I}_H^G(\psi):G\to L$ by

$$
\mathcal{I}_H^G(\psi)(g)
=
\kappa_H^{-1}\sum_{x\in G}\widetilde{\psi}(x^{-1}g x).
$$

Here $G/H$ denotes the set of left cosets of $H$; no normality of $H$ is assumed. For each left coset $C\in G/H$, choose a representative $r(C)\in C$.

<!-- lean: GlobalTheory.BI.subgroupFunctionExtendByZero_conj_of_mem -->
## Lemma 1: Invariance of extension by zero under subgroup conjugation

Let $\psi:H\to L$ satisfy

$$
\psi(z^{-1}k z)=\psi(k)
\qquad\text{for all }k,z\in H.
$$

Then for every $a\in G$ and every $y\in H$,

$$
\widetilde{\psi}(y^{-1}a y)=\widetilde{\psi}(a).
$$

Proof. We split according to whether $a$ lies in $H$.

If $a\in H$, then $y^{-1}ay\in H$ because $H$ is closed under multiplication and inverses. Thus both sides are given by $\psi$, and the invariance hypothesis with $k=a$ and $z=y$ gives

$$
\widetilde{\psi}(y^{-1}ay)
=
\psi(y^{-1}ay)
=
\psi(a)
=
\widetilde{\psi}(a).
$$

If $a\notin H$, then $y^{-1}ay\notin H$. Indeed, if $y^{-1}ay\in H$, then

$$
a=y(y^{-1}ay)y^{-1}\in H
$$

by closure of $H$ under multiplication and inverses, a contradiction. Hence both $a$ and $y^{-1}ay$ lie outside $H$, so both extension values are zero. Therefore $\widetilde{\psi}(y^{-1}ay)=\widetilde{\psi}(a)$.

<!-- lean: GlobalTheory.BI.out_mul_bijective -->
## Lemma 2: Coset decomposition bijection

For any group $G$ and subgroup $H\le G$, with a chosen representative $r(C)$ for each left coset $C\in G/H$, the map

$$
(C,u)\longmapsto r(C)u
$$

from $(G/H)\times H$ to $G$ is bijective.

Proof. For injectivity, suppose $r(C)u=r(C')u'$ with $u,u'\in H$. Since $u,u'\in H$, right multiplication by $u$ or $u'$ does not change the left coset. Thus $r(C)u$ lies in the left coset $C$, and $r(C')u'$ lies in $C'$. Equality of these elements therefore gives $C=C'$. Then $r(C)=r(C')$, so left cancellation in $G$ gives $u=u'$.

For surjectivity, let $s\in G$, and let $C=sH$ be its left coset. Since $r(C)\in C=sH$, there exists $u\in H$ with $r(C)=su$. Then the pair $(C,u^{-1})$ maps to

$$
r(C)u^{-1}=suu^{-1}=s.
$$

Hence the map is bijective.

<!-- lean: GlobalTheory.BI.ind_eq_finsum_cosets -->
## Theorem: Coset formula for the induced function

Let $G$ be a finite group, let $L$ be a field of characteristic zero, let $H\le G$, and let $\psi:H\to L$ satisfy

$$
\psi(z^{-1}k z)=\psi(k)
\qquad\text{for all }k,z\in H.
$$

Then for every $g\in G$,

$$
\mathcal{I}_H^G(\psi)(g)
=
\sum_{C\in G/H}
\widetilde{\psi}\bigl(r(C)^{-1}g\,r(C)\bigr).
$$

Proof. Since $G$ is finite, $H$ and the set $G/H$ of left cosets are finite, and all sums below are finite sums. Because $L$ has characteristic zero and $H$ is finite and nonempty, the scalar $\kappa_H$ is nonzero, hence invertible.

By Lemma 2, as $(C,t)$ runs over $(G/H)\times H$, the element $x=r(C)t$ runs over $G$ exactly once. Therefore

$$
\sum_{x\in G}\widetilde{\psi}(x^{-1}g x)
=
\sum_{C\in G/H}\sum_{t\in H}
\widetilde{\psi}\bigl((r(C)t)^{-1}g\,r(C)t\bigr).
$$

For fixed $C$ and $t$, put $w_C=r(C)^{-1}g\,r(C)$. Then

$$
(r(C)t)^{-1}g\,r(C)t
=
t^{-1}w_C t.
$$

By Lemma 1, applied with $a=w_C$ and $y=t$, we have

$$
\widetilde{\psi}(t^{-1}w_C t)
=
\widetilde{\psi}(w_C).
$$

Thus the inner sum over $t\in H$ is the constant value $\widetilde{\psi}(w_C)$ repeated $|H|$ times, so it equals

$$
\kappa_H\,\widetilde{\psi}\bigl(r(C)^{-1}g\,r(C)\bigr).
$$

Hence

$$
\sum_{x\in G}\widetilde{\psi}(x^{-1}g x)
=
\kappa_H
\sum_{C\in G/H}
\widetilde{\psi}\bigl(r(C)^{-1}g\,r(C)\bigr).
$$

Multiplying by $\kappa_H^{-1}$ gives the claimed formula.
