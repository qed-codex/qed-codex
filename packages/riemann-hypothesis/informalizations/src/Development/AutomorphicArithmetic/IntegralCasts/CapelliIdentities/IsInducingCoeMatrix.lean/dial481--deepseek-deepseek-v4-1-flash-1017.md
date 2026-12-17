---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/IsInducingCoeMatrix.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $n$ be a natural number and let $\Omega$ be an $n$-element index set. For a Boolean sign function $\varepsilon:\Omega\to\{\text{true},\text{false}\}$, the central object is the diagonal sign matrix $J_\varepsilon$, whose diagonal entries are $1$ where $\varepsilon$ is true and $-1$ where $\varepsilon$ is false. Its diagonal entries are $\pm1$, so $J_\varepsilon^\dagger=J_\varepsilon$ and $J_\varepsilon^2=I_n$. For a complex $n\times n$ matrix $A$, define the preservation property

$$
P_\varepsilon(A):\quad A^\dagger J_\varepsilon A=J_\varepsilon ,
$$

where $A^\dagger$ is the conjugate transpose. The main theorem states that the subgroup $\Gamma_\varepsilon$ of invertible matrices satisfying $P_\varepsilon$ embeds topologically into the full matrix algebra: the inclusion $\iota_\varepsilon:\Gamma_\varepsilon\to M_n(\mathbb C)$ is inducing, equivalently it gives the subspace topology from $M_n(\mathbb C)$. The key idea is that the defining relation allows the inverse of $U\in\Gamma_\varepsilon$ to be written as $U^{-1}=J_\varepsilon U^\dagger J_\varepsilon$, so the inclusion into matrices is controlled by the standard unit-group embedding $v\mapsto(V,V^{-1})$.

<!-- lean: UpperTheory.Reformulated.B.Qk27.Jm -->
**Definition 1 (Sign matrix).** For each sign function $\varepsilon$, let $J_\varepsilon$ be the $n\times n$ diagonal matrix with diagonal entry $1$ at $a$ if $\varepsilon(a)$ is true, and $-1$ if $\varepsilon(a)$ is false.

<!-- lean: UpperTheory.Reformulated.B.Qk27.inUJ -->
**Definition 2 (Preservation relation).** A complex $n\times n$ matrix $A$ satisfies $P_\varepsilon(A)$ if

$$
A^\dagger J_\varepsilon A=J_\varepsilon .
$$

This property is defined for all matrices, not only invertible ones.

<!-- lean: UpperTheory.Reformulated.B.Qk27.aux3 -->
**Lemma 3 (Multiplication closure).** Let $u,v\in\mathrm{GL}_n(\mathbb C)$, with underlying matrices $U,V$. If $P_\varepsilon(U)$ and $P_\varepsilon(V)$, then $P_\varepsilon(UV)$.

*Proof.* Using the conjugate transpose of a product and associativity,

$$
(UV)^\dagger J_\varepsilon (UV)
= V^\dagger U^\dagger J_\varepsilon U V
= V^\dagger J_\varepsilon V
= J_\varepsilon .
$$

The second equality uses $P_\varepsilon(U)$, and the third uses $P_\varepsilon(V)$. $\square$

<!-- lean: UpperTheory.Reformulated.B.Qk27.aux4 -->
**Lemma 4 (Identity).** The identity matrix $I_n$ satisfies $P_\varepsilon(I_n)$.

*Proof.* Since $I_n^\dagger=I_n$ and multiplication by $I_n$ is trivial,

$$
I_n^\dagger J_\varepsilon I_n=J_\varepsilon .
$$

$\square$

<!-- lean: UpperTheory.Reformulated.B.Qk27.aux5 -->
**Lemma 5 (Inverse closure).** If $u\in\mathrm{GL}_n(\mathbb C)$ has underlying matrix $U$ satisfying $P_\varepsilon(U)$, then the inverse unit $u^{-1}$, with underlying matrix $B=U^{-1}$, satisfies $P_\varepsilon(B)$.

*Proof.* From $U^\dagger J_\varepsilon U=J_\varepsilon$,

$$
B^\dagger J_\varepsilon B
= B^\dagger (U^\dagger J_\varepsilon U)B
= (UB)^\dagger J_\varepsilon (UB).
$$

Since $UB=I_n$, this becomes

$$
I_n^\dagger J_\varepsilon I_n=J_\varepsilon .
$$

Thus $P_\varepsilon(B)$ holds. $\square$

<!-- lean: UpperTheory.Reformulated.B.Qk27.UJ -->
**Definition 6 (Preserver subgroup).** Let

$$
\Gamma_\varepsilon
=
\{u\in\mathrm{GL}_n(\mathbb C): P_\varepsilon(U)\},
$$

where $U$ is the underlying matrix of $u$. By Lemmas 3, 4, and 5, $\Gamma_\varepsilon$ is a subgroup of $\mathrm{GL}_n(\mathbb C)$.

<!-- lean: UpperTheory.Reformulated.B.Qk27.coeMatrixAlt -->
**Definition 7 (Inclusion into matrices).** Define $\iota_\varepsilon:\Gamma_\varepsilon\to M_n(\mathbb C)$ by $\iota_\varepsilon(u)=U$, where $U$ is the underlying matrix of the unit $u$. This is the inclusion of $\Gamma_\varepsilon$ into the full matrix algebra.

<!-- lean: UpperTheory.Reformulated.B.Qk27.isInducing_coeMatrix -->
**Theorem 8 (The inclusion is inducing).** For every $n$ and every sign function $\varepsilon$, equip $M_n(\mathbb C)$ with its usual finite-dimensional complex topology and $\mathrm{GL}_n(\mathbb C)$ with the standard unit-group topology, induced by the embedding $E(v)=(V,V^{-1})$ into two copies of the matrix space. Then $\iota_\varepsilon:\Gamma_\varepsilon\to M_n(\mathbb C)$ is inducing; equivalently, the topology on $\Gamma_\varepsilon$ is the subspace topology from $M_n(\mathbb C)$.

*Proof.* Define a continuous map

$$
k:M_n(\mathbb C)\to M_n(\mathbb C)\times M_n(\mathbb C),
\qquad
k(A)=(A,J_\varepsilon A^\dagger J_\varepsilon).
$$

It is continuous because conjugate transpose is continuous and multiplication by the fixed matrix $J_\varepsilon$ is continuous.

Let $s:\Gamma_\varepsilon\to\mathrm{GL}_n(\mathbb C)$ be the subgroup inclusion. The inclusion $s$ is inducing by the definition of the subspace topology on a subgroup, and the unit-group embedding $E$ is inducing by the definition of the unit-group topology. Hence the composite $E\circ s$ is inducing.

For $u\in\Gamma_\varepsilon$, write $U=\iota_\varepsilon(u)$. The relation $U^\dagger J_\varepsilon U=J_\varepsilon$ and $J_\varepsilon^2=I_n$ give

$$
J_\varepsilon U^\dagger J_\varepsilon=U^{-1}.
$$

Indeed, multiplying $U^\dagger J_\varepsilon U=J_\varepsilon$ on the left by $J_\varepsilon$ yields $J_\varepsilon U^\dagger J_\varepsilon U=I_n$, and multiplying on the right by $U^{-1}$ yields the displayed identity. Therefore

$$
k(U)=(U,U^{-1})=E(s(u)).
$$

Thus $k\circ\iota_\varepsilon=E\circ s$, where composition is read from right to left: first include $\Gamma_\varepsilon$ into the unit group, then apply $E$; equivalently, first apply $\iota_\varepsilon$, then $k$. Consequently $k\circ\iota_\varepsilon$ is inducing.

The map $\iota_\varepsilon$ is continuous, being the composite of the subgroup inclusion $s$ with the continuous underlying-unit map $\mathrm{GL}_n(\mathbb C)\to M_n(\mathbb C)$. Since $k$ is continuous and $k\circ\iota_\varepsilon$ is inducing, the standard criterion for inducing maps implies that $\iota_\varepsilon$ itself is inducing: continuity of $k$ makes the topology induced by $k\circ\iota_\varepsilon$ no finer than that induced by $\iota_\varepsilon$, continuity of $\iota_\varepsilon$ makes the latter no finer than the ambient topology, and the inducing property forces equality. $\square$
