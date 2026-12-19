---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/FrameTransport.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up gauge families of measures on adelic unitary groups attached to a fixed number field and a fixed algebra endomorphism, together with three compatibility conditions: a Haar condition, a change-of-basis condition, and a step-compatibility condition. Their conjunction is called a gauge condition. The module also defines a frame-transport principle and the associated extended and real covolumes. The only two theorem statements are the elementary characterizations of the extended covolume: if a fundamental domain exists, the covolume is the measure of a fundamental domain; and if all fundamental domains have the same measure, then that common measure is the covolume.

Throughout, \(F\) is a number field, \(E\) is a field with an \(F\)-algebra structure, and \(\sigma:E\to E\) is an \(F\)-algebra endomorphism. Write \(A_F\) for the adele ring of \(F\), \(A_{F,\infty}\) for its infinite adele ring, and \(A_{F,\mathrm{fin}}\) for its finite adele ring. For a finite place \(v\) of \(F\), \(F_v\) denotes the completion.

For a commutative \(F\)-algebra \(R\), put \(E_R=R\otimes_F E\), and let \(E\to E_R\) be the right inclusion \(e\mapsto 1\otimes e\). For a matrix \(g\) over \(E_R\), let \(g^*\) be the transpose of the matrix obtained by applying \(\mathrm{id}_R\otimes\sigma\) entrywise. For \(M\ge 0\) and \(J\in M_M(E)\), let \(J_R\) be the entrywise image of \(J\) in \(M_M(E_R)\). Define
\[
H_J(R)=\{\,g\in \mathrm{GL}_M(E_R): g^*J_Rg=J_R\,\}.
\]
A matrix \(J\) is called \(\sigma\)-Hermitian nondegenerate if \(\sigma(J_{ji})=J_{ij}\) for all \(i,j\) and \(\det J\ne 0\). The subgroup \(H_{\mathrm{fin},J}(R)\) (the \(E\)-rational unitary subgroup) is the image in \(H_J(R)\) of the unitary group
\[
U_J(E)=\{\,g\in \mathrm{GL}_M(E): g^*Jg=J\,\}
\]
under the inclusion \(E\to E_R\). For a vector \(x_0\in E^M\), let \(x_{0,R}\) be its image in \(E_R^M\), and let \(H_{\mathrm{stab},J,x_0}(R)\) be its stabilizer in \(H_J(R)\) under matrix-vector multiplication. Put
\[
H_{\mathrm{stab,fin},J,x_0}(R)=H_{\mathrm{fin},J}(R)\cap H_{\mathrm{stab},J,x_0}(R).
\]

For \(J\in M_M(E)\), define the Hermitian form
\[
h_{J,R}(u,v)=\sum_{i,j}(\mathrm{id}_R\otimes\sigma)(u_i)\,(J_R)_{ij}\,v_j
\]
on \(E_R^M\), and the associated quadratic form
\[
q_{J,R}(u)=\frac12\operatorname{tr}_{E_R/R}\bigl(h_{J,R}(u,u)\bigr).
\]
An additive character of \(A_F\) is called admissible if it is continuous, takes values of modulus \(1\), is trivial on the diagonal image of \(F\), and is nontrivial. For an admissible character \(\psi\) and \(\beta\in F\), the \(X,\beta\) measure condition on a measure \(\nu_X\) on \(X=(A_F\otimes_F E)^M\) is the imported adelic fibre condition: \(\nu_X\) is supported on the set where \(q_{J,A_F}\) equals \(\beta\), it admits self-dual local measures at the infinite place and at all finite places with respect to \(\psi\), these local measures fit into fibre families over the corresponding quadratic maps, and for suitable test functions the global integral against \(\nu_X\) factors as the product of the infinite integral and the product of the finite local integrals at the fibre \(\beta\).

A set \(\mathcal F\subseteq H_J(A_F)\) is a fundamental domain for \(H_{\mathrm{fin},J}\) in \(H_J(A_F)\) with respect to a measure \(\nu\) if it is a fundamental domain for the action of that subgroup. For a subgroup \(K\le H_J(A_F)\), the covolume \(\operatorname{covol}(K,H_J(A_F),\nu)\) is the \(\nu\)-measure of a fundamental domain when one exists; it is the standard extended nonnegative real covolume.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam -->
**Definition 1 (Gauge family).** A gauge family for \((F,E,\sigma)\) consists of a measure \(\mu_{M,J}\) on \(H_J(A_F)\) for every \(M\in\mathbb N\) and every \(J\in M_M(E)\). The structure itself imposes no compatibility conditions on these measures.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.FrameRel -->
**Definition 2 (Frame relation).** Let \(J\) and \(J'\) be matrices of sizes \(M\) and \(M'\), and let \(B\) be an \(M\times M'\) matrix over \(E\). For \(g\in H_J(A_F)\) and \(g'\in H_{J'}(A_F)\), say that \(g\) and \(g'\) are \(B\)-frame related if
\[
g\,B_{A_F}=B_{A_F}\,g',
\]
where \(B_{A_F}\) is obtained from \(B\) by applying the inclusion \(E\to A_F\otimes_F E\) entrywise, and \(g,g'\) are regarded as their underlying matrices.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsHaar -->
**Definition 3 (Haar condition).** A gauge family \(G\) satisfies the Haar condition if for every \(M\) and every \(\sigma\)-Hermitian nondegenerate \(J\in M_M(E)\), the measure \(\mu_{M,J}\) is a Haar measure on \(H_J(A_F)\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.BasisInv -->
**Definition 4 (Basis-change compatibility).** A gauge family \(G\) satisfies basis-change compatibility if for every \(M\), every \(\sigma\)-Hermitian nondegenerate \(J\in M_M(E)\), every \(P\in \mathrm{GL}_M(E)\), and every \(J'\) with
\[
J'=P^*JP,
\]
where \(P^*\) is the transpose of \(\sigma(P)\), the following holds: there exists a group isomorphism
\[
e:H_J(A_F)\to H_{J'}(A_F)
\]
such that every \(g\in H_J(A_F)\) is \(P\)-frame related to \(e(g)\); moreover, every such frame-compatible isomorphism \(e\) transports the measure \(\mu_{M,J}\) to \(\mu_{M,J'}\), i.e.
\[
e_*\mu_{M,J}=\mu_{M,J'}.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.StepCompat -->
**Definition 5 (Step compatibility).** A gauge family \(G\) satisfies step compatibility if for every \(M\), every \(\sigma\)-Hermitian nondegenerate \(J\in M_{M+1}(E)\), every \(\sigma\)-Hermitian nondegenerate \(J'\in M_M(E)\), every \(x_0\in E^{M+1}\), every \(\beta\in F^\times\), and every \(B\in M_{M+1,M}(E)\) satisfying
\[
3\le M+1,\qquad h_J(x_0,x_0)=\beta,\qquad h_J(x_0,B e_j)=0\ \text{for all }j,
\]
and
\[
J'=B^*JB,
\]
the following holds. There exists an admissible additive character \(\psi\) of \(A_F\), and for every admissible \(\psi\), there exists a measure \(\nu_X\) on \(X=(A_F\otimes_F E)^{M+1}\) satisfying the \(X,\beta\) measure condition for \(J,\psi,\beta\), and for every such \(\nu_X\), there exists a group isomorphism
\[
e:H_{\mathrm{stab},J,x_0}(A_F)\to H_{J'}(A_F)
\]
such that every \(g\in H_{\mathrm{stab},J,x_0}(A_F)\) is \(B\)-frame related to \(e(g)\), and for every such \(e\) the following disintegration identity holds. Let \(\mu_{M,J}'\) be the pushforward of \(\mu_{M,J'}\) along \(e^{-1}\) to \(H_{\mathrm{stab},J,x_0}(A_F)\). Then for every measurable \(f:H_J(A_F)\to[0,\infty]\) and every function \(s:X\to H_J(A_F)\) such that \(s(y)\cdot x_{0,A_F}=y\) whenever \(y\) lies in the orbit of \(x_{0,A_F}\),
\[
\int_{H_J(A_F)} f\,d\mu_{M+1,J}
=
\int_X\int_{H_{\mathrm{stab},J,x_0}(A_F)} f(s(y)h')\,d\mu_{M,J}'(h')\,d\nu_X(y).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsGauge -->
**Definition 6 (Gauge condition).** A gauge family \(G\) is a gauge if it satisfies the Haar condition, basis-change compatibility, and step compatibility.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.FrameTransport -->
**Definition 7 (Frame transport).** The endomorphism \(\sigma\) has frame transport if the following holds. For every \(M\), every \(\sigma\)-Hermitian nondegenerate \(J\in M_{M+1}(E)\), every \(\sigma\)-Hermitian nondegenerate \(J'\in M_M(E)\), every \(x_0\in E^{M+1}\), every \(\beta\in F^\times\), and every \(B\in M_{M+1,M}(E)\) satisfying
\[
h_J(x_0,x_0)=\beta,\qquad h_J(x_0,B e_j)=0\ \text{for all }j,
\qquad J'=B^*JB,
\]
and for every group isomorphism
\[
e:H_{\mathrm{stab},J,x_0}(A_F)\to H_{J'}(A_F)
\]
that is \(B\)-frame compatible, and for every Haar measure \(\nu\) on \(H_{J'}(A_F)\), the pushforward of \(\nu\) along \(e^{-1}\) is a Haar measure on \(H_{\mathrm{stab},J,x_0}(A_F)\). Moreover, for every fundamental domain \(\mathcal F'\) for \(H_{\mathrm{fin},J'}\) in \(H_{J'}(A_F)\) with respect to \(\nu\), its preimage \(e^{-1}\mathcal F'\) is a fundamental domain for \(H_{\mathrm{stab,fin},J,x_0}\) in \(H_{\mathrm{stab},J,x_0}(A_F)\) with respect to that pushforward measure, and
\[
(e^{-1})_*\nu\,(e^{-1}\mathcal F')=\nu(\mathcal F').
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE -->
**Definition 8 (Extended covolume).** For a gauge family \(G\), \(M\in\mathbb N\), and \(J\in M_M(E)\), define the extended covolume
\[
\operatorname{vol}^{\mathrm{E}}_G(M,J)
=
\operatorname{covol}\!\left(H_{\mathrm{fin},J}(A_F),H_J(A_F),\mu_{M,J}\right)
\in[0,\infty].
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volH -->
**Definition 9 (Real covolume).** For a gauge family \(G\), \(M\in\mathbb N\), and \(J\in M_M(E)\), define the real covolume \(\operatorname{vol}_G(M,J)\in\mathbb R\) to be the real value of the extended nonnegative real covolume \(\operatorname{vol}^{\mathrm{E}}_G(M,J)\in[0,\infty]\) (taking \(0\) if \(\operatorname{vol}^{\mathrm{E}}_G(M,J)=\infty\)).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE_spec -->
**Theorem 10 (Covolume is the measure of a fundamental domain).** Let \(G\) be a gauge family, \(M\in\mathbb N\), and \(J\in M_M(E)\). If there exists a fundamental domain for \(H_{\mathrm{fin},J}\) in \(H_J(A_F)\) with respect to \(\mu_{M,J}\), then there exists such a fundamental domain \(\mathcal F\) satisfying
\[
\operatorname{vol}^{\mathrm{E}}_G(M,J)=\mu_{M,J}(\mathcal F).
\]

*Proof.* The existence hypothesis says that the subgroup has a fundamental domain. By the definition of covolume, the covolume of a subgroup with a fundamental domain is the measure of that fundamental domain. Choosing such a fundamental domain gives the required equality. \(\square\)

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE_eq -->
**Theorem 11 (Covolume determined by a common fundamental-domain measure).** Let \(G\) be a gauge family, \(M\in\mathbb N\), \(J\in M_M(E)\), and \(c\in[0,\infty]\). Suppose that there exists a fundamental domain for \(H_{\mathrm{fin},J}\) in \(H_J(A_F)\) with respect to \(\mu_{M,J}\), and that every such fundamental domain \(\mathcal F\) satisfies
\[
\mu_{M,J}(\mathcal F)=c.
\]
Then
\[
\operatorname{vol}^{\mathrm{E}}_G(M,J)=c.
\]

*Proof.* By Theorem 10, choose a fundamental domain \(\mathcal F\) with
\[
\operatorname{vol}^{\mathrm{E}}_G(M,J)=\mu_{M,J}(\mathcal F).
\]
The hypothesis that every fundamental domain has measure \(c\) gives \(\mu_{M,J}(\mathcal F)=c\). Hence the extended covolume equals \(c\). \(\square\)
