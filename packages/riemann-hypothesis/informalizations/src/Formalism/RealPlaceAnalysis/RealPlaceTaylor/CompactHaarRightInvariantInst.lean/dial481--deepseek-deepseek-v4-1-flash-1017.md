---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CompactHaarRightInvariantInst.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The central object is the compact subgroup \(K_\varepsilon\) of the indefinite unitary group determined by a diagonal sign matrix \(J_\varepsilon\). The main results show that the normalized Haar measure \(\mu_\varepsilon\) on \(K_\varepsilon\) is a probability measure, is the unique left-invariant probability measure, is both left- and right-invariant, and is invariant under inversion. The module also proves the one-parameter-group properties of the matrix exponential on the associated Lie-algebra conditions and an integration-by-parts identity for continuous vector-valued functions on \(K_\varepsilon\). The key ideas are continuity of the real-parameter matrix exponential, uniqueness of Haar measure on compact second-countable groups, and differentiation under the integral sign combined with right invariance.

**Preliminaries and notation.** Fix a natural number \(n\) and a function \(\varepsilon:\{1,\dots,n\}\to\{\text{true},\text{false}\}\). Let \(J_\varepsilon\in M_n(\mathbb C)\) be the diagonal matrix whose \(a\)-th diagonal entry is \(1\) when \(\varepsilon(a)\) is true and \(-1\) when \(\varepsilon(a)\) is false. Thus \(J_\varepsilon^*=J_\varepsilon\) and \(J_\varepsilon^2=I\). For a complex matrix \(g\), write \(g^*\) for its conjugate transpose. Define
\[
\mathcal U_\varepsilon=\{g\in \mathrm{GL}_n(\mathbb C): g^*J_\varepsilon g=J_\varepsilon\}.
\]
This is the indefinite unitary group associated with \(J_\varepsilon\). Define \(K_\varepsilon\) to be the subgroup of \(\mathcal U_\varepsilon\) consisting of those elements whose underlying matrix is unitary and commutes with \(J_\varepsilon\):
\[
K_\varepsilon=\{g\in\mathcal U_\varepsilon: m_\varepsilon(g)^*m_\varepsilon(g)=I,\quad m_\varepsilon(g)J_\varepsilon=J_\varepsilon m_\varepsilon(g)\},
\]
where \(m_\varepsilon:\mathcal U_\varepsilon\to M_n(\mathbb C)\) is the map sending a group element to its underlying matrix. The group \(K_\varepsilon\) is compact and second-countable, and it contains the identity. Let \(\mu_\varepsilon\) be the normalized Haar measure on \(K_\varepsilon\).

For a matrix \(X\in M_n(\mathbb C)\) satisfying
\[
X^*J_\varepsilon+J_\varepsilon X=0,
\]
let \(E_X(t)\) denote the element of \(\mathcal U_\varepsilon\) whose underlying matrix is \(\exp(tX)\). If in addition \(XJ_\varepsilon=J_\varepsilon X\), then \(\exp(tX)\) lies in \(K_\varepsilon\); in that case write \(F_X(t)\) for the corresponding element of \(K_\varepsilon\).

<!-- lean: Formalism.REAL.continuous_exp_real_smul -->
**Lemma (Continuity of real-parameter matrix exponentials).** For every \(n\) and every \(A\in M_n(\mathbb C)\), the map
\[
t\in\mathbb R\longmapsto \exp(tA)\in M_n(\mathbb C)
\]
is continuous.

*Proof.* The exponential map on the finite-dimensional complex matrix algebra is continuous. The map \(t\mapsto tA\) is continuous, so the composition \(t\mapsto \exp(tA)\) is continuous. \(\square\)

<!-- lean: Formalism.REAL.toM_injective' -->
**Lemma (The underlying-matrix map on the indefinite unitary group is injective).** For fixed \(n\) and \(\varepsilon\), if \(g,h\in\mathcal U_\varepsilon\) and \(m_\varepsilon(g)=m_\varepsilon(h)\), then \(g=h\).

*Proof.* An element of \(\mathcal U_\varepsilon\) is uniquely determined by its underlying matrix in \(M_n(\mathbb C)\), since the inverse of an invertible matrix is unique and \(\mathcal U_\varepsilon\) is a subgroup of \(\mathrm{GL}_n(\mathbb C)\). Hence \(m_\varepsilon(g)=m_\varepsilon(h)\) implies \(g=h\). \(\square\)

<!-- lean: Formalism.REAL.group_exponential_facts -->
**Theorem (One-parameter groups in the indefinite unitary and compact subgroups).** Let \(X\in M_n(\mathbb C)\) satisfy \(X^*J_\varepsilon+J_\varepsilon X=0\). Then
\[
E_X(0)=1,\qquad E_X(s+t)=E_X(s)E_X(t)\quad(s,t\in\mathbb R),
\]
and \(E_X:\mathbb R\to\mathcal U_\varepsilon\) is continuous. If moreover \(XJ_\varepsilon=J_\varepsilon X\), then for every \(t\in\mathbb R\) the element \(F_X(t)\in K_\varepsilon\) is the element corresponding to \(E_X(t)\in\mathcal U_\varepsilon\), and \(F_X:\mathbb R\to K_\varepsilon\) is continuous.

*Proof.* By definition of \(E_X\), its underlying matrix is \(\exp(tX)\). At \(t=0\) this is the identity matrix, so \(E_X(0)=1\). For real \(s,t\), the matrices \(sX\) and \(tX\) commute, so the matrix exponential addition formula gives
\[
\exp((s+t)X)=\exp(sX)\exp(tX).
\]
Since the underlying-matrix map is injective, this yields \(E_X(s+t)=E_X(s)E_X(t)\).

For continuity, the unit group of \(M_n(\mathbb C)\) has the topology inherited from the matrix entries and the inverse entries. The underlying matrix of \(E_X(t)\) is \(\exp(tX)\), which is continuous by the preceding lemma. Its inverse has underlying matrix \(\exp(-tX)\), which is also continuous by the preceding lemma composed with \(t\mapsto -t\). Hence \(t\mapsto E_X(t)\) is continuous.

If \(X\) also commutes with \(J_\varepsilon\), the construction of \(F_X\) gives that \(F_X(t)\) maps to \(E_X(t)\) under the inclusion \(K_\varepsilon\subseteq\mathcal U_\varepsilon\). Since \(K_\varepsilon\) carries the subspace topology, continuity of \(E_X\) implies continuity of \(F_X\). \(\square\)

<!-- lean: Formalism.REAL.compact_haar_probability -->
**Lemma (Normalization of the Haar measure).** For every \(n\) and \(\varepsilon\), the measure \(\mu_\varepsilon\) is a probability measure on \(K_\varepsilon\).

*Proof.* By definition, \(\mu_\varepsilon\) is the Haar measure on the compact group \(K_\varepsilon\) normalized by assigning total mass \(1\) to \(K_\varepsilon\) itself. Thus \(\mu_\varepsilon(K_\varepsilon)=1\), so \(\mu_\varepsilon\) is a probability measure. \(\square\)

<!-- lean: Formalism.REAL.compact_haar_probability_inst -->
**Proposition (Probability-measure property of the Haar measure).** For every \(n\) and \(\varepsilon\), the measure \(\mu_\varepsilon\) is a probability measure on \(K_\varepsilon\).

*Proof.* This is the preceding lemma. \(\square\)

<!-- lean: Formalism.REAL.compact_haar_unique_left -->
**Lemma (Uniqueness of the left-invariant probability measure).** Let \(\nu\) be a left-invariant probability measure on \(K_\varepsilon\). Then \(\nu=\mu_\varepsilon\).

*Proof.* The group \(K_\varepsilon\) is compact and second-countable: second-countability follows from that of \(M_n(\mathbb C)\), the unit group, and the subspaces \(\mathcal U_\varepsilon\) and \(K_\varepsilon\). By Haar’s uniqueness theorem for compact second-countable groups, any left-invariant probability measure on such a group equals the normalized Haar measure. Hence \(\nu=\mu_\varepsilon\). \(\square\)

<!-- lean: Formalism.REAL.compact_haar_right_invariant -->
**Lemma (Right invariance of the Haar measure).** For every \(k\in K_\varepsilon\), the pushforward of \(\mu_\varepsilon\) under the right translation \(x\mapsto xk\) is again \(\mu_\varepsilon\).

*Proof.* Let \(\nu_k=(x\mapsto xk)_*\mu_\varepsilon\). This is a probability measure because \(\mu_\varepsilon\) is a probability measure and right translation is measurable. It is left-invariant: for \(a\in K_\varepsilon\) and a measurable set \(A\),
\[
\nu_k(a^{-1}A)
=\mu_\varepsilon(\{x:(ax)k\in A\})
=\mu_\varepsilon(\{x:xk\in A\})
=\nu_k(A),
\]
where the middle equality uses left invariance of \(\mu_\varepsilon\). By uniqueness of the left-invariant probability measure, \(\nu_k=\mu_\varepsilon\). \(\square\)

<!-- lean: Formalism.REAL.compact_haar_right_invariant_inst -->
**Proposition (The Haar measure is right invariant).** For every \(n\) and \(\varepsilon\), the measure \(\mu_\varepsilon\) is right-invariant: for every \(k\in K_\varepsilon\), the map \(x\mapsto xk\) preserves \(\mu_\varepsilon\).

*Proof.* This is the preceding lemma. \(\square\)

<!-- lean: Formalism.REAL.compact_haar_holds -->
**Theorem (Haar measure properties).** For every \(n\) and \(\varepsilon\), the measure \(\mu_\varepsilon\) is a probability measure, is left-invariant, is right-invariant, and is invariant under inversion.

*Proof.* Probability is the normalization lemma above. Left invariance holds because \(\mu_\varepsilon\) is Haar measure on the compact group \(K_\varepsilon\). Right invariance is the preceding proposition.

For inversion invariance, let \(\rho\) be the pushforward of \(\mu_\varepsilon\) under \(x\mapsto x^{-1}\). This is a probability measure. It is left-invariant: for \(a\in K_\varepsilon\) and a measurable set \(A\),
\[
\rho(a^{-1}A)
=\mu_\varepsilon(\{x:(xa^{-1})^{-1}\in A\})
=\mu_\varepsilon(\{x:x^{-1}\in A\})
=\rho(A),
\]
where the middle equality uses right invariance of \(\mu_\varepsilon\) by \(a^{-1}\). By uniqueness of the left-invariant probability measure, \(\rho=\mu_\varepsilon\). Thus \(\mu_\varepsilon\) is inversion-invariant. \(\square\)

<!-- lean: Formalism.REAL.compact_integration_by_parts -->
**Theorem (Integration by parts on the compact subgroup).** Let \(V\) be a complete normed real vector space. Let \(f,d:K_\varepsilon\to V\) be continuous functions. Let \(Z\in M_n(\mathbb C)\) satisfy
\[
Z^*J_\varepsilon+J_\varepsilon Z=0,\qquad ZJ_\varepsilon=J_\varepsilon Z.
\]
Assume that for every \(u\in K_\varepsilon\), the map \(s\mapsto f(uF_Z(s))\) has derivative \(d(u)\) at \(s=0\). Then
\[
\int_{K_\varepsilon} d(u)\,d\mu_\varepsilon(u)=0.
\]

*Proof.* By the one-parameter-group theorem applied to \(Z\), the map \(F_Z\) is a continuous one-parameter subgroup of \(K_\varepsilon\) with \(F_Z(0)=1\) and \(F_Z(s+t)=F_Z(s)F_Z(t)\).

For fixed \(u\in K_\varepsilon\) and \(t\in\mathbb R\), the derivative at \(s=t\) of \(s\mapsto f(uF_Z(s))\) is \(d(uF_Z(t))\). Indeed, using the group law,
\[
uF_Z(s)=uF_Z(t)F_Z(s-t),
\]
so after translating the parameter by \(t\), the assumed derivative at \(0\) for the element \(uF_Z(t)\) gives the derivative \(d(uF_Z(t))\).

Since \(K_\varepsilon\) is compact and \(f,d\) are continuous, their norms are bounded; choose constants \(C_f\) and \(C_d\) with
\[
\lVert f(u)\rVert\le C_f,\qquad \lVert d(u)\rVert\le C_d
\]
for all \(u\in K_\varepsilon\). Define
\[
H(t)=\int_{K_\varepsilon} f(uF_Z(t))\,d\mu_\varepsilon(u).
\]
By right invariance of \(\mu_\varepsilon\), for each fixed \(t\) the map \(u\mapsto uF_Z(t)\) preserves \(\mu_\varepsilon\), so
\[
H(t)=\int_{K_\varepsilon} f(u)\,d\mu_\varepsilon(u)=H(0).
\]
Thus \(H\) is constant.

The derivative in \(t\) of the integrand is \(d(uF_Z(t))\), and this derivative is uniformly bounded by \(C_d\), which is integrable because \(\mu_\varepsilon\) is a probability measure. The function \(f\) is bounded by \(C_f\), so the parameter integrals are finite. By differentiation under the integral sign, using completeness of \(V\), \(H\) is differentiable at \(0\) and
\[
H'(0)=\int_{K_\varepsilon} d(uF_Z(0))\,d\mu_\varepsilon(u)
=\int_{K_\varepsilon} d(u)\,d\mu_\varepsilon(u).
\]
Since \(H\) is constant, \(H'(0)=0\). Therefore \(\int_{K_\varepsilon} d(u)\,d\mu_\varepsilon(u)=0\). \(\square\)
