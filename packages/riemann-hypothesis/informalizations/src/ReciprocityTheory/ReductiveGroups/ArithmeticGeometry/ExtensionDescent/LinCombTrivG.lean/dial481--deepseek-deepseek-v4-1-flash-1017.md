---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/LinCombTrivG.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central construction of this module is the zero-dimensional trivial polarized abelian variety over an arbitrary scheme. It is built from the trivial line-bundle descent datum, whose transition units are all \(1\). The key technical point is that any linear-combination descent datum formed from the trivial datum again has all transition units \(1\); this makes the rigidification, symmetry, and relative ampleness conditions of the trivial abelian scheme immediate. The module also records that identity morphisms of schemes are geometrically connected and that section maps induced by scheme isomorphisms are surjective.

Recall that a line-bundle descent datum on a scheme \(X\) consists of an index type \(I\), an open subset \(U_i\subset X\) for each \(i\in I\), and a unit
\[
g_{ij}\in \Gamma(U_i\cap U_j,\mathcal O_X^\times)
\]
for each pair \(i,j\in I\). It is a line-bundle datum if the \(U_i\) cover \(X\), if \(g_{ii}=1\), and if the cocycle condition \(g_{ij}g_{jk}=g_{ik}\) holds after restriction to \(U_i\cap U_j\cap U_k\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.geomConn_id -->
**Theorem 1 (Identity morphisms are geometrically connected).** Let \(S\) be a scheme. The identity morphism \(1_S:S\to S\) is geometrically connected.

*Proof.* Let \(K\) be a field and let \(y:\operatorname{Spec}K\to S\) be a \(K\)-valued point. The base change of \(1_S\) along \(y\) is the fiber product \(S\times_S\operatorname{Spec}K\). Since \(1_S\) is an isomorphism, this fiber product is canonically isomorphic to \(\operatorname{Spec}K\). The spectrum of a field is connected, so this base change is connected. As this holds for every field-valued point, \(1_S\) is geometrically connected. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB -->
**Definition 2 (Trivial line-bundle descent datum).** For a scheme \(X\), the trivial line-bundle descent datum \(T_X\) has a singleton index set, the single open subset \(X\), and the unit \(1\in \Gamma(X,\mathcal O_X^\times)\) on the only intersection.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB_isLB -->
**Lemma 3 (The trivial descent datum is a line-bundle datum).** For every scheme \(X\), the datum \(T_X\) satisfies the cover, self-unit, and cocycle conditions.

*Proof.* The single open subset is \(X\), so it covers \(X\). The self-unit is \(1\). The cocycle condition becomes \(1\cdot 1=1\) after restriction, which holds because restriction maps of units preserve \(1\). \(\square\)

For a finite set \(K\), morphisms \(\phi_k:Z\to Y\) of schemes, and integers \(\epsilon_k\), the linear-combination construction assigns to a line-bundle descent datum \(L=(I,U_i,g_{ij})\) on \(Y\) a descent datum \(L(\phi,\epsilon)\) on \(Z\). Its index type is the set of functions \(j:K\to I\). The open associated with \(j\) is
\[
V_j=\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)}).
\]
For two indices \(j,j'\), the transition unit on \(V_j\cap V_{j'}\) is
\[
g^{(\phi,\epsilon)}_{j,j'}
=
\prod_{k\in K}
\left(
\phi_k^* g_{j(k),j'(k)}\big|_{V_j\cap V_{j'}}
\right)^{\epsilon_k},
\]
where \(\phi_k^*\) denotes pullback of units along \(\phi_k\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.linComb_triv_g -->
**Theorem 4 (Linear combinations of the trivial datum have unit transition maps).** Let \(Y,Z\) be schemes, let \(K\) be a finite set, let \(\phi_k:Z\to Y\) for \(k\in K\), and let \(\epsilon_k\in\mathbb Z\) for \(k\in K\). In the linear-combination datum \(T_Y(\phi,\epsilon)\), every transition unit \(g_{j,j'}\) is equal to \(1\).

*Proof.* The trivial datum \(T_Y\) has \(g_{i,i'}=1\) for all indices \(i,i'\). Therefore each factor
\[
\left(\phi_k^* g_{j(k),j'(k)}\big|_{V_j\cap V_{j'}}\right)^{\epsilon_k}
\]
is \(1^{\epsilon_k}=1\), using that pullback and restriction preserve \(1\) and that \(1^m=1\) for every integer \(m\). The product over the finite set \(K\) is therefore \(1\). \(\square\)

For a \(T\)-scheme \(B\) with underlying scheme \(B_0\), a line-bundle descent datum \(M\) on \(B_0\), an open \(U\subset T\), and a natural number \(N\), let \(M_U^{\otimes N}\) denote the descent datum on the open subscheme \(B_U\subset B_0\) lying over \(U\) obtained from the linear-combination construction using the finite set \(\{0,\dots,N-1\}\), the constant family given by the inclusion \(B_U\hookrightarrow B_0\), and all coefficients \(1\). Thus \(M_U^{\otimes N}\) represents the \(N\)-th tensor power of \(M\) restricted to \(B_U\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.powOver_triv_g -->
**Corollary 5 (Powers over an open of the trivial datum have unit transition maps).** Let \(T\) be a scheme, let \(B\) be a \(T\)-scheme, let \(U\subset T\) be open, and let \(N\in\mathbb N\). In the datum \((T_{B_0})_U^{\otimes N}\), every transition unit is \(1\).

*Proof.* This is the special case of Theorem 4 in which the finite set is \(\{0,\dots,N-1\}\), every morphism is the inclusion \(B_U\hookrightarrow B_0\), and every coefficient is \(1\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.surj_appLE -->
**Theorem 6 (Section maps for scheme isomorphisms are surjective).** Let \(f:P\to Q\) be an isomorphism of schemes. Let \(D\subset P\) be an open subset with \(D=P\), and let \(e:D\le f^{-1}(Q)\) be the inclusion. Then the induced map on sections
\[
\Gamma(Q,\mathcal O_Q)\longrightarrow \Gamma(P,\mathcal O_P)
\]
is surjective.

*Proof.* Since \(D=P\), the inclusion \(D\subseteq f^{-1}(Q)=P\) is an isomorphism. The map on sections is the composition of the isomorphism on global sections induced by \(f\) and the isomorphism given by restriction along \(D=P\). Hence it is an isomorphism of rings, and in particular it is surjective. \(\square\)

For a section \(s=(s_k)_{k\in I}\) of a line-bundle descent datum \(M=(I,U_k,g_{kk'})\) on a scheme \(Y\) (that is, a family \(s_k\in\Gamma(U_k,\mathcal O_Y)\) satisfying \(s_k=g_{kk'}s_{k'}\) on \(U_k\cap U_{k'}\)), its *nonvanishing locus* is the open subset
\[
D(s)=\bigcup_{k\in I} D(s_k)\subseteq Y,
\]
where \(D(s_k)\subseteq U_k\) is the basic open subset on which \(s_k\) does not vanish.

Recall that a *polarized abelian variety datum* over a scheme \(R\) consists of:
- a commutative group \(R\)-scheme \(A\) that is smooth, proper, and geometrically connected over \(R\) (an abelian scheme over \(R\));
- a natural number \(g\) together with a witness that the structure morphism \(A\to R\) is smooth of relative dimension \(g\);
- a line-bundle descent datum \(L\) on the underlying scheme of \(A\) that satisfies the line-bundle condition;
- **rigidification:** the pullback \(e_A^*L\) along the identity section \(e_A:R\to A\) admits a compatible generator (a family of local units satisfying the transition equations);
- **symmetry:** every point of \(R\) has an open neighborhood \(U\subseteq R\) such that the linear-combination datum on \(A_U\) formed from \(L\) by the pair of morphisms \((\iota_A|_{A_U}, j_U)\) (where \(\iota_A:A\to A\) is group inversion and \(j_U:A_U\hookrightarrow A\) is the inclusion) with weights \((1,-1)\) admits a compatible generator;
- **relative ampleness:** for every affine open \(U\subseteq R\), there exist integers \(N\ge 1\) and \(M\ge 0\) and sections \(s_0,\dots,s_M\) of \(L_U^{\otimes N}\) on \(A_U\) whose nonvanishing loci \(D(s_i)\) cover \(A_U\), such that each \(D(s_i)\) is affine and admits regular functions \(r_0,\dots,r_M\in\Gamma(D(s_i),\mathcal O_{A_U})\) satisfying \((s_j)_k=r_j(s_i)_k\) on \(D(s_i)\cap V_k\) for every \(j\) and every chart open \(V_k\) of \(L_U^{\otimes N}\), and such that the \(\Gamma(U,\mathcal O_R)\)-algebra homomorphism \(\Gamma(U,\mathcal O_R)[X_0,\dots,X_M]\to\Gamma(D(s_i),\mathcal O_{A_U})\) sending \(X_j\mapsto r_j\) is surjective;
- **triviality of the polarization kernel:** for every commutative ring \(B\), every morphism \(t:\operatorname{Spec}B\to R\), and every \(R\)-morphism \(x:\operatorname{Spec}B\to A\), if every point of \(\operatorname{Spec}B\) has an open neighborhood \(V\) over which the pullback to \(V\times_R A\) of the translation-difference datum \(t_x^*L\otimes\operatorname{pr}_2^*L^{-1}\) (where \(t_x:\operatorname{Spec}B\times_R A\to A\) is translation by \(x\) and \(\operatorname{pr}_2\) is the second projection) admits a compatible generator, then \(x\) equals the zero section \(\operatorname{Spec}B\xrightarrow{t} R\xrightarrow{e_A} A\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Inh.zeroPolAV -->
**Definition 7 (The zero-dimensional trivial polarized abelian variety).** For every scheme \(R\), there is a canonical polarized abelian variety datum \(Z_R\) over \(R\). Its underlying \(R\)-scheme is the terminal \(R\)-scheme \(A_{\mathrm{triv}}=1_R\), with its unique group-object structure, which is commutative, smooth of relative dimension \(g=0\), proper, and geometrically connected (geometric connectedness is Theorem 1; smoothness of relative dimension \(0\) and properness are immediate for the identity morphism). Its line-bundle descent datum is the trivial datum \(T_R\) on \(R\), which is a line-bundle datum by Lemma 3.

Each of the four polarization conditions is verified as follows:
- **Rigidification:** take the constant family of units \(1\) on \(e_{A_{\mathrm{triv}}}^*T_R\); compatibility holds because all transition units of this linear-combination datum are \(1\) by Theorem 4.
- **Symmetry:** for every point of \(R\), take the open neighborhood \(U=R\) and the constant family of units \(1\); compatibility again holds because all transition units of the relevant linear-combination datum are \(1\) by Theorem 4.
- **Relative ampleness:** for every affine open \(U\subseteq R\), take \(N=1\), \(M=0\), and the single constant section \(s_0\) with value \(1\) of \((T_R)_U^{\otimes 1}\) (which is a section because all transition units are \(1\) by Corollary 5). Its nonvanishing locus \(D(s_0)\) is all of \((A_{\mathrm{triv}})_U\), because the only chart open of \(T_R\) is \(R\) and \(D(1)=(A_{\mathrm{triv}})_U\). Since \(U\) is affine and \((A_{\mathrm{triv}})_U\cong U\), the open subscheme \(D(s_0)=(A_{\mathrm{triv}})_U\) is affine. Taking the single regular function \(r_0=1\in\Gamma(D(s_0),\mathcal O_{(A_{\mathrm{triv}})_U})\), the relation \((s_0)_k=1\cdot(s_0)_k\) is immediate, and the evaluation homomorphism \(\Gamma(U,\mathcal O_R)[X_0]\to\Gamma(D(s_0),\mathcal O_{(A_{\mathrm{triv}})_U})\) sending \(X_0\mapsto 1\) is surjective because already the structure map \(\Gamma(U,\mathcal O_R)\to\Gamma(D(s_0),\mathcal O_{(A_{\mathrm{triv}})_U})\) is surjective by Theorem 6 applied to the isomorphism \((1_R)|_U\).
- **Triviality of the polarization kernel:** since \(A_{\mathrm{triv}}=1_R\) is the terminal object over \(R\), any morphism \(x:\operatorname{Spec}B\to A_{\mathrm{triv}}\) over \(R\) is automatically equal to the zero section \(\operatorname{Spec}B\to R\to A_{\mathrm{triv}}\) by uniqueness of morphisms into the terminal object.

Thus \(Z_R\) is a polarized abelian variety datum over \(R\).
