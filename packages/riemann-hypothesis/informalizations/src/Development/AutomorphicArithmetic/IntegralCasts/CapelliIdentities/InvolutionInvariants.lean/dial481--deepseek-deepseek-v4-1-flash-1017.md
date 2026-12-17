---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/InvolutionInvariants.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module constructs, for each natural number $n$ and each Boolean sign vector $\varepsilon$, the associated sign matrix $J_\varepsilon$, the corresponding $J$-unitary subgroup $U_\varepsilon$ of $\operatorname{GL}_n(\mathbb C)$, its Borel topological-group structure, and a Haar measure $\mu_{n,\varepsilon}$ on it. It then defines two global statements: right invariance of these Haar measures, called Unimodular, and inversion invariance, called InvInvariant. The main theorem is that Unimodular implies InvInvariant. The central idea is that if a left Haar measure is also right invariant, then its pushforward under inversion is again a left Haar measure; Haar uniqueness makes it a positive scalar multiple of the original measure, and involutivity of inversion together with a positive compact set forces that scalar to be $1$.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.Jm -->
**Definition 1 (Sign matrix).** For a natural number $n$ and a Boolean vector $\varepsilon$ on $\{1,\ldots,n\}$, put $s_i=1$ if $\varepsilon(i)$ is true and $s_i=-1$ if $\varepsilon(i)$ is false. Define the complex $n\times n$ matrix

$$
J_\varepsilon=\operatorname{diag}(s_1,\ldots,s_n).
$$

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.inUJ -->
**Definition 2 ($J$-unitary relation).** For a complex $n\times n$ matrix $A$, let $P_\varepsilon(A)$ denote the condition

$$
A^*J_\varepsilon A=J_\varepsilon,
$$

where $A^*$ is the conjugate transpose of $A$. This condition is defined for arbitrary matrices, not only invertible ones.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.aux3 -->
**Lemma 3 (Multiplicative closure).** If $A$ and $B$ are invertible complex $n\times n$ matrices satisfying $P_\varepsilon$, then $AB$ also satisfies $P_\varepsilon$.

Indeed,

$$
(AB)^*J_\varepsilon(AB)
=B^*A^*J_\varepsilon AB
=B^*J_\varepsilon B
=J_\varepsilon,
$$

using $A^*J_\varepsilon A=J_\varepsilon$ and $B^*J_\varepsilon B=J_\varepsilon$.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.aux4 -->
**Lemma 4 (Identity element).** The identity matrix $I_n$ satisfies $P_\varepsilon$, since

$$
I_n^*J_\varepsilon I_n=J_\varepsilon.
$$

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.aux5 -->
**Lemma 5 (Inverse closure).** If an invertible matrix $A$ satisfies $P_\varepsilon$, then $A^{-1}$ satisfies $P_\varepsilon$.

From $A^*J_\varepsilon A=J_\varepsilon$ and $AA^{-1}=I_n$, one has

$$
(A^{-1})^*J_\varepsilon A^{-1}
=(A^{-1})^*A^*J_\varepsilon AA^{-1}
=(AA^{-1})^*J_\varepsilon(AA^{-1})
=I_n^*J_\varepsilon I_n
=J_\varepsilon.
$$

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.UJ -->
**Definition 6 ($J$-unitary subgroup).** Define

$$
U_\varepsilon=\{A\in\operatorname{GL}_n(\mathbb C):A^*J_\varepsilon A=J_\varepsilon\}.
$$

By Lemmas 3, 4, and 5, $U_\varepsilon$ is a subgroup of $\operatorname{GL}_n(\mathbb C)$.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.instMeasurableSpaceUJ -->
**Definition 7 (Borel measurable structure on $U_\varepsilon$).** The group $U_\varepsilon$ is equipped with the subspace topology inherited from $\operatorname{GL}_n(\mathbb C)$, where $\operatorname{GL}_n(\mathbb C)$ has the usual topology from the finite-dimensional complex vector space of $n\times n$ matrices. Its measurable space is the Borel $\sigma$-algebra of this subspace topology.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.aux8 -->
**Lemma 8 (Topological group).** For every $n$ and $\varepsilon$, the group $U_\varepsilon$ with the subspace topology is a topological group.

The group $\operatorname{GL}_n(\mathbb C)$ is a topological group because matrix multiplication and inversion are continuous. Since $U_\varepsilon$ is a subgroup, the subspace topology makes its multiplication and inversion continuous as well.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.aux9 -->
**Lemma 9 (Borel structure).** The measurable space on $U_\varepsilon$ from Definition 7 is exactly the Borel $\sigma$-algebra of its subspace topology.

This is immediate from the definition of that measurable space as the Borel $\sigma$-algebra.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.laurent_T_neg_one_mul_T_one -->
**Theorem 10 (Local compactness).** For every $n$ and $\varepsilon$, the topological group $U_\varepsilon$ is locally compact.

The space $M_n(\mathbb C)$ is finite-dimensional and hence locally compact. The group $\operatorname{GL}_n(\mathbb C)$ is open in $M_n(\mathbb C)$, because it is the set where the determinant is nonzero, so it is locally compact. The condition $A^*J_\varepsilon A=J_\varepsilon$ defines a closed subset of $\operatorname{GL}_n(\mathbb C)$, since the map $A\mapsto A^*J_\varepsilon A$ is continuous. Thus $U_\varepsilon$ is closed in $\operatorname{GL}_n(\mathbb C)$. A closed subset of a locally compact space is locally compact, so $U_\varepsilon$ is locally compact.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.muG -->
**Definition 11 (Haar measure).** For every $n$ and $\varepsilon$, let $\mu_{n,\varepsilon}$ be the chosen left Haar measure on the locally compact topological group $U_\varepsilon$. Its existence uses Lemma 8, Lemma 9, and Theorem 10. It is a regular Borel measure, positive on nonempty open sets, and finite on compact sets.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.Unimodular -->
**Definition 12 (Unimodularity statement).** The statement Unimodular asserts that for every $n$, every $\varepsilon$, and every $u\in U_\varepsilon$, the pushforward of $\mu_{n,\varepsilon}$ under the right translation $x\mapsto xu$ is again $\mu_{n,\varepsilon}$:

$$
(x\mapsto xu)_*\mu_{n,\varepsilon}=\mu_{n,\varepsilon}.
$$

Since $\mu_{n,\varepsilon}$ is a left Haar measure, this says that it is also right invariant.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.InvInvariant -->
**Definition 13 (Inversion invariance statement).** The statement InvInvariant asserts that for every $n$ and every $\varepsilon$, the pushforward of $\mu_{n,\varepsilon}$ under inversion $x\mapsto x^{-1}$ is again $\mu_{n,\varepsilon}$:

$$
(x\mapsto x^{-1})_*\mu_{n,\varepsilon}=\mu_{n,\varepsilon}.
$$

We use the following general fact. Let $H$ be a locally compact topological group and let $m$ be a regular left Haar measure on $H$. If every right translation preserves $m$, then inversion preserves $m$.

Indeed, let $\iota(x)=x^{-1}$ and put $m^\vee=\iota_*m$. For $h\in H$, left translation $L_h(x)=hx$ satisfies $L_h\circ\iota=\iota\circ R_{h^{-1}}$, where $R_{h^{-1}}(x)=xh^{-1}$. Hence

$$
(L_h)_*m^\vee
=\iota_*(R_{h^{-1}})_*m
=\iota_*m
=m^\vee,
$$

so $m^\vee$ is left invariant. It is regular and positive on nonempty open sets because inversion is a homeomorphism. By uniqueness of regular left Haar measure, there is a positive scalar $c$ such that $m^\vee=cm$. Applying inversion again gives

$$
\iota_*m^\vee=c\,\iota_*m=c^2m,
$$

while $\iota_*m^\vee=(\iota\circ\iota)_*m=m$. Thus $c^2m=m$. Choose a compact set $K$ with nonempty interior; Haar measure gives $0<m(K)<\infty$. Evaluating $c^2m=m$ on $K$ yields $c^2=1$, and since $c>0$, we get $c=1$. Therefore $m^\vee=m$, as required.

<!-- lean: UpperTheory.Reformulated.B.InvolutionInvariants.invInvariant_of -->
**Theorem 14 (Unimodular implies inversion invariant).** If Unimodular holds, then InvInvariant holds.

Assume Unimodular. Fix $n$ and $\varepsilon$, and set $H=U_\varepsilon$ and $m=\mu_{n,\varepsilon}$. By Lemma 8, $H$ is a topological group; by Lemma 9, its measurable structure is Borel; and by Theorem 10, $H$ is locally compact. The hypothesis of the general fact above is exactly Unimodular specialized to this $n$ and $\varepsilon$: every right translation preserves $m$. Therefore inversion preserves $m$. Since $n$ and $\varepsilon$ were arbitrary, InvInvariant holds.
