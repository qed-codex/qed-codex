---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PlaceSplit.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a place-by-place decomposition for the real span of a realized \(\mathcal O_K\)-submodule of a finite-dimensional vector space over a totally complex number field. Throughout, \(K\) is a totally complex number field with ring of integers \(\mathcal O_K\), and \(V\) is a finite-dimensional \(K\)-vector space which is also an \(\mathcal O_K\)-module, with the \(\mathcal O_K\)-action compatible with the \(K\)-action. The main theorem is the place decomposition theorem: if the matrix \(X(v)\) at each infinite place \(v\) is invertible, then for every finitely generated \(\mathcal O_K\)-submodule \(N\subseteq V\), the real span \(S\) of the realized image of \(N\) splits as the sum over infinite places of its intersections with the corresponding place parts, and each place piece has real dimension \(2\operatorname{rk}_K(N)\). The central ingredients are the density of the images of an integral basis under the infinite embeddings, an injective embedding of each place slice into the ambient Euclidean space, and coordinate computations for the realization map.

Fix a \(\mathbb Z\)-basis \((\beta_k)_{k\in I_K}\) of \(\mathcal O_K\), where \(I_K\) is the corresponding finite index set. For an infinite place \(u\) of \(K\), write \(u(\alpha)\in\mathbb C\) for the image of \(\alpha\in K\) under the chosen embedding at \(u\). Let \((b_i)_{i\in\iota}\) be a chosen \(K\)-basis of \(V\), where \(\iota\) is a finite index set. For \(x=\sum_i \xi_i(x)b_i\), define the complex coordinate vector
\[
\xi_u(x)=\bigl(u(\xi_i(x))\bigr)_{i\in\iota}\in\mathbb C^\iota .
\]
For a family of complex matrices \(X(u)\in M_\iota(\mathbb C)\), define
\[
F_u(x)=X(u)^{-1}\xi_u(x)\in\mathbb C^\iota .
\]
In the main rank results \(X(u)\) is required to be invertible, so \(X(u)^{-1}\) is an actual inverse matrix.

Let
\[
E_K=\mathbb R^{\operatorname{Pl}(K)\times\iota\times\{0,1\}},
\]
where \(\operatorname{Pl}(K)\) is the set of infinite places of \(K\). The realization map \(\mathcal R:V\to E_K\) is defined by
\[
\mathcal R(x)(u,i,0)=\Re F_u(x)_i,\qquad
\mathcal R(x)(u,i,1)=\Im F_u(x)_i.
\]
For an \(\mathcal O_K\)-submodule \(N\subseteq V\), set
\[
Z(N)=\{\mathcal R(x):x\in N\}\subseteq E_K,
\qquad
S=\operatorname{span}_{\mathbb R}Z(N).
\]
Finally, define the \(K\)-rank of \(N\) by
\[
r_K(N)=\dim_K(KN),
\]
where \(KN\) is the \(K\)-linear span of \(N\) inside \(V\).

<!-- lean: Formalism.HN.PlaceDecomposition.dense_comb -->
**Lemma 1 (Density of integral-basis embeddings).** For every function \(t:\operatorname{Pl}(K)\to\mathbb C\), there exist real numbers \(\lambda_k\), indexed by the chosen integral basis \((\beta_k)\), such that for every infinite place \(u\),
\[
\sum_k \lambda_k\,u(\beta_k)=t(u).
\]
In particular, arbitrary complex values at all infinite places can be represented by real linear combinations of the embedded integral basis.

*Proof.* In the mixed space of \(K\), choose the point whose complex coordinate at each place \(u\) is \(t(u)\). Since \(K\) is totally complex, there are no real places to impose additional real-coordinate constraints. The chosen integral basis is a real lattice basis of the mixed space, so this point has a real expansion in that basis. The coefficients of that expansion are the desired \(\lambda_k\), and reading the expansion at the place \(u\) gives the displayed identity. The total-complexity hypothesis is used exactly here, to identify all infinite places as complex places. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.realize_apply -->
**Lemma 2 (Coordinate formula for realization).** For any number field \(K\) (not necessarily totally complex), any finite-dimensional \(K\)-vector space \(V\) with basis \((b_i)_{i\in\iota}\) (no \(\mathcal O_K\)-module structure required), any family of matrices \(X(u)\in M_\iota(\mathbb C)\), every \(x\in V\), and every coordinate \(q=(u,i,s)\in \operatorname{Pl}(K)\times\iota\times\{0,1\}\),
\[
\mathcal R(x)(q)=
\begin{cases}
\Re F_u(x)_i, & s=0,\\
\Im F_u(x)_i, & s=1.
\end{cases}
\]
*Proof.* This is the definition of \(\mathcal R\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.fcoord_smul -->
**Lemma 3 (\(K\)-linearity of the complex coordinates).** For any number field \(K\) (not necessarily totally complex), any finite-dimensional \(K\)-vector space \(V\) with basis \((b_i)_{i\in\iota}\) (no \(\mathcal O_K\)-module structure required), any family of matrices \(X(u)\in M_\iota(\mathbb C)\), any infinite place \(v\), every \(\kappa\in K\), and every \(x\in V\),
\[
F_v(\kappa x)=v(\kappa)F_v(x).
\]
*Proof.* The coordinate vector \(\xi_v\) is \(K\)-linear with respect to the embedding \(v\), because the coordinates of \(x\) in the basis \((b_i)\) are \(K\)-linear and the embedding is multiplicative. Multiplication by the fixed matrix \(X(v)^{-1}\) commutes with scalar multiplication, so the formula follows. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.li_map -->
**Lemma 4 (Linear independence after a field homomorphism).** Let \(\sigma:K\to L\) be a homomorphism of fields, let \(n,m\) be finite index sets, and let \(\mu_{k,i}\in K\) for \(k\in n\), \(i\in m\). If the vectors \((\mu_{k,i})_{i\in m}\) are \(K\)-linearly independent as \(k\) varies, then the vectors \((\sigma(\mu_{k,i}))_{i\in m}\) are \(L\)-linearly independent.

*Proof.* Since \(K\) and \(L\) are fields, \(\sigma\) is injective. A \(K\)-linear left inverse to the coefficient map is carried by \(\sigma\) to an \(L\)-linear left inverse for the image family; hence the image family is \(L\)-linearly independent. \(\square\)

For a finite set \(P\) with decidable equality and a finite index set \(\iota\), write
\[
E_{P,\iota}=\mathbb R^{P\times\iota\times\{0,1\}}.
\]
For a fixed \(v\in P\), the place part \(M_v\subseteq E_{P,\iota}\) consists of all \(w\) such that \(w(u,i,s)=0\) whenever \(u\ne v\).

<!-- lean: Formalism.HN.PlaceDecomposition.prj -->
**Definition 5 (Place projection).** For a finite set \(P\) with decidable equality, a finite index set \(\iota\), and \(v\in P\), define the real linear map
\[
J_v:E_{P,\iota}\to E_{P,\iota}
\]
by
\[
(J_v w)(u,i,s)=
\begin{cases}
w(u,i,s), & u=v,\\
0, & u\ne v.
\end{cases}
\]
Thus \(J_v\) keeps the \(v\)-slice and kills all other place slices.

<!-- lean: Formalism.HN.PlaceDecomposition.psi -->
**Definition 6 (Place embedding).** For a finite set \(P\) with decidable equality, a finite index set \(\iota\), and a fixed \(v\in P\), define the real linear map
\[
\Psi_v:\mathbb C^\iota\to E_{P,\iota}
\]
by
\[
(\Psi_v z)(v,i,0)=\Re z_i,\qquad
(\Psi_v z)(v,i,1)=\Im z_i,
\]
and \((\Psi_v z)(u,i,s)=0\) whenever \(u\ne v\).

<!-- lean: Formalism.HN.PlaceDecomposition.prj_apply -->
**Lemma 7 (Coordinate formula for the projection).** For finite \(P\) with decidable equality and finite \(\iota\), every \(w\in E_{P,\iota}\), every \(v\in P\), and every coordinate \((u,i,s)\),
\[
(J_v w)(u,i,s)=
\begin{cases}
w(u,i,s), & u=v,\\
0, & u\ne v.
\end{cases}
\]
*Proof.* This is Definition 5. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.psi_apply -->
**Lemma 8 (Coordinate formula for the place embedding).** For finite \(P\) with decidable equality and finite \(\iota\), every \(z\in\mathbb C^\iota\), every \(v\in P\), and every coordinate \((u,i,s)\),
\[
(\Psi_v z)(u,i,0)=
\begin{cases}
\Re z_i, & u=v,\\
0, & u\ne v,
\end{cases}
\qquad
(\Psi_v z)(u,i,1)=
\begin{cases}
\Im z_i, & u=v,\\
0, & u\ne v.
\end{cases}
\]
*Proof.* This is Definition 6. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.psi_injective -->
**Lemma 9 (Injectivity of the place embedding).** For finite \(P\) with decidable equality and finite \(\iota\), the map \(\Psi_v:\mathbb C^\iota\to E_{P,\iota}\) is injective.

*Proof.* If \(\Psi_v z=\Psi_v z'\), compare the coordinates at \((v,i,0)\) and \((v,i,1)\). Lemma 8 gives \(\Re z_i=\Re z'_i\) and \(\Im z_i=\Im z'_i\) for every \(i\). Hence \(z_i=z'_i\) for all \(i\), so \(z=z'\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.mem_placePart -->
**Lemma 10 (Membership in a place part).** For finite \(P\) with decidable equality and finite \(\iota\), an element \(w\in E_{P,\iota}\) lies in \(M_v\) if and only if
\[
w(u,i,s)=0
\]
for every coordinate \((u,i,s)\) with \(u\ne v\).

*Proof.* This is exactly the definition of \(M_v\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.prj_mem -->
**Lemma 11 (The projection lands in its place part).** For finite \(P\) with decidable equality and finite \(\iota\), every \(w\in E_{P,\iota}\) satisfies \(J_v w\in M_v\).

*Proof.* If \(u\ne v\), Lemma 7 gives \((J_v w)(u,i,s)=0\). Hence \(J_v w\) vanishes outside the \(v\)-slice, so it lies in \(M_v\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.prj_of_mem -->
**Lemma 12 (Projection fixes its place part).** If \(w\in M_v\), then \(J_v w=w\).

*Proof.* For \(u=v\), Lemma 7 gives equality of coordinates. For \(u\ne v\), both \(w(u,i,s)\) and \((J_v w)(u,i,s)\) are zero by Lemma 10 and Lemma 7. Thus all coordinates agree. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.sum_prj -->
**Lemma 13 (Sum of place projections).** For finite \(P\) with decidable equality and finite \(\iota\), every \(w\in E_{P,\iota}\) satisfies
\[
\sum_{v\in P} J_v w=w.
\]
*Proof.* Compare coordinates at a fixed place \(u\). In the sum, every term \(J_v w\) with \(v\ne u\) has zero \(u\)-coordinate by Lemma 7, while the term \(J_u w\) has coordinate \(w(u,i,s)\). Hence the total \(u\)-coordinate is \(w(u,i,s)\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.fcoord_osmul -->
**Lemma 14 (Integral scalar action).** Assume \(K\) is totally complex, \(V\) is a \(K\)-vector space and an \(\mathcal O_K\)-module, and the \(\mathcal O_K\)-action is compatible with the \(K\)-action. For \(a\in\mathcal O_K\) and \(x\in V\),
\[
F_v(a x)=v(a)F_v(x),
\]
where \(a\) is viewed in \(K\) under the embedding.

*Proof.* Compatibility of the \(\mathcal O_K\)-module and \(K\)-vector-space structures identifies \(a x\) with \((a:K)x\). Apply Lemma 3 with \(\kappa=a\in K\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.fcoord_lincomb -->
**Lemma 15 (Linear combinations of complex coordinates).** Assume \(K\) is totally complex. For a finite index set \(n\), coefficients \(\gamma_k\in K\), and vectors \(y_k\in V\),
\[
F_v\!\left(\sum_{k\in n}\gamma_k y_k\right)
=
\sum_{k\in n} v(\gamma_k)F_v(y_k).
\]
*Proof.* The map \(F_v\) is additive and \(K\)-homogeneous by Lemma 3, so it respects finite \(K\)-linear combinations. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.realize_mem -->
**Lemma 16 (Realized elements lie in the realized span).** Assume \(K\) is totally complex. If \(x\in N\), then
\[
\mathcal R(x)\in S=\operatorname{span}_{\mathbb R}Z(N).
\]
*Proof.* By definition \(Z(N)\) contains \(\mathcal R(x)\) whenever \(x\in N\). Hence \(\mathcal R(x)\) is one of the spanning vectors of \(S\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.re_comb -->
**Lemma 17 (Real parts of real combinations).** For a finite index set \(\kappa\), real numbers \(\alpha_k\), complex numbers \(\zeta_k\), and \(f\in\mathbb C\),
\[
\sum_{k\in\kappa}\alpha_k\Re(\zeta_k f)
=
\Re\!\left(\left(\sum_{k\in\kappa}\alpha_k\zeta_k\right)f\right).
\]
*Proof.* The numbers \(\alpha_k\) are real, so \(\Re(\alpha_k\zeta_k f)=\alpha_k\Re(\zeta_k f)\). Summing and using linearity of the real part gives the identity. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.im_comb -->
**Lemma 18 (Imaginary parts of real combinations).** For a finite index set \(\kappa\), real numbers \(\alpha_k\), complex numbers \(\zeta_k\), and \(f\in\mathbb C\),
\[
\sum_{k\in\kappa}\alpha_k\Im(\zeta_k f)
=
\Im\!\left(\left(\sum_{k\in\kappa}\alpha_k\zeta_k\right)f\right).
\]
*Proof.* The same argument as Lemma 17 applies, using linearity of the imaginary part and reality of the \(\alpha_k\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.prj_realize -->
**Lemma 19 (Projection of a realization).** Assume \(K\) is totally complex. For every \(x\in V\),
\[
J_v\mathcal R(x)=\Psi_v F_v(x).
\]
*Proof.* Compare coordinates. At a coordinate with place \(v\), Lemma 7 and Lemma 2 give the real or imaginary part of \(F_v(x)_i\), which is exactly the corresponding coordinate of \(\Psi_v F_v(x)\) by Lemma 8. At a place \(u\ne v\), both sides are zero. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.prj_realize_comb -->
**Lemma 20 (Projection as a real combination of integral multiples).** Assume \(K\) is totally complex. Let \((\rho_k)_{k\in I_K}\) be real numbers such that for every infinite place \(u\),
\[
\sum_{k\in I_K}\rho_k\,u(\beta_k)=\delta_{u,v},
\]
where \(\delta_{u,v}=1\) if \(u=v\) and \(0\) otherwise. Then for every \(x\in V\),
\[
J_v\mathcal R(x)=\sum_{k\in I_K}\rho_k\,\mathcal R(\beta_k x).
\]
*Proof.* Compare a coordinate \((u,i,s)\). By Lemma 14,
\[
F_u(\beta_k x)=u(\beta_k)F_u(x).
\]
Thus the \(i\)-th complex coordinate of the right-hand side is
\[
\sum_k \rho_k\,u(\beta_k)F_u(x)_i
=
\delta_{u,v}F_u(x)_i.
\]
Taking real parts when \(s=0\) uses Lemma 17, and taking imaginary parts when \(s=1\) uses Lemma 18. The resulting coordinate is zero when \(u\ne v\), and equals the corresponding real or imaginary part of \(F_v(x)_i\) when \(u=v\). This is exactly the coordinate of \(J_v\mathcal R(x)\) by Lemmas 2 and 7. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.prj_mem_span -->
**Lemma 21 (Projection invariance of the realized span).** Assume \(K\) is totally complex, let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule, and let \(S=\operatorname{span}_{\mathbb R}Z(N)\). If \(w\in S\), then \(J_v w\in S\).

*Proof.* Since \(S\) is the real span of \(Z(N)\) and \(J_v\) is real linear, it suffices to check the generators \(\mathcal R(x)\) with \(x\in N\). By Lemma 1, choose real numbers \(\rho_k\) satisfying the Kronecker-delta condition of Lemma 20. Then
\[
J_v\mathcal R(x)=\sum_k \rho_k\,\mathcal R(\beta_k x).
\]
Because \(N\) is an \(\mathcal O_K\)-submodule, \(\beta_k x\in N\) for every \(k\). Hence each \(\mathcal R(\beta_k x)\) lies in \(Z(N)\subseteq S\), and the finite real linear combination also lies in \(S\). Linearity of \(J_v\) then gives \(J_v w\in S\) for every \(w\in S\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.split_eq -->
**Lemma 22 (Place decomposition of the realized span).** Assume \(K\) is totally complex, let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule, and let \(S=\operatorname{span}_{\mathbb R}Z(N)\). Then
\[
S=\sum_{v\in\operatorname{Pl}(K)} (S\cap M_v).
\]
Equivalently, \(S\) is the supremum of the subspaces \(S\cap M_v\).

*Proof.* Each \(S\cap M_v\) is contained in \(S\), so the right-hand side is contained in \(S\). Conversely, let \(w\in S\). By Lemma 13,
\[
w=\sum_{v\in\operatorname{Pl}(K)} J_v w.
\]
For each \(v\), Lemma 21 gives \(J_v w\in S\), while Lemma 11 gives \(J_v w\in M_v\). Hence \(J_v w\in S\cap M_v\). Thus \(w\) is a sum of elements from the subspaces \(S\cap M_v\), proving the reverse inclusion. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.span_real_eq_complex -->
**Lemma 23 (The real span at one place is already complex).** Assume \(K\) is totally complex. Let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule and let \(v\) be an infinite place. Set
\[
W_v=\operatorname{span}_{\mathbb R}\{F_v(x):x\in N\}\subseteq\mathbb C^\iota.
\]
Then
\[
\operatorname{Res}_{\mathbb R}\!\left(\operatorname{span}_{\mathbb C}\{F_v(x):x\in N\}\right)
=
W_v,
\]
where \(\operatorname{Res}_{\mathbb R}\) denotes restriction of scalars from \(\mathbb C\) to \(\mathbb R\). In other words, \(W_v\) is closed under multiplication by arbitrary complex scalars.

*Proof.* Clearly \(W_v\) is contained in the real restriction of the complex span. It remains to show that \(W_v\) is closed under complex scalar multiplication. Let \(z\in\mathbb C\). By Lemma 1, choose real numbers \(\lambda_k\) such that for every infinite place \(u\),
\[
\sum_k \lambda_k\,u(\beta_k)=z.
\]
For a generator \(F_v(x)\) with \(x\in N\), Lemma 14 gives
\[
v(\beta_k)F_v(x)=F_v(\beta_k x),
\]
and \(\beta_k x\in N\) because \(N\) is an \(\mathcal O_K\)-submodule. Therefore
\[
zF_v(x)=\sum_k \lambda_k\,v(\beta_k)F_v(x)
=\sum_k \lambda_k\,F_v(\beta_k x)\in W_v.
\]
By real linearity, every element of \(W_v\) is stable under multiplication by \(z\). Hence \(W_v\) is a complex subspace, so it equals the real restriction of its complex span. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.finrank_span_complex -->
**Lemma 24 (Complex rank of a single place).** Assume \(K\) is totally complex and \(\det X(u)\ne 0\) for every infinite place \(u\). Let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule and let \(v\) be an infinite place. Then
\[
\dim_{\mathbb C}\operatorname{span}_{\mathbb C}\{F_v(x):x\in N\}=r_K(N).
\]
*Proof.* The map \(F_v\) is the composition of \(\xi_v\) followed by multiplication by \(X(v)^{-1}\). Since \(X(v)^{-1}\) is invertible, this composition preserves complex spans and complex dimensions:
\[
\dim_{\mathbb C}\operatorname{span}_{\mathbb C}F_v(N)
=
\dim_{\mathbb C}\operatorname{span}_{\mathbb C}\xi_v(N).
\]
Choose a \(K\)-basis \(\eta_j\) of \(KN\) contained in \(N\). After identifying \(V\) with \(K^\iota\) via the basis \((b_i)\), the coordinate vectors of the \(\eta_j\) are \(K\)-linearly independent. Applying the field embedding \(v\) and Lemma 4 shows that the vectors \(\xi_v(\eta_j)\) are \(\mathbb C\)-linearly independent. Since the \(\eta_j\) span \(KN\) over \(K\), the \(\mathbb C\)-span of the \(\xi_v(\eta_j)\) equals the \(\mathbb C\)-span of \(\xi_v(N)\). Therefore the complex dimension is the cardinality of a \(K\)-basis of \(KN\), namely \(r_K(N)\). Invertibility of \(X(v)\) is used precisely to identify the spans of \(F_v(N)\) and \(\xi_v(N)\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.finrank_real_span -->
**Lemma 25 (Real rank of a single place).** Assume \(K\) is totally complex and \(\det X(u)\ne 0\) for every infinite place \(u\). Let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule and let \(v\) be an infinite place. Then
\[
\dim_{\mathbb R}\operatorname{span}_{\mathbb R}\{F_v(x):x\in N\}=2r_K(N).
\]
*Proof.* By Lemma 23, the real span is the real restriction of the complex span. A complex vector space of dimension \(d\) has real dimension \(2d\). Applying Lemma 24 gives the formula. \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.piece_eq_map -->
**Lemma 26 (Identification of a place piece).** Assume \(K\) is totally complex. Let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule, let \(v\) be an infinite place, and let
\[
W_v=\operatorname{span}_{\mathbb R}\{F_v(x):x\in N\}.
\]
Then
\[
S\cap M_v=\Psi_v(W_v).
\]
*Proof.* For the inclusion \(S\cap M_v\subseteq \Psi_v(W_v)\), take \(w\in S\cap M_v\). Since \(w\in M_v\), Lemma 12 gives \(w=J_v w\). On generators \(\mathcal R(x)\) with \(x\in N\), Lemma 19 gives
\[
J_v\mathcal R(x)=\Psi_v F_v(x)\in \Psi_v(W_v).
\]
By linearity of \(J_v\), the whole span \(S\) is mapped by \(J_v\) into \(\Psi_v(W_v)\). Hence \(w=J_v w\in\Psi_v(W_v)\).

Conversely, let \(w\in W_v\). It suffices to check generators \(w=F_v(x)\) with \(x\in N\), because both sides are real subspaces. By Lemma 19,
\[
\Psi_v F_v(x)=J_v\mathcal R(x).
\]
Since \(x\in N\), Lemma 16 gives \(\mathcal R(x)\in S\); applying Lemma 21 yields \(J_v\mathcal R(x)\in S\). Lemma 11 gives \(J_v\mathcal R(x)\in M_v\). Hence \(\Psi_v F_v(x)\in S\cap M_v\). Extending by real linearity gives \(\Psi_v(W_v)\subseteq S\cap M_v\). \(\square\)

<!-- lean: Formalism.HN.PlaceDecomposition.finrank_piece -->
**Lemma 27 (Dimension of a place piece).** Assume \(K\) is totally complex and \(\det X(u)\ne 0\) for every infinite place \(u\). Let \(N\subseteq V\) be an \(\mathcal O_K\)-submodule and let \(v\) be an infinite place. Then
\[
\dim_{\mathbb R}(S\cap M_v)=2r_K(N).
\]
*Proof.* By Lemma 26, \(S\cap M_v=\Psi_v(W_v)\). The map \(\Psi_v\) is injective by Lemma 9, so it preserves real dimensions. Thus
\[
\dim_{\mathbb R}(S\cap M_v)=\dim_{\mathbb R}W_v.
\]
Lemma 25 gives \(\dim_{\mathbb R}W_v=2r_K(N)\). \(\square\)

<!-- lean: Formalism.HN.place_decomposition -->
**Theorem 28 (Place decomposition theorem).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(V\) be a \(K\)-vector space which is also an \(\mathcal O_K\)-module, with the \(\mathcal O_K\)-action compatible with the \(K\)-action. Let \(\iota\) be a finite index set, let \((b_i)_{i\in\iota}\) be a \(K\)-basis of \(V\), and let \(X(v)\in M_\iota(\mathbb C)\) be a complex matrix for every infinite place \(v\), with \(\det X(v)\ne 0\) for all \(v\). Let \(N\subseteq V\) be a finitely generated \(\mathcal O_K\)-submodule. Set
\[
S=\operatorname{span}_{\mathbb R}Z(N).
\]
Then
\[
S=\sum_{v\in\operatorname{Pl}(K)} (S\cap M_v),
\]
and for every infinite place \(v\),
\[
\dim_{\mathbb R}(S\cap M_v)=2r_K(N).
\]
*Proof.* The decomposition of \(S\) is Lemma 22. The dimension formula for each place piece is Lemma 27. \(\square\)
