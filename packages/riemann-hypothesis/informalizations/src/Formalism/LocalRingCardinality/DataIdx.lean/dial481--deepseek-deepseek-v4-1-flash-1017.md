---
module: "src/Formalism/LocalRingCardinality/DataIdx.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We construct the two integer lattice indices \(\mathrm{IjIdx}\) and \(\mathrm{jwIdx}\), establish the scalar-tower, rationality, injectivity, descent, and degenerate-vanishing lemmas around them, and formulate the global determinant and index-comparison conditions \(\operatorname{FactGram}\), \(\operatorname{FactJwConj}\), \(\operatorname{FactStepBz}\), \(\operatorname{bridge\_lidx\_det}\), \(\operatorname{SupTie}\), and \(\operatorname{NCutCompat}\). We also set up the twisted-form spaces, the base-changed theta map \(\mathrm{thPe}\) together with its evaluation on pure tensors, and the local comparison data \(\mathrm{NMj}\).

Let \(D\) be an ambient arithmetic datum. Write \(L\) for its ambient number field, \(\mathcal O_L\) for its ring of integers, \(\mathcal P\) for its set of places, \(\mathrm{emb}_L\colon L\to\mathbb C\) for its chosen complex embedding, and \(m\) for its rank parameter. The row data of \(D\) supply a set of tuples containing a base tuple \(\mu_0\), together with a tuple \(\mu_w\) and a twisted tuple \(\mu^{\mathrm{tw}}_w\) for each place \(w\in\mathcal P\). For a tuple \(\mu\) and a natural number \(j\), the row data provide an \(L\)-vector space \(V_{\mu,j}\), finite-dimensional complex inner product spaces \(W_{\mu,j}\) and \(R_j\), an \(\mathrm{emb}_L\)-semilinear map \(j_{\mu,j}\colon V_{\mu,j}\to W_{\mu,j}\), a \(\mathbb C\)-linear map \(\Theta_{\mu,j}\colon W_{\mu,j}\to R_j\), a self-adjoint idempotent \(e_{\mu,j}\colon W_{\mu,j}\to W_{\mu,j}\), and a lattice \(\Lambda_{\mu,j}\subseteq W_{\mu,j}\). For each \(w\in\mathcal P\), let \(\mathfrak p_w\) be the height-one prime of \(\mathcal O_L\) corresponding to \(w\). Let \(Z_{\mu,j}\) be the range of the adjoint of \(\Theta_{\mu,j}\), and put
\[
S_{\mu,j}
=
\{\, e_{\mu,j}(\operatorname{pr}_{Z_{\mu,j}}x) : x\in \Lambda_{\mu,j} \,\},
\]
where \(\operatorname{pr}_{Z}\) denotes orthogonal projection onto \(Z\).

For a height-one prime \(\mathfrak p\) of \(\mathcal O_L\), let \(\operatorname{lidx}_{\mathfrak p}(A,B)\) be the relative length index
\[
\operatorname{lidx}_{\mathfrak p}(A,B)
=
\ell_{\mathfrak p}\bigl(A/(A\cap B)\bigr)
-
\ell_{\mathfrak p}\bigl(B/(A\cap B)\bigr),
\]
where \(\ell_{\mathfrak p}\) is the length of the localization at \(\mathfrak p\). Let \(\operatorname{vAdd}_{\mathfrak p}\) be the additive valuation at \(\mathfrak p\). For a place \(w\in\mathcal P\), \(\operatorname{loc}_w(A)\) denotes the localization of a lattice \(A\) at the submonoid of elements outside \(\mathfrak p_w\) whose conjugate is also outside \(\mathfrak p_w\), and \(\operatorname{localization}_{2,\mathfrak p}(A)\) denotes the localization of \(A\) at \(\mathcal O_L\setminus\mathfrak p\).

For a divisor datum \(X\) and a natural number \(j\), the datum supplies a Hermitian lattice datum over \(L\) with underlying \(L\)-vector space \(M_j^X\), \(\mathcal O_L\)-lattice \(\mathcal L_j^X\subseteq M_j^X\), and \(L\)-basis \(b_j^X\), together with an \(\mathrm{emb}_L\)-semilinear comparison map \(J_j\colon M_j^X\to R_j\) sending the basis \(b_j^X\) to a \(\mathbb C\)-linearly independent family in \(R_j\).

## Index lattices and forms

<!-- lean: Formalism.BasicNotions.Idx.modO -->
**Definition 1 (Module over the ring of integers).** For every \(\mu\) and \(j\), the abelian group \(V_{\mu,j}\) is a module over \(\mathcal O_L\) by restricting scalars along the inclusion \(\mathcal O_L\hookrightarrow L\).

<!-- lean: Formalism.BasicNotions.Idx.smul_def -->
**Theorem 2 (Ring-of-integers scalar action).** For \(s\in\mathcal O_L\) and \(x\in V_{\mu,j}\),
\[
s\cdot x=(s:L)\cdot x.
\]
This is the defining equality of the restricted scalar action.

<!-- lean: Formalism.BasicNotions.Idx.towO -->
**Theorem 3 (Scalar tower).** For every \(\mu\) and \(j\), the scalar structures form a tower
\[
\mathcal O_L\longrightarrow L\longrightarrow V_{\mu,j}.
\]
Equivalently, \(a\cdot(b\cdot x)=(ab)\cdot x\) for \(a\in\mathcal O_L\), \(b\in L\), \(x\in V_{\mu,j}\). The proof uses Theorem 2 and associativity of the \(L\)-action.

<!-- lean: Formalism.BasicNotions.Idx.TjL -->
**Definition 4 (Integral theta lattice).** For \(\mu\) and \(j\), let \(T_{\mu,j}\) be the \(\mathcal O_L\)-submodule of \(V_{\mu,j}\) spanned by all \(x\in V_{\mu,j}\) such that \(j_{\mu,j}x\in S_{\mu,j}\).

<!-- lean: Formalism.BasicNotions.Idx.TjV -->
**Definition 5 (Rational theta lattice).** Let \(T^{\mathrm{loc}}_{\mu,j}\) be the \(L\)-span of \(T_{\mu,j}\) inside \(V_{\mu,j}\).

<!-- lean: Formalism.BasicNotions.Idx.TjDual -->
**Definition 6 (Dual theta lattice).** Let \(T^\vee_{\mu,j}\) be the \(\mathcal O_L\)-submodule of \(V_{\mu,j}\) consisting of those \(x\in T^{\mathrm{loc}}_{\mu,j}\) such that for every \(a\in T_{\mu,j}\) there exists \(c\in\mathcal O_L\) with
\[
\langle j_{\mu,j}a,j_{\mu,j}x\rangle
=
\mathrm{emb}_L(c).
\]
This is the integral dual of \(T_{\mu,j}\) with respect to the pulled-back Hermitian form.

<!-- lean: Formalism.BasicNotions.Idx.thImg -->
**Definition 7 (Theta image of a submodule).** For a divisor datum \(X\), \(\mu,j\), and an \(\mathcal O_L\)-submodule \(A\subseteq V_{\mu,j}\), let \(\operatorname{thImg}_{X,\mu,j}(A)\) be the \(\mathcal O_L\)-submodule of \(M_j^X\) consisting of all \(y\) for which there exists \(x\in A\) with
\[
J_j(y)=\Theta_{\mu,j}(j_{\mu,j}x).
\]

<!-- lean: Formalism.BasicNotions.Idx.thTj -->
**Definition 8 (Theta image of the theta lattice).** Set
\[
\operatorname{thTj}_{X,\mu,j}
=
\operatorname{thImg}_{X,\mu,j}(T_{\mu,j}).
\]

<!-- lean: Formalism.BasicNotions.Idx.IjIdx -->
**Definition 9 (Image index).** For \(w\in\mathcal P\), define
\[
\mathrm{IjIdx}_{X}(\mu,j,w)
=
\operatorname{lidx}_{\mathfrak p_w}
\bigl(\mathcal L_j^X,\operatorname{thTj}_{X,\mu,j}\bigr).
\]

<!-- lean: Formalism.BasicNotions.Idx.jwIdx -->
**Definition 10 (Dual index).** For \(w\in\mathcal P\), define
\[
\mathrm{jwIdx}(\mu,j,w)
=
\operatorname{lidx}_{\mathfrak p_w}
\bigl(T_{\mu,j},T^\vee_{\mu,j}\bigr).
\]

<!-- lean: Formalism.BasicNotions.IdxDefs -->
**Definition 11 (Index-definition package).** For \(D\) and \(X\), the proposition \(\operatorname{IdxDefs}(D,X)\) asserts that for all \(\mu,j,w\) with \(1\le j\le m\),
\[
\mathrm{Ij}^{\mathrm{row}}(\mu,j,w)=\mathrm{IjIdx}_{X}(\mu,j,w),
\qquad
\mathrm{jw}^{\mathrm{row}}(\mu,j,w)=\mathrm{jwIdx}(\mu,j,w),
\]
where \(\mathrm{Ij}^{\mathrm{row}}\) and \(\mathrm{jw}^{\mathrm{row}}\) are the two integer-valued index functions supplied by the row data of \(D\).

## Rationality, projections, and Gram determinants

<!-- lean: Formalism.BasicNotions.Idx.HermRat -->
**Definition 12 (Rational Hermitian form).** The proposition \(\operatorname{HermRat}(D)\) asserts that for all \(\mu,j\) with \(1\le j\le m\), and all \(x,y\in V_{\mu,j}\), there exists \(c\in L\) such that
\[
\mathrm{emb}_L(c)
=
\langle j_{\mu,j}x,j_{\mu,j}y\rangle.
\]

<!-- lean: Formalism.BasicNotions.Idx.PrRat -->
**Definition 13 (Projection range condition).** The proposition \(\operatorname{PrRat}(D)\) asserts that for all \(\mu,j\) with \(1\le j\le m\), and every \(x\in V_{\mu,j}\), there exists \(y\in V_{\mu,j}\) such that
\[
j_{\mu,j}y
=
e_{\mu,j}\bigl(\operatorname{pr}_{Z_{\mu,j}}(j_{\mu,j}x)\bigr).
\]

<!-- lean: Formalism.BasicNotions.Idx.Z0 -->
**Definition 14 (Spectral subspace).** For \(\mu,j\), let
\[
Z0_{\mu,j}
=
\ker(\Theta_{\mu,j})^\perp
\cap
\operatorname{range}(e_{\mu,j})
\subseteq W_{\mu,j}.
\]

<!-- lean: Formalism.BasicNotions.Idx.ProjectionIsSpectralProjector -->
**Definition 15 (Spectral projection property).** The proposition \(\operatorname{ProjectionIsSpectralProjector}(D)\) asserts that for all \(\mu,j\) with \(1\le j\le m\) and all \(x\in W_{\mu,j}\),
\[
e_{\mu,j}\bigl(\operatorname{pr}_{Z_{\mu,j}}x\bigr)
=
\operatorname{pr}_{Z0_{\mu,j}}x.
\]

<!-- lean: Formalism.BasicNotions.Idx.ThetaBij -->
**Definition 16 (Theta bijection on the spectral subspace).** The proposition \(\operatorname{ThetaBij}(D)\) asserts that for all \(\mu,j\) with \(1\le j\le m\), the restriction
\[
\Theta_{\mu,j}\big|_{Z0_{\mu,j}}
\colon Z0_{\mu,j}\to R_j
\]
is bijective.

<!-- lean: Formalism.BasicNotions.Idx.hLL -->
**Definition 17 (Rational Hermitian pairing).** For \(x,y\in V_{\mu,j}\), define \(h_{\mu,j}(x,y)\in L\) by choosing a solution \(c\) of
\[
\mathrm{emb}_L(c)=\langle j_{\mu,j}x,j_{\mu,j}y\rangle
\]
when one exists, and by setting \(h_{\mu,j}(x,y)=0\) otherwise.

<!-- lean: Formalism.BasicNotions.Idx.hLL_spec -->
**Theorem 18 (Representation of the Hermitian form).** Assume \(\operatorname{HermRat}(D)\). For all \(\mu,j\) with \(1\le j\le m\) and all \(x,y\in V_{\mu,j}\),
\[
\mathrm{emb}_L(h_{\mu,j}(x,y))
=
\langle j_{\mu,j}x,j_{\mu,j}y\rangle.
\]
The hypothesis \(\operatorname{HermRat}(D)\) supplies a solution \(c\), and the definition of \(h_{\mu,j}\) chooses it.

<!-- lean: Formalism.BasicNotions.Idx.gramDet -->
**Definition 19 (Gram determinant).** For \(\mu,j\) and a finite family \(b\colon \mathrm{Fin}(n)\to V_{\mu,j}\), define
\[
\operatorname{gramDet}_{\mu,j}(b)
=
\det\bigl(h_{\mu,j}(b_i,b_k)\bigr)_{i,k}.
\]
This is an element of \(L\).

<!-- lean: Formalism.BasicNotions.Idx.IsLocBasis -->
**Definition 20 (Local basis).** Let \(V\) be an abelian group with both an \(L\)-module and an \(\mathcal O_L\)-module structure. For an \(\mathcal O_L\)-submodule \(A\subseteq V\), a place \(w\), and a family \(b\colon \mathrm{Fin}(n)\to V\), the predicate \(\operatorname{IsLocBasis}(A,w,b)\) means that \(b\) is \(L\)-linearly independent and
\[
\operatorname{loc}_w\bigl(\operatorname{span}_{\mathcal O_L}(b)\bigr)
=
\operatorname{loc}_w(A).
\]

<!-- lean: Formalism.BasicNotions.Idx.FactGram -->
**Definition 21 (Gram determinant index identity).** The proposition \(\operatorname{FactGram}(D)\) asserts: if \(\operatorname{HermRat}(D)\), then for all \(\mu,j,w\) with \(1\le j\le m\), if \(T_{\mu,j}\) is finitely generated, then for every \(n\) and every local basis \(b\colon \mathrm{Fin}(n)\to V_{\mu,j}\) of \(T_{\mu,j}\) at \(w\),
\[
\operatorname{vAdd}_{\mathfrak p_w}\bigl(\operatorname{gramDet}_{\mu,j}(b)\bigr)
=
-\mathrm{jwIdx}(\mu,j,w).
\]

<!-- lean: Formalism.BasicNotions.Idx.FactJwConj -->
**Definition 22 (Conjugate-place invariance).** The proposition \(\operatorname{FactJwConj}(D)\) asserts: if \(\operatorname{HermRat}(D)\), then for all \(\mu,j,w\) with \(1\le j\le m\), if \(T_{\mu,j}\) is finitely generated, then
\[
\mathrm{jwIdx}(\mu,j,\operatorname{conj}(w))
=
\mathrm{jwIdx}(\mu,j,w),
\]
where \(\operatorname{conj}\) is the conjugation on places.

## Descent and theta images

<!-- lean: Formalism.BasicNotions.Idx.ThetaRat -->
**Definition 23 (Theta-rational range condition).** For a divisor datum \(X\), the proposition \(\operatorname{ThetaRat}(X)\) asserts that for all \(\mu,j\) with \(1\le j\le m\) and all \(x\in V_{\mu,j}\), there exists \(y\in M_j^X\) such that
\[
J_j(y)=\Theta_{\mu,j}(j_{\mu,j}x).
\]

<!-- lean: Formalism.BasicNotions.Idx.FullRank -->
**Definition 24 (Full-rank theta lattice).** The proposition \(\operatorname{FullRank}(X)\) asserts that for all \(\mu,j\) with \(1\le j\le m\), the modules \(T_{\mu,j}\) and \(\operatorname{thTj}_{X,\mu,j}\) are finitely generated, and
\[
\operatorname{span}_{L}\bigl(\operatorname{thTj}_{X,\mu,j}\bigr)
=
M_j^X.
\]

<!-- lean: Formalism.BasicNotions.Idx.jM_inj -->
**Theorem 25 (Injectivity of the comparison map).** For every divisor datum \(X\) and every \(j\), the map
\[
J_j\colon M_j^X\to R_j
\]
is injective. The proof uses that \(b_j^X\) is an \(L\)-basis of \(M_j^X\) whose images \(J_j(b_j^X(i))\) are \(\mathbb C\)-linearly independent by the basis property of \(X\). A semilinear map whose basis images are linearly independent is injective.

<!-- lean: Formalism.BasicNotions.Idx.thetaL -->
**Definition 26 (Descended theta map).** Fix \(\mu,j\) and a proof \(h\) of the condition
\[
\forall x\in V_{\mu,j},\ \exists y\in M_j^X,\quad
J_j(y)=\Theta_{\mu,j}(j_{\mu,j}x).
\]
Then \(\theta_{\mu,j,h}\colon V_{\mu,j}\to M_j^X\) is the \(L\)-linear map obtained by descending \(\Theta_{\mu,j}\) along \(j_{\mu,j}\) through the injective map \(J_j\). The descent construction chooses a preimage under \(J_j\) and uses injectivity of \(J_j\) to prove linearity.

<!-- lean: Formalism.BasicNotions.Idx.thetaL_spec -->
**Theorem 27 (Defining property of the descended map).** Under the hypotheses of Definition 26, for every \(x\in V_{\mu,j}\),
\[
J_j(\theta_{\mu,j,h}x)
=
\Theta_{\mu,j}(j_{\mu,j}x).
\]
This is the defining property of the descent construction; injectivity of \(J_j\) is what makes the descended map well-defined and linear.

<!-- lean: Formalism.BasicNotions.Idx.thImg_eq_map -->
**Theorem 28 (Theta image equals image under the descended map).** Under the hypotheses of Definition 26, for every \(\mathcal O_L\)-submodule \(A\subseteq V_{\mu,j}\),
\[
\operatorname{thImg}_{X,\mu,j}(A)
=
(\theta_{\mu,j,h})_*(A),
\]
where the right side views \(\theta_{\mu,j,h}\) as an \(\mathcal O_L\)-linear map by restricting scalars. Indeed, if \(y\in\operatorname{thImg}_{X,\mu,j}(A)\), then \(J_j(y)=\Theta_{\mu,j}(j_{\mu,j}x)=J_j(\theta_{\mu,j,h}x)\) for some \(x\in A\), so injectivity of \(J_j\) gives \(y=\theta_{\mu,j,h}x\). Conversely, every \(x\in A\) gives \(J_j(\theta_{\mu,j,h}x)=\Theta_{\mu,j}(j_{\mu,j}x)\).

<!-- lean: Formalism.BasicNotions.Idx.FactStepBz -->
**Definition 29 (Step comparison identity).** The proposition \(\operatorname{FactStepBz}(X)\) asserts: if \(\operatorname{ThetaRat}(X)\), then for all \(\mu,j,w\) with \(1\le j\le m\), all \(n\), all families
\[
b\colon \mathrm{Fin}(n)\to V_{\mu,j},\qquad
b_0\colon \mathrm{Fin}(n)\to V_{\mu_0,j},
\]
and every matrix \(Z\in M_n(L)\), if

- \(b\) is a local basis of \(T_{\mu,j}\) at \(w\),
- \(b_0\) is a local basis of \(T_{\mu_0,j}\) at \(w\),
- the vectors \(\Theta_{\mu_0,j}(j_{\mu_0,j}b_0(k))\) are \(\mathbb C\)-linearly independent and span \(R_j\),
- the vectors \(\Theta_{\mu,j}(j_{\mu,j}b(i))\) are \(\mathbb C\)-linearly independent,
- and for every \(i\),
\[
\Theta_{\mu,j}(j_{\mu,j}b(i))
=
\sum_k \mathrm{emb}_L(Z_{ki})\cdot
\Theta_{\mu_0,j}(j_{\mu_0,j}b_0(k)),
\]
then
\[
\operatorname{vAdd}_{\mathfrak p_w}(\det Z)
=
\mathrm{IjIdx}_{X}(\mu,j,w)
-
\mathrm{IjIdx}_{X}(\mu_0,j,w).
\]

<!-- lean: Formalism.BasicNotions.bridge_lidx_det -->
**Definition 30 (Bridge identity between relative index and determinant).** Let \(K\) be a number field and let \(V\) be a finite-dimensional \(K\)-vector space equipped with an \(\mathcal O_K\)-module structure compatible with \(K\) by a scalar tower. Let \(\mathfrak p\) be a height-one prime of \(\mathcal O_K\), let \(A,B\subseteq V\) be \(\mathcal O_K\)-submodules, and let \(\gamma\colon V\to V\) be a \(K\)-linear automorphism. The proposition \(\operatorname{bridge\_lidx\_det}\) asserts: if \(A\) is a \(K\)-lattice in \(V\) (meaning \(A\) is finitely generated over \(\mathcal O_K\) and \(\operatorname{span}_K A=V\)), and if
\[
\operatorname{localization}_{2,\mathfrak p}\bigl(\gamma(A)\bigr)
=
\operatorname{localization}_{2,\mathfrak p}(B),
\]
then
\[
\operatorname{lidx}_{\mathfrak p}(A,B)
=
\operatorname{vAdd}_{\mathfrak p}(\det\gamma).
\]

## Degenerate cases

<!-- lean: Formalism.BasicNotions.Idx.IjIdx_of_subsingleton -->
**Theorem 31 (Image index in a zero space).** If \(M_j^X\) is a subsingleton, then for every \(\mu,j,w\),
\[
\mathrm{IjIdx}_{X}(\mu,j,w)=0.
\]
Indeed, the lattice \(\mathcal L_j^X\) and the theta lattice \(\operatorname{thTj}_{X,\mu,j}\) are both the zero submodule of a subsingleton space, hence equal, and the relative index of a lattice with itself is zero.

<!-- lean: Formalism.BasicNotions.Idx.jwIdx_of_subsingleton -->
**Theorem 32 (Dual index in a zero space).** If \(V_{\mu,j}\) is a subsingleton, then for every \(w\),
\[
\mathrm{jwIdx}(\mu,j,w)=0.
\]
Indeed, \(T_{\mu,j}\) and \(T^\vee_{\mu,j}\) are both the zero submodule, so their relative index is zero.

## Twisted forms and local comparison data

The ambient twisted-form data of \(D\) provide a set \(\mathrm{Tw}\) of twist indices, a finite group \(G_{0g}\), and a subgroup \(U_G\le G_{0g}\). For each twist index \(i\in\mathrm{Tw}\), natural number \(j\), and sign \(\varepsilon\in\mathrm{Bool}\), they supply a discrete valuation ring \(O_i\) with fraction field \(F_i=\operatorname{Frac}(O_i)\), an \(F_i\)-vector space \(Fm_{i,j,\varepsilon}\) equipped with a group action
\[
\rho_{i,j,\varepsilon}\colon G_{0g}\longrightarrow \operatorname{GL}_{F_i}(Fm_{i,j,\varepsilon}),
\]
a central idempotent \(e^{\mathrm{alg}}_{i,\varepsilon}\) in the group algebra \(F_i[G_{0g}]\), a character \(\chi_{i,\varepsilon}\colon U_G\to F_i^\times\), and an \(O_i\)-submodule (the integral support lattice)
\[
B^{\mathrm{sup}}_{i,j,\varepsilon}\subseteq Fm_{i,j,\varepsilon}.
\]

<!-- lean: Formalism.BasicNotions.NForms.eG -->
**Definition 33 (Idempotent endomorphism of the representation space).** The endomorphism
\[
eG_{i,j,\varepsilon}\in \operatorname{End}_{F_i}(Fm_{i,j,\varepsilon})
\]
is the image of the central idempotent \(e^{\mathrm{alg}}_{i,\varepsilon}\in F_i[G_{0g}]\) under the \(F_i\)-algebra homomorphism \(F_i[G_{0g}]\to \operatorname{End}_{F_i}(Fm_{i,j,\varepsilon})\) induced by the representation \(\rho_{i,j,\varepsilon}\).

<!-- lean: Formalism.BasicNotions.NForms.Fm0 -->
**Definition 34 (Isotypic \(U_G\)-fixed subspace).** Define
\[
Fm0_{i,j,\varepsilon}
=
\bigcap_{u\in U_G}
\ker\Bigl(
\rho_{i,j,\varepsilon}(u)
-
\chi_{i,\varepsilon}(u)\cdot \mathrm{id}
\Bigr)
\subseteq Fm_{i,j,\varepsilon}.
\]
Thus \(Fm0_{i,j,\varepsilon}\) is the part of the representation on which \(U_G\) acts through the character \(\chi_{i,\varepsilon}\).

<!-- lean: Formalism.BasicNotions.NForms.V0 -->
**Definition 35 (Image of the isotypic subspace).** Let
\[
V0_{i,j,\varepsilon}
=
eG_{i,j,\varepsilon}\bigl(Fm0_{i,j,\varepsilon}\bigr)
\subseteq Fm_{i,j,\varepsilon}.
\]

<!-- lean: Formalism.BasicNotions.NForms.IsLatIn -->
**Definition 36 (Relative lattice in a submodule).** Let \(R\) be a commutative ring, \(W\) an \(R\)-module, and \(M,V\subseteq W\) submodules. The predicate \(\operatorname{IsLatIn}(M,V)\) means:

- \(M\) is finitely generated;
- \(M\subseteq V\);
- for every \(x\in V\), there exists a nonzero \(c\in R\) such that \(c x\in M\).

Thus \(M\) is a lattice in \(V\).

A local choice datum \(c\) for \(D\) assigns to each place \(w\in\mathcal P\) a twist index \(i_w\in\mathrm{Tw}\), a sign \(\varepsilon_w\in\mathrm{Bool}\), a level \(k'_w\in\mathbb N\), a finite set \(Q_w\) of places of the host field, a character \(\psi'_w\) on the ray class group at \((i_w,Q_w)\) valued in the units of the ring \(O_{k',w}\) at \((i_w,k'_w)\), a discrete valuation ring \(O_{e,w}\) finite and local over \(O_{k',w}\) with fraction field \(F_w=\operatorname{Frac}(O_{e,w})\), and a field embedding \(\mathrm{embW}_w\colon L\to F_w\). Writing \(\mathrm{art}_{i_w}(Q_w)\) for the global Artin homomorphism from the absolute Galois group of the host field to the ray class group at \((i_w,Q_w)\), let \(M_w\) be the \(O_{k',w}\)-module supplied by the twisted-form data at \((i_w,j,\varepsilon_w,k'_w,Q_w,\psi'_w\circ\mathrm{art}_{i_w}(Q_w))\), let \(N_w=Fm_{i_w,j,\varepsilon_w}\), and let
\[
\mathrm{thP}_{w,j}\colon M_w\longrightarrow O_{k',w}\otimes_{O_{i_w}}N_w
\]
be the corresponding \(O_{k',w}\)-linear theta map. For each place \(w\in\mathcal P\) and natural number \(j\), the choice datum \(c\) also supplies an \(\mathrm{embW}_w\)-semilinear comparison map
\[
e^{\mathrm{Mt}}_{c,w,j}\colon V_{\mu^{\mathrm{tw}}_w,j}\longrightarrow F_w\otimes_{O_{k',w}}M_w.
\]

<!-- lean: Formalism.BasicNotions.NChoice.thPe -->
**Definition 37 (Twisted base-change theta map).** The map
\[
\mathrm{thPe}_{c,w,j}
\colon
F_w\otimes_{O_{k',w}}M_w
\longrightarrow
F_w\otimes_{O_{i_w}}N_w
\]
is the composite obtained in two steps: first extend scalars on \(\mathrm{thP}_{w,j}\) from \(O_{k',w}\) to \(F_w\), producing a map
\[
F_w\otimes_{O_{k',w}}M_w
\longrightarrow
F_w\otimes_{O_{k',w}}\bigl(O_{k',w}\otimes_{O_{i_w}}N_w\bigr),
\]
and then apply the canonical cancellation of the common \(O_{k',w}\)-factor to identify the target with \(F_w\otimes_{O_{i_w}}N_w\).

<!-- lean: Formalism.BasicNotions.NChoice.toFracE -->
**Definition 38 (Localization on the first tensor factor).** The map
\[
\operatorname{toFracE}_{c,w,j}
\colon
O_{e,w}\otimes_{O_{i_w}}N_w
\longrightarrow
F_w\otimes_{O_{i_w}}N_w
\]
is induced by the inclusion \(O_{e,w}\hookrightarrow F_w\) applied to the left tensor factor, keeping the \(N_w\)-factor fixed.

<!-- lean: Formalism.BasicNotions.NChoice.thPe_one -->
**Theorem 39 (Value on a pure tensor).** Let \(\alpha_{k',w}\colon O_{k',w}\to F_w\) be the structure homomorphism. For every \(m\in M_w\),
\[
\mathrm{thPe}_{c,w,j}(1\otimes m)
=
\bigl(\alpha_{k',w}\otimes_{O_{i_w}} \mathrm{id}_{N_w}\bigr)
\bigl(\mathrm{thP}_{w,j}(m)\bigr).
\]
In words, \(\mathrm{thPe}_{c,w,j}(1\otimes m)\) is obtained from \(\mathrm{thP}_{w,j}(m)\) by applying \(\alpha_{k',w}\colon O_{k',w}\to F_w\) to the first tensor factor. The proof unfolds the two-step definition, uses the cancellation formula on pure tensors, and extends by additivity over tensor sums.

<!-- lean: Formalism.BasicNotions.NMj -->
**Definition 40 (Local comparison data).** A local comparison datum \(\Xi\) for \((D,X,c)\) consists of additive maps
\[
\Xi_{w,j}\colon M_j^X
\longrightarrow
O_{e,w}\otimes_{O_{i_w}}N_w
\]
for every place \(w\in\mathcal P\) and natural number \(j\), subject to the following conditions.

1. Equivariance: if \(a\in L\), \(r\in O_{e,w}\), and \(\mathrm{embW}_w(a)\) equals the image of \(r\) under the inclusion \(O_{e,w}\hookrightarrow F_w\), then
   \[
   \Xi_{w,j}(a\cdot x)=r\cdot \Xi_{w,j}(x)
   \]
   for all \(x\in M_j^X\).

2. Linear independence: if \(\mu_w\ne\mu_0\) and \(1\le j\le m\), then the images
   \[
   \Xi_{w,j}\bigl(b_j^X(a)\bigr)
   \]
   are linearly independent over \(O_{e,w}\).

3. Lattice condition: under the same hypotheses, the \(O_{e,w}\)-span of \(\Xi_{w,j}(\mathcal L_j^X)\) is a lattice in the base change to \(O_{e,w}\) of \(V0_{i_w,j,\varepsilon_w}\), viewed as an \(O_{i_w}\)-submodule.

4. Theta compatibility: under the same hypotheses, for every
   \(x\in T^{\mathrm{loc}}_{\mu^{\mathrm{tw}}_w,j}\) and every \(y\in M_j^X\) satisfying
   \[
   J_j(y)=\Theta_{\mu^{\mathrm{tw}}_w,j}\bigl(j_{\mu^{\mathrm{tw}}_w,j}x\bigr),
   \]
   one has
   \[
   \operatorname{toFracE}_{c,w,j}\bigl(\Xi_{w,j}(y)\bigr)
   =
   \mathrm{thPe}_{c,w,j}\bigl(e^{\mathrm{Mt}}_{c,w,j}(x)\bigr).
   \]

<!-- lean: Formalism.BasicNotions.NMj.SupTie -->
**Definition 41 (Support tie).** For a local comparison datum \(\Xi\), the proposition \(\operatorname{SupTie}(\Xi)\) asserts that for all \(w,j\) with \(\mu_w\ne\mu_0\) and \(1\le j\le m\),
\[
\operatorname{span}_{O_{e,w}}\bigl(\Xi_{w,j}(\mathcal L_j^X)\bigr)
=
\left(
B^{\mathrm{sup}}_{i_w,j,\varepsilon_w}
\cap
V0_{i_w,j,\varepsilon_w}\big|_{O_{i_w}}
\right)
\otimes_{O_{i_w}}O_{e,w}.
\]
Here \(V0_{i_w,j,\varepsilon_w}\big|_{O_{i_w}}\) denotes \(V0_{i_w,j,\varepsilon_w}\) viewed as an \(O_{i_w}\)-submodule.

<!-- lean: Formalism.BasicNotions.NCutCompat -->
**Definition 42 (Cut compatibility).** For a local choice datum \(c\), the proposition \(\operatorname{NCutCompat}(D,c)\) asserts that for all \(w,j\) with \(\mu_w\ne\mu_0\) and \(1\le j\le m\), and all \(x,x'\in V_{\mu^{\mathrm{tw}}_w,j}\), if
\[
j_{\mu^{\mathrm{tw}}_w,j}x'
=
e_{\mu^{\mathrm{tw}}_w,j}\bigl(
\operatorname{pr}_{Z_{\mu^{\mathrm{tw}}_w,j}}
(j_{\mu^{\mathrm{tw}}_w,j}x)
\bigr),
\]
then
\[
\mathrm{thPe}_{c,w,j}\bigl(e^{\mathrm{Mt}}_{c,w,j}(x')\bigr)
=
\bigl(\operatorname{baseChange}_{F_w}
(eG_{i_w,j,\varepsilon_w}\big|_{O_{i_w}})\bigr)
\bigl(
\mathrm{thPe}_{c,w,j}(e^{\mathrm{Mt}}_{c,w,j}(x))
\bigr).
\]
The endomorphism \(eG_{i_w,j,\varepsilon_w}\) is first viewed as an \(O_{i_w}\)-linear endomorphism by restricting scalars, then extended to \(F_w\).
