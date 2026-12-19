---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/ThetaUnifAV.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This statement-only module sets up the theta-function side of the uniformization of a complex principally polarized abelian variety. Its main proposition (`ThetaUnifAV`) asserts—without proving—that every principally polarized abelian variety over \(\operatorname{Spec}\mathbb C\), together with a generating rigidified section of a line bundle along the unit section, admits a uniformization by \(\mathbb C^d\), a positive definite Hermitian form, a unit-modulus function on the lattice, and a perfect integral pairing. These data encode all tensor powers of the line bundle by theta functions satisfying the standard functional equation, make the differential at the origin an isomorphism, lift every endomorphism of the abelian variety complex-linearly, and compute the Weil pairing.

## Line-bundle data and powers

A line-bundle datum on a scheme \(X\) is represented by an open cover \(\{U_\alpha\}\), transition units \(\gamma_{\alpha\beta}\) on the intersections \(U_\alpha\cap U_\beta\), and the usual compatibility data.

For \(n\ge 0\), the \(n\)-th power of such a datum \(\mathcal L\) is the datum \(\mathcal L^{\otimes n}\) obtained by the linear-combination construction with the identity morphism and coefficient \(n\). Concretely, it has the same charts, up to the one-point indexing used in the construction, and its transition units are \(\gamma_{\alpha\beta}^{\,n}\). This is the line-bundle datum whose sections are the level-\(n\) theta sections.

## The Hermitian form

For a matrix \(H=(h_{ij})\in M_d(\mathbb C)\) and vectors \(z,\eta\in\mathbb C^d\), define
\[
\langle z,\eta\rangle_H
=
\sum_{i,j=1}^d z_i\,h_{ij}\,\overline{\eta_j}.
\]
This form is complex-linear in \(z\) and conjugate-linear in \(\eta\). When \(H\) is Hermitian, it is a Hermitian form; positive definiteness is the condition
\[
\operatorname{Re}\langle z,z\rangle_H>0
\]
for every nonzero \(z\). This is the sesquilinear form appearing in the frame and theta transformation laws.

## Uniformization and theta functions

Let \(A\) be a group object over \(\operatorname{Spec}\mathbb C\), let \(\mathcal L\) be a line-bundle datum on its underlying scheme, and let \(d\) be the dimension. A uniformization datum consists of a surjective homomorphism
\[
p:\mathbb C^d\longrightarrow A(\mathbb C)
\]
satisfying \(p(z+\zeta)=p(z)p(\zeta)\), together with a discrete full lattice
\[
\Lambda=\ker p\subset \mathbb C^d,
\]
holomorphic local coordinates, and holomorphic nowhere-zero frame functions \(t_\alpha\) on the preimages of the charts, compatible with the transition units of \(\mathcal L\).

For \(n\ge 0\), a section \(s\) of \(\mathcal L^{\otimes n}\) is represented by a function \(\theta:\mathbb C^d\to\mathbb C\) if, on every chart \(\alpha\) of the \(n\)-th power and for every \(z\) such that \(p(z)\) lies in that chart,
\[
s_\alpha(z)=\theta(z)\,t_{\alpha_0}(z)^n,
\]
where \(\alpha_0\) is the corresponding chart of the original line-bundle datum. This is the local expression of a theta section of level \(n\).

Given a Hermitian matrix \(H\), a function \(\chi:\Lambda\to\mathbb C\), and a level \(n\), a holomorphic (complex-differentiable) function \(\theta:\mathbb C^d\to\mathbb C\) is a theta function of level \(n\) if for every \(\lambda\in\Lambda\) and every \(z\in\mathbb C^d\),
\[
\theta(z+\lambda)
=
\left(
\chi(\lambda)\exp\left(
\pi\langle z,\lambda\rangle_H
+
\frac{\pi}{2}\langle\lambda,\lambda\rangle_H
\right)
\right)^n
\theta(z).
\]
This is the functional equation defining the theta functions in the uniformization.

The Hermitian automorphy condition on a uniformization says that \(H\) is Hermitian positive definite, that \(\lvert\chi(\lambda)\rvert=1\) for all \(\lambda\in\Lambda\), and that the frame satisfies
\[
t_\alpha(z)
=
\chi(\lambda)
\exp\left(
\pi\langle z,\lambda\rangle_H
+
\frac{\pi}{2}\langle\lambda,\lambda\rangle_H
\right)
t_\alpha(z+\lambda)
\]
whenever \(p(z)\in U_\alpha\). The rigidity condition says that the frame at the origin is normalized to agree with the chosen rigidifying generator on the unit section.

A tangent vector at the identity of \(A\) is a morphism from the dual-number scheme \(\operatorname{Spec}\mathbb C[\varepsilon]/(\varepsilon^2)\) to \(A\) whose reduction modulo \(\varepsilon\) is the identity section. For \(w\in\mathbb C^d\), the derivative of \(p\) at \(0\) in direction \(w\) represents such a tangent vector if the dual-number component of the corresponding morphism equals the derivative at \(0\), in direction \(w\), of the coordinate functions \(z\mapsto f(p(z))\). This is the differentiability relation used in the main statement.

## Main uniformization proposition

The proposition `ThetaUnifAV` states that for every principally polarized abelian variety \(P\) over \(\operatorname{Spec}\mathbb C\) of dimension \(d\), with underlying group scheme \(A\) and line-bundle datum \(\mathcal L\) satisfying the kernel-trivial polarization condition `KTriv` (meaning that for every affine \(\mathbb C\)-scheme \(T=\operatorname{Spec} R\) and every \(T\)-point \(x:T\to A\), letting \(T_x:T\times_{\operatorname{Spec}\mathbb C} A\to A\) be the translation morphism \((t,a)\mapsto x(t)\cdot a\) and \(p_2:T\times_{\operatorname{Spec}\mathbb C} A\to A\) the second projection, if the translation difference \(T_x^*\mathcal L\otimes p_2^*\mathcal L^{-1}\) on \(T\times_{\operatorname{Spec}\mathbb C} A\) is Zariski-locally trivial on \(T\)—admitting a generating section over the preimage of an open neighborhood of each point of \(T\)—then \(x\) is the identity section), and for every generating rigidified section \(r\) of the pullback of \(\mathcal L\) along the unit section, there exist:

- a uniformization \(p:\mathbb C^d\to A(\mathbb C)\) with lattice \(\Lambda=\ker p\);
- a Hermitian matrix \(H\);
- a function \(\chi:\Lambda\to\mathbb C\);
- an integer bilinear form \(B:\Lambda\times\Lambda\to\mathbb Z\);

such that the following conditions hold.

1. The uniformization satisfies the Hermitian automorphy condition for \(H,\chi\) and the rigidity condition for \(r\). In particular, \(H\) is positive definite, \(\lvert\chi(\lambda)\rvert=1\) for all \(\lambda\in\Lambda\), the frame transformation law above holds, and the frame at the origin agrees with \(r\) on the unit section.

2. The differential of \(p\) at the origin is a bijection. For every tangent vector \(\tau\) at the identity of \(A\), there is a unique \(w\in\mathbb C^d\) whose derivative is \(\tau\); conversely, every \(w\in\mathbb C^d\) gives a unique such tangent vector.

3. Every monoid endomorphism \(f\) of the group object \(A\) lifts to a complex-linear map \(F:\mathbb C^d\to\mathbb C^d\) satisfying
\[
p(Fz)=f(p(z))
\]
for every \(z\in\mathbb C^d\). Here one applies \(p\) first, then \(f\).

4. For every \(n\ge 0\), the correspondence between sections of \(\mathcal L^{\otimes n}\) and theta functions of level \(n\) is bijective. Every section has a unique representing theta function satisfying the functional equation, and every holomorphic function satisfying the functional equation represents a unique section.

5. For all \(\lambda,\mu\in\Lambda\),
\[
B(\lambda,\mu)=\operatorname{Im}\langle\lambda,\mu\rangle_H,
\]
and the induced map \(\lambda\mapsto B(\lambda,\cdot)\) is a bijection from \(\Lambda\) onto its integer dual \(\operatorname{Hom}_{\mathbb Z}(\Lambda,\mathbb Z)\), so \(B\) is a perfect pairing.

6. For every positive integer \(k\), every \(\lambda,\mu\in\Lambda\), and every unit complex number \(c\) satisfying
\[
c=\exp\left(-\frac{2\pi i\,B(\lambda,\mu)}{k}\right),
\]
the Weil-pairing relation `Out.WeilIs` holds for the \(k\)-torsion points \(p(\lambda/k)\) and \(p(\mu/k)\) together with the constant unit `unitOn c` on \(\operatorname{Spec}\mathbb C\) corresponding to \(c\in\mathbb C^\times\). Here, for an open subscheme \(V\subseteq\operatorname{Spec}\mathbb C\), an element of the theta group `ThetaGrp` of \(\mathcal L^{\otimes k}\) over \(V\) is a pair \((x,\varphi)\) consisting of a \(V\)-point \(x:V\to A\) and a generating section \(\varphi\) of \(p_2^*\mathcal L^{\otimes k}\otimes T_x^*\mathcal L^{\otimes(-k)}\) on \(V\times_{\operatorname{Spec}\mathbb C} A\) (equivalently, an isomorphism \(T_x^*\mathcal L^{\otimes k}\xrightarrow{\sim} p_2^*\mathcal L^{\otimes k}\)); the relation `Out.WeilIs` asserts that over an open neighborhood \(V\) of each point of \(\operatorname{Spec}\mathbb C\), both \(k\)-torsion points lift to elements of this theta group, and for all such lifts \(\theta_x=(x,\varphi)\) and \(\theta_y=(y,\psi)\) their commutator in the theta group is multiplication by \(c\), i.e., \(\varphi\cdot \widetilde{T}_x^*\psi\) agrees with \(\psi\cdot \widetilde{T}_y^*\varphi\cdot c\) where \(\widetilde{T}_x:V\times_{\operatorname{Spec}\mathbb C} A\to V\times_{\operatorname{Spec}\mathbb C} A\) is \((t,a)\mapsto (t,x(t)\cdot a)\).

The module only states this uniformization proposition; it does not prove it.
