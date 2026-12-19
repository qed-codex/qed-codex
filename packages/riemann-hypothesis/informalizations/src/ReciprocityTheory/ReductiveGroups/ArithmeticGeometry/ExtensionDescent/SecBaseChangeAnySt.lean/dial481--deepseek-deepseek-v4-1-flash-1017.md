---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/SecBaseChangeAnySt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This exposition records four named properties of polarized abelian varieties and their line-bundle data: a section base-change property, a twisted-section lifting property, a Weil-pairing character property, and a smooth-locus density property. The only proved assertion is a chart-containment lemma for line-bundle data under base change; it supplies the restriction maps used in the definition of pullback of sections. The four main properties are stated as propositions, and the final structure bundles them into a single proposition.

We use the following standard language. A line-bundle datum \(\mathcal D\) on a scheme \(X\) consists of an index set \(I\), open subsets \(U_i\subseteq X\) for \(i\in I\), and transition units \(g_{ij}\in\Gamma(U_i\cap U_j,\mathcal O_X^\times)\). It satisfies the *line-bundle condition* when the opens \(U_i\) cover \(X\) and the transition units satisfy the cocycle identities. A section of \(\mathcal D\) is a family \(f_i\in\Gamma(U_i,\mathcal O_X)\) satisfying \(f_i|_{U_i\cap U_j}=g_{ij}f_j|_{U_i\cap U_j}\); it is a *generating section* (trivialization) when each \(f_i\) is a unit. For a finite set \(K\), morphisms \(\phi_k:Y\to X\), and integers \(\epsilon_k\), the combined datum \(\mathcal D(\phi,\epsilon)\) on \(Y\) has index set \(K\to I\), charts
\[
W_{\mathcal D}(\phi,j)=\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)}),
\]
and transition units \(\prod_{k\in K}(\phi_k^*g_{j(k),j'(k)})^{\epsilon_k}\). For an \(S\)-scheme \(T\) and an open \(V\subseteq T\), let \(T_V\) be the open subscheme \(V\) with structure morphism \(V\hookrightarrow T\to S\). Let \(\mathbf 1_S\) denote \(S\) as an \(S\)-scheme via the identity. For a morphism \(t:\operatorname{Spec} R\to T\), let \(T_t\) be \(\operatorname{Spec} R\) regarded as an \(S\)-scheme via \(t\) followed by \(T\to S\), and let \(\iota_t:T_t\to T\) be the induced \(S\)-morphism.

A *polarized abelian variety datum* \(P\) over a scheme \(S\) consists of a group scheme \(A\) over \(S\) that is an abelian scheme smooth of relative dimension \(g\in\mathbb N\), together with a line-bundle datum \(L\) on \(A\) satisfying the following five conditions:
- \(L\) satisfies the line-bundle condition;
- \(L\) is *rigidified*: the pullback of \(L\) along the identity section \(e_A:S\to A\) admits a generating section;
- \(L\) is *symmetric*: locally on \(S\), the combined datum \([-1]_A^*L\otimes L^{-1}\) admits a generating section;
- \(L\) is *relatively ample*: for every affine open \(U\subseteq S\), there exist integers \(N\ge 1\), \(M\ge 0\), and sections \(s_0,\dots,s_M\) of \(L^{\otimes N}|_{A_U}\) whose nonvanishing loci \(D(s_i)=\bigcup_k D((s_i)_k)\) cover \(A_U\), are affine, and satisfy that each ring \(\Gamma(A_U,D(s_i))\) is generated as a \(\Gamma(S,U)\)-algebra by the ratios \(s_j/s_i\) (\(0\le j\le M\));
- \(L\) has *trivial polarization kernel*: for every commutative ring \(R\), morphism \(t:\operatorname{Spec} R\to S\), and \(R\)-point \(x:\operatorname{Spec} R\to A\) over \(S\), if the translation difference \(t_x^*L\otimes L^{-1}\) on \(\operatorname{Spec} R\times_S A\) is Zariski-locally trivial on \(\operatorname{Spec} R\), then \(x\) equals the identity section.

For an integer \(a\) and an \(S\)-scheme \(T\), let \(L^{\otimes a}_T\) be the line-bundle datum on \(T\times_S A\) obtained by pulling back \(L\) along the second projection and raising transition units to the \(a\)-th power. Let \(M(P,a,T)\) be the module of sections of \(L^{\otimes a}_T\) over \(\Gamma(T,\mathcal O_T)\), with scalar multiplication given by pullback along the first projection \(\operatorname{pr}_1:T\times_S A\to T\).

If \(h:T'\times_S A\to T\times_S A\) commutes with the second projection to \(A\), and if \(s\) and \(s'\) are sections of \(L^{\otimes a}_T\) and \(L^{\otimes a}_{T'}\), we say that \(s'\) is the *pullback* of \(s\) along \(h\) when on every chart the component of \(s'\) is the restriction of the pullback of the corresponding component of \(s\) under \(h\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeAnySt -->
**Definition 1 (Section base-change property).** The *section base-change property* asserts that for every scheme \(S\), every polarized abelian variety datum \(P=(A,L,g)\) over \(S\), every integer \(n\ge 1\), and every point \(p\in S\), there exist an open neighborhood \(V\subseteq S\) of \(p\) and sections \(b_0,\dots,b_{n^g-1}\) of \(L^{\otimes n}_{S_V}\) such that the following holds: for every commutative ring \(R\), every morphism \(t:\operatorname{Spec} R\to S_V\), and every family \(b'_0,\dots,b'_{n^g-1}\) of sections of \(L^{\otimes n}_{(S_V)_t}\) that are the pullbacks of \(b_0,\dots,b_{n^g-1}\) along \(\iota_t\times\mathrm{id}_A\), the elements \(b'_0,\dots,b'_{n^g-1}\) form a basis of the \(\Gamma(\operatorname{Spec} R,\mathcal O)\)-module \(M(P,n,(S_V)_t)\) (that is, they are linearly independent and span the module).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.twistLB -->
**Definition 2 (Twisted line-bundle datum).** Let \(S\) be a scheme, let \(A\) be a group scheme over \(S\), let \(L\) be a line-bundle datum on \(A\), let \(q\in\mathbb N\), let \(T\) be an \(S\)-scheme, and let \(c:T\to A\) be an \(S\)-morphism. Let \(\tau_c:T\times_S A\to A\) be the translation morphism \((t,a)\mapsto c(t)a\). The *twisted line-bundle datum* \(N(A,L,q,c)\) on \(T\times_S A\) is the combined datum associated to the two morphisms \(\operatorname{pr}_2:T\times_S A\to A\) and \(\tau_c:T\times_S A\to A\) with exponents \(q-1\) and \(1\):
\[
N(A,L,q,c)
=
L\bigl((\operatorname{pr}_2,\tau_c);(q-1,1)\bigr).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IsSecBasis -->
**Definition 3 (Basis of sections over the base).** Let \(S\) be a scheme, let \(A\) and \(T\) be \(S\)-schemes, let \(N\) be a line-bundle datum on \(T\times_S A\), let \(m\in\mathbb N\), and let \(b_0,\dots,b_{m-1}\) be sections of \(N\). They *form a basis of sections over* \(\Gamma(T,\mathcal O_T)\) if every section \(s\) of \(N\) admits a unique family \(r_0,\dots,r_{m-1}\in\Gamma(T,\mathcal O_T)\) such that for every chart index \(j\) of \(N\) with chart open \(U_j\),
\[
s_j
=
\sum_{i=0}^{m-1}
\operatorname{res}_{U_j}\bigl(\operatorname{pr}_1^*r_i\bigr)\,(b_i)_j,
\]
where \(\operatorname{pr}_1:T\times_S A\to T\) is the first projection.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.wchart_comp_le -->
**Lemma 4 (Chart containment under base change).** Let \(X,Y,Y'\) be schemes, let \(L\) be a line-bundle datum on \(X\) with index set \(I\) and charts \((U_i)_{i\in I}\), let \(K\) be a finite set, let \(\phi=(\phi_k)_{k\in K}\) be a family of morphisms \(Y\to X\), let \(h:Y'\to Y\) be a morphism, and let \(j:K\to I\). Then
\[
W_L(\phi\circ h,j)
\subseteq
h^{-1}\bigl(W_L(\phi,j)\bigr),
\]
where \(\phi\circ h\) denotes the family \(k\mapsto \phi_k\circ h\).

*Proof.* The left-hand side is
\[
\bigcap_{k\in K}(\phi_k\circ h)^{-1}(U_{j(k)}).
\]
If \(y\) lies in this intersection, then for every \(k\in K\) we have \(\phi_k(h(y))\in U_{j(k)}\). Hence \(h(y)\in\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)})=W_L(\phi,j)\), so \(y\in h^{-1}(W_L(\phi,j))\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IsPullSecLC -->
**Definition 5 (Pullback of sections for combined data).** Let \(L\) be a line-bundle datum on \(X\) with index set \(I\), let \(K\) be a finite set, let \(\phi=(\phi_k)_{k\in K}\) be a family of morphisms \(Y\to X\), let \(\epsilon:K\to\mathbb Z\), and let \(h:Y'\to Y\). Let \(s\) be a section of \(L(\phi,\epsilon)\) on \(Y\), and let \(s'\) be a section of \(L(\phi\circ h,\epsilon)\) on \(Y'\). We say that \(s'\) is the *pullback of* \(s\) *along* \(h\) if for every \(j:K\to I\),
\[
s'_j
=
\operatorname{res}^{h^{-1}W_L(\phi,j)}_{W_L(\phi\circ h,j)}
\bigl(h^\sharp s_j\bigr),
\]
where the restriction map is well defined by Lemma 4.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SecTwistSt -->
**Definition 6 (Twisted-section property).** The *twisted-section property* asserts that for every scheme \(S\), every polarized abelian variety datum \(P=(A,L,g)\) over \(S\), every integer \(q\ge 1\), every local commutative ring \(R\), every morphism \(t:\operatorname{Spec} R\to S\), and every \(S\)-morphism \(c:T\to A\) (where \(T=\operatorname{Spec} R\) is viewed over \(S\) via \(t\)), letting \(N=N(A,L,q,c)\) be the twisted line-bundle datum of Definition 2 on \(T\times_S A\):
1. there exist sections \(b_0,\dots,b_{q^g-1}\) of \(N\) forming a basis over \(\Gamma(T,\mathcal O_T)\) in the sense of Definition 3; and
2. letting \(\kappa\) be the residue field of \(R\), \(\rho:\operatorname{Spec}\kappa\to T\) the residue morphism, and \(\bar N\) the combined datum on \(\operatorname{Spec}\kappa\times_S A\) obtained by composing \((\operatorname{pr}_2,\tau_c)\) with \(\rho\times\mathrm{id}_A\), every section \(\bar s\) of \(\bar N\) is the pullback along \(\rho\times\mathrm{id}_A\) (in the sense of Definition 5) of some section \(s\) of \(N\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.CharPairSt -->
**Definition 7 (Weil-pairing character property).** The *Weil-pairing character property* asserts that for every algebraically closed field \(K\), every polarized abelian variety datum \(P=(A,L,g)\) over \(\operatorname{Spec} K\), and every \(N\in\mathbb N\) whose image in \(K\) is nonzero, letting \(A[N]\) be the group of \(K\)-points \(x:\mathbf 1_{\operatorname{Spec} K}\to A\) satisfying \(x^N=1\), every group homomorphism \(\chi:A[N]\to \Gamma(\operatorname{Spec} K,\mathcal O)^\times\) admits a unique \(K\)-point \(b:\mathbf 1_{\operatorname{Spec} K}\to A\) with \(b^N=1\) such that for every \(x\in A[N]\), the Weil pairing of \(x\) with \(b\) relative to \(L^{\otimes N}\) equals \(\chi(x)\) (meaning that locally around every point \(p\) of the base, there is an open neighborhood \(V\) of \(p\) over which lifts of \(x|_V\) and \(b|_V\) to elements of the theta group of \(L^{\otimes N}\) exist, and for any such lifts \(\theta_x,\theta_y\) their commutator satisfies \(\theta_x\theta_y=\theta_y\theta_x\cdot\chi(x)|_V\)).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SmoothDenseSt -->
**Definition 8 (Smooth-locus density property).** The *smooth-locus density property* asserts that for every algebraically closed field \(K\), every scheme \(X\), and every morphism \(f:X\to\operatorname{Spec} K\), if \(X\) is reduced and \(f\) is locally of finite type, then the set of points \(x\in X\) admitting an open neighborhood \(U\subseteq X\) such that the composite
\[
U\hookrightarrow X\xrightarrow{f}\operatorname{Spec} K
\]
is smooth is dense in \(X\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Laws2 -->
**Definition 9 (The four-law package).** The *four-law package* is the conjunction of the four properties above: the section base-change property (Definition 1), the twisted-section property (Definition 6), the Weil-pairing character property (Definition 7), and the smooth-locus density property (Definition 8).
