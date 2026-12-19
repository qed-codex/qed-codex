---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/LocalCountingBounds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module formulates the adelic Siegel–Weil counting, density, fibre-disintegration, and volume-compatibility conditions for unitary groups over CM extensions, together with their specializations to arithmetic data packages and parameter families. Aside from Theorem 1 (which verifies that every data package supplies a CM extension), all declarations below are definitions of propositions formulated without proof.

## Preliminaries

Throughout, \(F\) is a number field, \(E\) is a number field containing \(F\), and \(\sigma:E\to E\) is an \(F\)-algebra endomorphism. Write \(\mathbb A_F\) for the adele ring of \(F\), \(\mathbb A_{F,\infty}\) for its archimedean part, \(\mathbb A_{F,f}\) for its finite part, and \(F_v\) for the completion of \(F\) at a finite place (height-one prime) \(v\) of \(\mathcal O_F\). For any commutative \(F\)-algebra \(R\), write \(\iota_R:E\to R\otimes_F E\) for the right inclusion \(e\mapsto 1\otimes e\), \(\sigma_R=\mathrm{id}_R\otimes\sigma\), and for \(a\in F\) write \(a_R\in R\) for the image of \(a\) under the structure map \(F\to R\) (similarly \(a_E\in E\)). Given an \(M\times M\) matrix \(J\) over \(E\), write \(J_R\) for the image of \(J\) under \(\iota_R\). For \(x,y\in (R\otimes_F E)^M\), define the Hermitian form
\[
h_R(x,y)=\sum_{i,j}\sigma_R(x_i)\,(J_R)_{ij}\,y_j,
\]
and the quadratic form
\[
q_R(x)=\frac12\operatorname{tr}_{R\otimes_F E/R}\bigl(h_R(x,x)\bigr)\in R.
\]
Directly over \(E\), define \(h_E(x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j\) for \(x,y\in E^M\). For an \(n\)-tuple of vectors \(X=(X_1,\dots,X_n)\in (R\otimes_F E)^{n\times M}\) (respectively \(E^{n\times M}\)), define the \(n\times n\) Gram matrix \(\operatorname{Gram}_R(X)_{ab}=h_R(X_a,X_b)\) (respectively \(\operatorname{Gram}_E(X)_{ab}=h_E(X_a,X_b)\)). Let
\[
\mathrm{Herm}_n(R\otimes_F E)=\{S\in M_n(R\otimes_F E):\sigma_R(S_{ba})=S_{ab}\text{ for all }a,b\}
\]
be the additive group of \(n\times n\) Hermitian matrices over \(R\otimes_F E\). If \(T\in M_n(E)\) satisfies \(\sigma(T_{ba})=T_{ab}\), write \(T_R\in\mathrm{Herm}_n(R\otimes_F E)\) for its entrywise image under \(\iota_R\). A matrix \(J\in M_M(E)\) is Hermitian nondegenerate if \(\sigma(J_{ji})=J_{ij}\) for all \(i,j\) and \(\det J\neq 0\).

Let
\[
\mathrm{HA}(R,\sigma,J)=\bigl\{g\in \mathrm{GL}_M(R\otimes_F E):\sigma_R(g)^T J_R g=J_R\bigr\}
\]
be the unitary group over \(R\). For \(R=\mathbb A_F\), this is the adelic unitary group \(\mathrm{HA}(\mathbb A_F,\sigma,J)\), equipped with the subspace topology from \(M_M(\mathbb A_F\otimes_F E)\) and its Borel \(\sigma\)-algebra. Let \(H_{\mathrm{fin}}\) be the subgroup of \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) consisting of matrices in the image of the rational unitary group \(\{g\in\mathrm{GL}_M(E):\sigma(g)^T J g=J\}\) under the diagonal inclusion \(\iota_{\mathbb A_F}\). For \(X\in E^{n\times M}\), write \(\iota_{\mathbb A_F}(X)\in (\mathbb A_F\otimes_F E)^{n\times M}\) for the entrywise image under \(\iota_{\mathbb A_F}\), and for \(g\in\mathrm{HA}(R,\sigma,J)\) and \(Y\in (R\otimes_F E)^{n\times M}\), write \(g\cdot Y\) for the tuple obtained by multiplying each row of \(Y\) on the left by the matrix of \(g\). For \(x\in E^{1\times M}\), let
\[
H_x(\mathbb A_F)=\{g\in\mathrm{HA}(\mathbb A_F,\sigma,J):g\cdot \iota_{\mathbb A_F}(x)=\iota_{\mathbb A_F}(x)\}
\]
be the adelic stabilizer of \(\iota_{\mathbb A_F}(x)\), and let \(H_{x,\mathrm{fin}}=H_{\mathrm{fin}}\cap H_x(\mathbb A_F)\).

For two predicates \(P,Q\) on the same domain, we use the shorthand "for every (and at least one) \(a\) satisfying \(P(a)\), \(Q(a)\) holds", i.e. \((\exists a,\,P(a))\land(\forall a,\,P(a)\to Q(a))\). A Borel measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) is a Haar measure if it is a nonzero left-invariant regular Borel measure finite on compact sets and positive on nonempty open sets. A measurable subset \(\mathfrak D\subseteq\mathrm{HA}(\mathbb A_F,\sigma,J)\) is a fundamental domain for \(H_{\mathrm{fin}}\) with respect to \(\mu\) if its \(H_{\mathrm{fin}}\)-translates are pairwise disjoint up to \(\mu\)-null sets and cover \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) up to a \(\mu\)-null set.

An additive character \(\psi:\mathbb A_F\to\mathbb C\) is a continuous unitary homomorphism (\(\|\psi(x)\|=1\) for all \(x\)) that is trivial on the principal adeles \(F\subseteq\mathbb A_F\) and nontrivial on \(\mathbb A_F\). Its archimedean component is \(\psi_\infty(x)=\psi(x,0)\) on \(\mathbb A_{F,\infty}\), and its local component at a finite place \(v\) is \(\psi_v(y)=\psi(0,\mathrm{single}_v(y))\) on \(F_v\). For a locally compact abelian group \(V\) and a continuous bicharacter \(\chi:V\times V\to\mathbb C\), an additive Haar measure \(\mu\) on \(V\) is self-dual with respect to \(\chi\) if Fourier inversion
\[
\int_V\left(\int_V \Phi(x)\chi(x,y)\,d\mu(x)\right)\chi(y,z)\,d\mu(y)=\Phi(-z)
\]
holds for every continuous compactly supported \(\Phi:V\to\mathbb C\) whose Fourier transform is \(\mu\)-integrable. For \(R\in\{\mathbb A_{F,\infty}\}\cup\{F_v\}\) and \(\psi_R\in\{\psi_\infty\}\cup\{\psi_v\}\), we use three self-dual measure families:
- on \((R\otimes_F E)^{n\times M}\), self-duality with respect to \((X,Y)\mapsto\psi_R\bigl(\sum_{a=1}^n\operatorname{tr}_{R\otimes_F E/R}(h_R(X_a,Y_a))\bigr)\);
- on \(R\), self-duality with respect to \((s,t)\mapsto\psi_R(st)\);
- on \(\mathrm{Herm}_n(R\otimes_F E)\), self-duality with respect to \((S,T)\mapsto\psi_R\bigl(\frac12\operatorname{tr}_{R\otimes_F E/R}(\sum_{a,b}S_{ab}T_{ba})\bigr)\).

A function on a topological space is Schwartz–Bruhat if it is locally constant and compactly supported. Given an \(F\)-basis \(b=(b_1,\dots,b_d)\) of \(E\), for \(X\in(\mathbb A_{F,\infty}\otimes_F E)^{n\times M}\) let \(\operatorname{size}_b(X)\) be the sum of the archimedean absolute values of all coordinates of all entries of \(X\) in the basis \(b\). A function \(\Phi_\infty:(\mathbb A_{F,\infty}\otimes_F E)^{n\times M}\to\mathbb C\) has rapid decay with respect to \(b\) if for every \(N\in\mathbb N\) there exists \(C\in\mathbb R\) such that \(|\Phi_\infty(X)|(1+\operatorname{size}_b(X))^N\le C\) for all \(X\). For each finite place \(v\), let \(L_{b,v}\subseteq(F_v\otimes_F E)^{n\times M}\) be the lattice of tuples whose \(b\)-coordinates lie in the valuation ring \(\mathcal O_{F,v}\). A function \(\Phi_f:(\mathbb A_{F,f}\otimes_F E)^{n\times M}\to\mathbb C\) is a pure finite product of local factors \((\Phi_v)_v\) if each \(\Phi_v\) is Schwartz–Bruhat, \(\Phi_v=\mathbf 1_{L_{b,v}}\) for all but finitely many \(v\), and \(\Phi_f(X)=\prod_v \Phi_v(X_v)\) for all \(X\). A function \(\Phi\) on \((\mathbb A_F\otimes_F E)^{n\times M}\) is the product of \(\Phi_\infty\) and \(\Phi_f\) if \(\Phi(X)=\Phi_\infty(X_\infty)\Phi_f(X_f)\) for all \(X\).

The averages used below are
\[
\operatorname{mean}_C(\mu,\mathfrak D,f)=\frac{1}{\mu(\mathfrak D)}\int_{\mathfrak D} f\,d\mu,
\qquad
\operatorname{mean}_L(\mu,\mathfrak D,f)=\frac{1}{\mu(\mathfrak D)}\int_{\mathfrak D} f\,d\mu
\]
for complex-valued and \([0,\infty]\)-valued \(f\), respectively. Given measures \(\mu\) on \(V\) and \(\nu\) on \(X\), maps \(f:V\to Y\) and \(\iota:X\to Y\), a subset \(B\subseteq X\), and \(\Phi:V\to\mathbb C\), a function \(g:X\to\mathbb C\) is a continuous density for \(\Phi\) on \(B\) (along \(f\) relative to \(\iota\)) if \(g\) is continuous on \(B\) and, for every compact \(S\subseteq B\),
\[
\int_{f^{-1}(\iota(S))}\Phi\,d\mu=\int_S g\,d\nu;
\]
when \(B=X\), we simply say \(g\) is a continuous density for \(\Phi\). Given also \(U\subseteq V\), a family of measures \(\{\mathrm{fib}(b)\}_{b\in X}\) on \(V\) is a fibre family disintegrating \(\mu|_U\) over \(\nu|_B\) along \(f\) if: (i) for every \(b\in X\), \(\mathrm{fib}(b)\) is supported on \(f^{-1}(\{\iota(b)\})\cap U\); (ii) for every measurable \(\varphi:V\to[0,\infty]\), \(\int_U \varphi\,d\mu=\int_X\int_V \varphi\,d\mathrm{fib}(b)\,d\nu(b)\); and (iii) for every continuous compactly supported \(\varphi:V\to\mathbb R\) with \(\operatorname{supp}\varphi\subseteq U\), \(\varphi\) is \(\mathrm{fib}(b)\)-integrable for all \(b\in B\) and \(b\mapsto\int_V\varphi\,d\mathrm{fib}(b)\) is continuous on \(B\).

For \(\beta\in F\) and an additive character \(\psi\) of \(\mathbb A_F\), a measure \(\nu_X\) on \((\mathbb A_F\otimes_F E)^{1\times M}\) is an \(X_\beta\)-measure (with respect to \(F,E,\sigma,M,J,\psi\)) if it is supported on \(\{X:q_{\mathbb A_F}(X_0)=\beta_{\mathbb A_F}\}\) and, for every (and at least one) choice of self-dual measures \(\mu_\infty,\nu_\infty,(\mu_v)_v,(\nu_v)_v\) and fibre families \(\mathrm{fib}_\infty\) (over \(\{c\in\mathbb A_{F,\infty}:\forall w,\,c_w\ne 0\}\)) and \((\mathrm{fib}_v)_v\) (over \(F_v\setminus\{0\}\)) disintegrating along \(X\mapsto q_R(X_0)\), every \(F\)-basis \(b\) of \(E\), and every product \(\Phi=\Phi_\infty\Phi_f\) with \(\Phi_\infty\) continuous and compactly supported and \(\Phi_f\) a pure finite product of \((\Phi_v)_v\), the function \(\Phi\) is \(\nu_X\)-integrable, the product \(\prod_v\int \Phi_v\,d\mathrm{fib}_v(\beta_{F_v})\) converges unconditionally, and
\[
\int \Phi\,d\nu_X=\left(\int \Phi_\infty\,d\mathrm{fib}_\infty(\beta_{\mathbb A_{F,\infty}})\right)\prod_v\int \Phi_v\,d\mathrm{fib}_v(\beta_{F_v}).
\]
Given \(x\in E^{1\times M}\), a Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\), a measure \(\mu'\) on \(H_x(\mathbb A_F)\), and a measure \(\nu_X\) on \((\mathbb A_F\otimes_F E)^{1\times M}\), the triple \((\mu,\mu',\nu_X)\) is compatible if for every measurable \(f:\mathrm{HA}(\mathbb A_F,\sigma,J)\to[0,\infty]\) and every section \(s:(\mathbb A_F\otimes_F E)^{1\times M}\to\mathrm{HA}(\mathbb A_F,\sigma,J)\) satisfying \(s(y)\cdot\iota_{\mathbb A_F}(x)=y\) whenever \(y\) lies in the \(\mathrm{HA}(\mathbb A_F,\sigma,J)\)-orbit of \(\iota_{\mathbb A_F}(x)\),
\[
\int_{\mathrm{HA}(\mathbb A_F,\sigma,J)} f(g)\,d\mu(g)=\int\int_{H_x(\mathbb A_F)} f(s(y)h')\,d\mu'(h')\,d\nu_X(y).
\]

A gauge family \(G\) for \((F,E,\sigma)\) assigns to every natural number \(M\) and every \(M\times M\) matrix \(J\) over \(E\) a measure \(\mu_G(M,J)\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.thetaS -->
**Definition 1 (Adelic theta sum).** For \(n\ge 0\), a function \(\Phi:(\mathbb A_F\otimes_F E)^{n\times M}\to\mathbb C\), a subset \(S\subseteq E^{n\times M}\), and \(h\in \mathrm{HA}(\mathbb A_F,\sigma,J)\), define
\[
\Theta_{\Phi,S}(h)=\sum_{X\in S}\Phi\bigl(h^{-1}\cdot\iota_{\mathbb A_F}(X)\bigr).
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWa1 -->
**Definition 2 (First adelic condition).** Formulated without proof, the proposition \(SWa1\) asserts that for every (and at least one) Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) and every (and at least one) fundamental domain \(\mathfrak D\) for \(H_{\mathrm{fin}}\) with respect to \(\mu\), the volume \(\mu(\mathfrak D)\) is finite.

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWa2 -->
**Definition 3 (First integrability condition).** Formulated without proof, the proposition \(SWa2\) asserts that if \(M\ge 3\), then for every \(F\)-basis \(b\) of \(E\) and all functions \(\Phi\), \(\Phi_\infty\), \(\Phi_f\) on \(1\times M\) adelic, archimedean, and finite tuples respectively such that \(\Phi_f\) is Schwartz–Bruhat, \(\Phi_\infty\) is measurable and rapidly decaying with respect to \(b\), and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), every (and at least one) Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) and fundamental domain \(\mathfrak D\) for \(H_{\mathrm{fin}}\) satisfy
\[
\int_{\mathfrak D}\sum_{x\in E^{1\times M}}
\bigl|\Phi(h^{-1}\cdot\iota_{\mathbb A_F}(x))\bigr|\,d\mu(h)<\infty.
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWb1 -->
**Definition 4 (Second continuous density condition).** Formulated without proof, the proposition \(SWb1\) asserts that if \(M\ge 3\), then for every \(\beta\in F\), every \(F\)-basis \(b\) of \(E\), and all \(\Phi,\Phi_\infty,\Phi_f,(\Phi_v)_v\) on \(1\times M\) tuples such that \(\Phi_\infty\) is continuous and rapidly decaying, \(\Phi_f\) is the pure finite product of \((\Phi_v)_v\), and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), for every (and at least one) choice of:
- Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) and fundamental domain \(\mathfrak D\) for \(H_{\mathrm{fin}}\),
- additive character \(\psi\) of \(\mathbb A_F\),
- self-dual measures \(\mu_\infty\) on \((\mathbb A_{F,\infty}\otimes_F E)^{1\times M}\) and \(\nu_\infty\) on \(\mathbb A_{F,\infty}\) with respect to \(\psi_\infty\),
- families of self-dual measures \((\mu_v)_v\) on \((F_v\otimes_F E)^{1\times M}\) and \((\nu_v)_v\) on \(F_v\) with respect to \(\psi_v\),

there exist continuous densities \(g_\infty:\mathbb A_{F,\infty}\to\mathbb C\) for \(\Phi_\infty\) (along \(X\mapsto q_{\mathbb A_{F,\infty}}(X_0)\)) and \(g_v:F_v\to\mathbb C\) for \(\Phi_v\) (along \(X\mapsto q_{F_v}(X_0)\)) such that the infinite product \(\prod_v g_v(\beta_{F_v})\) converges unconditionally and
\[
\operatorname{mean}_C\bigl(\mu,\mathfrak D,\Theta_{\Phi,S_\beta}\bigr)
=
g_\infty(\beta_{\mathbb A_{F,\infty}})
\prod_v g_v(\beta_{F_v}),
\]
where
\[
S_\beta=\{x\in E^{1\times M}:x_0\neq 0,\;h_E(x_0,x_0)=\beta_E\}.
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWb2 -->
**Definition 5 (Second nonnegative fibre condition).** Formulated without proof, the proposition \(SWb2\) asserts that if \(M\ge 3\), then for every nonzero \(\beta\in F\), every \(F\)-basis \(b\) of \(E\), and all \(\Phi,\Phi_\infty,\Phi_f,(\Phi_v)_v\) on \(1\times M\) tuples such that \(\Phi_\infty\) is measurable and real nonnegative, \(\Phi_f\) is the pure finite product of real nonnegative local factors \((\Phi_v)_v\), and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), for every (and at least one) choice of \(\mu,\mathfrak D,\psi,\mu_\infty,\nu_\infty,(\mu_v)_v,(\nu_v)_v\) as in Definition 4 together with:
- a fibre family \(\mathrm{fib}_\infty\) disintegrating \(\mu_\infty\) over \(\nu_\infty\) along \(X\mapsto q_{\mathbb A_{F,\infty}}(X_0)\) on \(\{c\in\mathbb A_{F,\infty}:\forall w,\,c_w\ne 0\}\),
- a family \((\mathrm{fib}_v)_v\) of fibre families disintegrating \(\mu_v\) over \(\nu_v\) along \(X\mapsto q_{F_v}(X_0)\) on \(F_v\setminus\{0\}\),

the infinite product of extended nonnegative fibre integrals \(\prod_v\int \Re\Phi_v(X)\,d\mathrm{fib}_v(\beta_{F_v})(X)\) converges unconditionally (in \([0,\infty]\)) and
\[
\operatorname{mean}_L\bigl(\mu,\mathfrak D,F_\beta\bigr)
=
\left(\int \Re\Phi_\infty(X)\,d\mathrm{fib}_\infty(\beta_{\mathbb A_{F,\infty}})(X)\right)
\prod_v\left(\int \Re\Phi_v(X)\,d\mathrm{fib}_v(\beta_{F_v})(X)\right),
\]
where
\[
F_\beta(h)=\sum_{\substack{x\in E^{1\times M}\\x_0\neq 0,\;h_E(x_0,x_0)=\beta_E}}
\max\bigl(\Re\Phi(h^{-1}\cdot\iota_{\mathbb A_F}(x)),\,0\bigr)\in[0,\infty].
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWc1 -->
**Definition 6 (Third Hermitian-matrix condition).** Formulated without proof, the proposition \(SWc1\) asserts that for every \(n\in\mathbb N\) with \(n+2\le M\), every Hermitian \(n\times n\) matrix \(T\) over \(E\) with \(\sigma(T_{ba})=T_{ab}\) and \(\det T\neq 0\), every \(F\)-basis \(b\) of \(E\), and all \(\Phi,\Phi_\infty,\Phi_f,(\Phi_v)_v\) on \(n\times M\) tuples such that \(\Phi_\infty\) is continuous and rapidly decaying, \(\Phi_f\) is the pure finite product of \((\Phi_v)_v\), and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), for every (and at least one) choice of:
- Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\), fundamental domain \(\mathfrak D\) for \(H_{\mathrm{fin}}\), and additive character \(\psi\) of \(\mathbb A_F\),
- self-dual measures \(\mu_\infty\) on \((\mathbb A_{F,\infty}\otimes_F E)^{n\times M}\) and \(\nu_\infty\) on \(\mathrm{Herm}_n(\mathbb A_{F,\infty}\otimes_F E)\) with respect to \(\psi_\infty\),
- families of self-dual measures \((\mu_v)_v\) on \((F_v\otimes_F E)^{n\times M}\) and \((\nu_v)_v\) on \(\mathrm{Herm}_n(F_v\otimes_F E)\) with respect to \(\psi_v\),

there exist continuous densities \(g_\infty:\mathrm{Herm}_n(\mathbb A_{F,\infty}\otimes_F E)\to\mathbb C\) for \(\Phi_\infty\) along \(\operatorname{Gram}_{\mathbb A_{F,\infty}}\) on the set of invertible Hermitian matrices \(\{S\in\mathrm{Herm}_n(\mathbb A_{F,\infty}\otimes_F E):\det S\in(\mathbb A_{F,\infty}\otimes_F E)^\times\}\), and \(g_v:\mathrm{Herm}_n(F_v\otimes_F E)\to\mathbb C\) for \(\Phi_v\) along \(\operatorname{Gram}_{F_v}\) on \(\{S\in\mathrm{Herm}_n(F_v\otimes_F E):\det S\in(F_v\otimes_F E)^\times\}\), such that \(\prod_v g_v(T_{F_v})\) converges unconditionally and
\[
\operatorname{mean}_C\bigl(\mu,\mathfrak D,\Theta_{\Phi,S_T}\bigr)
=
g_\infty(T_{\mathbb A_{F,\infty}})
\prod_v g_v(T_{F_v}),
\]
where
\[
S_T=\{X\in E^{n\times M}:\operatorname{Gram}_E(X)=T\}.
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWc2 -->
**Definition 7 (Third degenerate Gram condition).** Formulated without proof, the proposition \(SWc2\) asserts that for every \(p\in\mathbb N\) with \(2p+1\le M\), every \(F\)-basis \(b\) of \(E\), and all \(\Phi,\Phi_\infty,\Phi_f,(\Phi_v)_v\) on \(p\times M\) tuples such that \(\Phi_\infty\) is continuous and rapidly decaying, \(\Phi_f\) is the pure finite product of \((\Phi_v)_v\), and \(\Phi\) is the product of \(\Phi_\infty\) and \(\Phi_f\), for every (and at least one) choice of \(\mu,\mathfrak D,\psi,\mu_\infty,\nu_\infty,(\mu_v)_v,(\nu_v)_v\) as in Definition 6 (with \(p\) in place of \(n\)) together with:
- a fibre family \(\mathrm{fib}_\infty\) disintegrating \(\mu_\infty\) over \(\nu_\infty\) along \(\operatorname{Gram}_{\mathbb A_{F,\infty}}\) on the set \(U_\infty\subseteq(\mathbb A_{F,\infty}\otimes_F E)^{p\times M}\) of tuples whose rows are linearly independent over \(\mathbb A_{F,\infty}\otimes_F E\),
- a family \((\mathrm{fib}_v)_v\) of fibre families disintegrating \(\mu_v\) over \(\nu_v\) along \(\operatorname{Gram}_{F_v}\) on the set \(U_v\subseteq(F_v\otimes_F E)^{p\times M}\) of tuples whose rows are linearly independent over \(F_v\otimes_F E\),

the infinite product \(\prod_v\int \Phi_v(X)\,d\mathrm{fib}_v(0)(X)\) converges unconditionally and
\[
\operatorname{mean}_C\bigl(\mu,\mathfrak D,\Theta_{\Phi,S_0}\bigr)
=
\left(\int \Phi_\infty(X)\,d\mathrm{fib}_\infty(0)(X)\right)
\prod_v\left(\int \Phi_v(X)\,d\mathrm{fib}_v(0)(X)\right),
\]
where
\[
S_0=\{X\in E^{p\times M}:\text{the rows of }X\text{ are linearly independent over }E,\;\operatorname{Gram}_E(X)=0\}.
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWc3 -->
**Definition 8 (Third orbit-stabilizer condition).** Formulated without proof, the proposition \(SWc3\) asserts that if \(M\ge 3\), then for every \(x\in E^{1\times M}\) and every nonzero \(\beta\in F\) with \(h_E(x_0,x_0)=\beta_E\), if every \(y\in(\mathbb A_F\otimes_F E)^{1\times M}\) with \(q_{\mathbb A_F}(y_0)=\beta_{\mathbb A_F}\) lies in the \(\mathrm{HA}(\mathbb A_F,\sigma,J)\)-orbit of \(\iota_{\mathbb A_F}(x)\), then for every (and at least one) choice of:
- additive character \(\psi\) of \(\mathbb A_F\),
- Haar measure \(\mu\) on \(\mathrm{HA}(\mathbb A_F,\sigma,J)\),
- \(X_\beta\)-measure \(\nu_X\) on \((\mathbb A_F\otimes_F E)^{1\times M}\) with respect to \(\psi,\beta\),
- Haar measure \(\mu'\) on \(H_x(\mathbb A_F)\) compatible with \((\mu,\nu_X)\),
- fundamental domain \(\mathfrak D\) for \(H_{\mathrm{fin}}\) in \(\mathrm{HA}(\mathbb A_F,\sigma,J)\) with respect to \(\mu\),
- fundamental domain \(\mathfrak D'\) for \(H_{x,\mathrm{fin}}\) in \(H_x(\mathbb A_F)\) with respect to \(\mu'\),

one has \(\mu'(\mathfrak D')=\mu(\mathfrak D)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.SWc3G -->
**Definition 9 (Third gauge volume condition).** Let \(G\) be a gauge family for \((F,E,\sigma)\). Formulated without proof, the proposition \(SWc3G(G)\) asserts that for every \(M\in\mathbb N\), every Hermitian nondegenerate \((M+1)\times(M+1)\) matrix \(J\) over \(E\), every Hermitian nondegenerate \(M\times M\) matrix \(J'\) over \(E\), every \(x\in E^{1\times(M+1)}\), every nonzero \(\beta\in F\), and every \((M+1)\times M\) matrix \(B\) over \(E\), if \(M+1\ge 3\), \(h_E(x_0,x_0)=\beta_E\), each column of \(B\) is \(h_E\)-orthogonal to \(x_0\),
\[
J'=\sigma(B)^T J B,
\]
and every \(y\in(\mathbb A_F\otimes_F E)^{1\times(M+1)}\) with \(q_{\mathbb A_F}(y_0)=\beta_{\mathbb A_F}\) lies in the \(\mathrm{HA}(\mathbb A_F,\sigma,J)\)-orbit of \(\iota_{\mathbb A_F}(x)\), then
\[
\operatorname{vol}_{H}(G,M+1,J)=\operatorname{vol}_{H}(G,M,J'),
\]
where
\[
\operatorname{vol}_{H}(G,M,J)=\operatorname{covolume}\bigl(H_{\mathrm{fin}},\mathrm{HA}(\mathbb A_F,\sigma,J),\mu_G(M,J)\bigr).
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.ForAllCM -->
**Definition 10 (Quantification over CM extensions).** For a predicate \(P\) on tuples \((F,E,\sigma,M,J)\), the proposition \(\operatorname{ForAllCM}(P)\) asserts (without proof) that \(P(F,E,\sigma,M,J)\) holds for every CM extension \(E/F\) with conjugation \(\sigma\), every \(M\in\mathbb N\), and every Hermitian nondegenerate \(M\times M\) matrix \(J\) over \(E\). Here a CM extension means that \(F\) is totally real, \(E\) is totally complex, \([E:F]=2\), and under every embedding \(\tau:E\to\mathbb C\), \(\tau(\sigma(x))=\overline{\tau(x)}\) for all \(x\in E\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.PoincareBundleExtensionCond -->
**Definition 11 (Poincaré bundle extension condition).** Formulated without proof, the Poincaré bundle extension condition is \(\operatorname{ForAllCM}(SWa1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.ZeroGainValuation -->
**Definition 12 (Zero-gain valuation condition).** Formulated without proof, the zero-gain valuation condition is \(\operatorname{ForAllCM}(SWa2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.projection_sandwich_lattice -->
**Definition 13 (Projection-sandwich lattice condition).** Formulated without proof, the projection-sandwich lattice condition is \(\operatorname{ForAllCM}(SWb1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.MassRatio₂ -->
**Definition 14 (Second mass-ratio condition).** Formulated without proof, the second mass-ratio condition is \(\operatorname{ForAllCM}(SWb2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.LatticeChainWithoutLast -->
**Definition 15 (Lattice chain without last condition).** Formulated without proof, the lattice chain without last condition is \(\operatorname{ForAllCM}(SWc1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CoveringRadiusFunction -->
**Definition 16 (Covering-radius function condition).** Formulated without proof, the covering-radius function condition is \(\operatorname{ForAllCM}(SWc2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.DefiniteLiftChain -->
**Definition 17 (Definite lift chain condition).** Formulated without proof, the definite lift chain condition is \(\operatorname{ForAllCM}(SWc3)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.Conclusion₂ -->
**Definition 18 (Second conclusion).** Formulated without proof, the second conclusion \(\mathrm{Conclusion}_2\) is the conjunction of the seven conditions in Definitions 11–17: the Poincaré bundle extension condition, the zero-gain valuation condition, the projection-sandwich lattice condition, the second mass-ratio condition, the lattice chain without last condition, the covering-radius function condition, and the definite lift chain condition.

<!-- lean: Formalism.MainNotions.UnusedSlot34.AtD -->
**Definition 19 (Evaluation at a data package).** Let \(D\) be an arithmetic data package (a seven-component global arithmetic setup supplying a host CM field \(E_D\) with its complex-conjugation star-ring structure, its maximal totally real subfield \(F_D\subseteq E_D\), and its CM conjugation \(\sigma_D:E_D\to E_D\)). For a predicate \(P\) as above, the proposition \(\operatorname{AtD}(D,P)\) asserts (without proof) that \(P(F_D,E_D,\sigma_D,M,J)\) holds for every \(M\in\mathbb N\) and every Hermitian nondegenerate \(M\times M\) matrix \(J\) over \(E_D\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMFirstClauseA -->
**Definition 20 (First CM clause A).** Formulated without proof, for a data package \(D\), the first CM clause A is \(\operatorname{AtD}(D,SWa1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMFirstClauseB -->
**Definition 21 (First CM clause B).** Formulated without proof, for a data package \(D\), the first CM clause B is \(\operatorname{AtD}(D,SWa2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMSecondClauseA -->
**Definition 22 (Second CM clause A).** Formulated without proof, for a data package \(D\), the second CM clause A is \(\operatorname{AtD}(D,SWb1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMSecondClauseB -->
**Definition 23 (Second CM clause B).** Formulated without proof, for a data package \(D\), the second CM clause B is \(\operatorname{AtD}(D,SWb2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMThirdClauseA -->
**Definition 24 (Third CM clause A).** Formulated without proof, for a data package \(D\), the third CM clause A is \(\operatorname{AtD}(D,SWc1)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMThirdClauseB -->
**Definition 25 (Third CM clause B).** Formulated without proof, for a data package \(D\), the third CM clause B is \(\operatorname{AtD}(D,SWc2)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMThirdClauseAtData -->
**Definition 26 (Third CM clause at data).** Formulated without proof, for a data package \(D\), the third CM clause at data is \(\operatorname{AtD}(D,SWc3)\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.CMClauses -->
**Definition 27 (All CM clauses).** Formulated without proof, for a data package \(D\), \(\mathrm{CMClauses}(D)\) is the conjunction of the seven clauses in Definitions 20–26.

<!-- lean: Formalism.MainNotions.UnusedSlot34.isCMExt_D -->
**Theorem 1 (Every data package gives a CM extension).** For every arithmetic data package \(D\), the triple \((F_D,E_D,\sigma_D)\) is a CM extension: \(F_D\) is totally real, \(E_D\) is totally complex, \([E_D:F_D]=2\), and \(\sigma_D\) acts as complex conjugation under every embedding \(E_D\to\mathbb C\).

*Proof.* The CM-extension component of the data package \(D\) directly provides that \(F_D\) is totally real, that \(E_D\) is totally complex, that \([E_D:F_D]=2\), and that \(\sigma_D\) induces complex conjugation under every complex embedding of \(E_D\). These are precisely the four defining properties of a CM extension. \(\square\)

<!-- lean: Formalism.MainNotions.UnusedSlot34.GaugeFamilyThirdClause -->
**Definition 28 (Third gauge-family clause).** Formulated without proof, for a data package \(D\) and a gauge family \(G\) for \((F_D,E_D,\sigma_D)\), the third gauge-family clause is the condition \(SWc3G(G)\) for the CM extension \(E_D/F_D\) with conjugation \(\sigma_D\).

<!-- lean: Formalism.MainNotions.UnusedSlot34.Stmt -->
**Definition 29 (Full statement at a data package).** Formulated without proof, for a data package \(D\), the full statement is
\[
\mathrm{Stmt}(D)=\mathrm{Conclusion}_2\land\mathrm{CMClauses}(D).
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.ConclusionOnFamily -->
**Definition 30 (Conclusion on a parameter family).** Let \(\varepsilon\in\mathbb R\), and let \(\mathcal F\) be a parameter family at level \(\varepsilon\), which assigns to each \(x\in\mathbb R\) an index set \(I_x(\mathcal F)\) and to each \(i\in I_x(\mathcal F)\) an arithmetic data package \(D_{\mathcal F}(x,i)\). Formulated without proof, the conclusion on \(\mathcal F\) asserts that for every \(x\in\mathbb R\) and every \(i\in I_x(\mathcal F)\),
\[
\mathrm{Conclusion}_2\land\mathrm{CMClauses}\bigl(D_{\mathcal F}(x,i)\bigr).
\]

<!-- lean: Formalism.MainNotions.UnusedSlot34.KudlaFamilyStatement -->
**Definition 31 (Kudla family statement).** Formulated without proof, for \(\varepsilon\in\mathbb R\) and a parameter family \(\mathcal F\) at level \(\varepsilon\), the Kudla family statement is the conclusion on \(\mathcal F\) from Definition 30.
