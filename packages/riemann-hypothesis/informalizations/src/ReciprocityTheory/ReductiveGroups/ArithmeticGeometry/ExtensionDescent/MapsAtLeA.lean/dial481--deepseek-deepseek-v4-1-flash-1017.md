---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/MapsAtLeA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops pullback compatibility for generator data of line bundles and defines power structures for polarized abelian varieties, degeneration data, and uniformizations. The first half constructs the finite product of generator data for combined line-bundle data, proves two chart-containment lemmas, and defines the pullback-compatibility relation for generator data under a line-bundle isomorphism. The second half introduces \(m\)-fold power structures for polarized abelian varieties, degeneration pre-data, and uniformizations, culminating in a proposition asserting the existence of powered uniformizations. That final proposition is stated without proof in the module.

We use the following terminology and notation. A *line-bundle datum* \(\mathcal L\) on a scheme \(X\) consists of an index set \(I_{\mathcal L}\), open subsets \(U_i\subseteq X\) for \(i\in I_{\mathcal L}\), and transition units \(g_{ij}\in\Gamma(U_i\cap U_j,\mathcal O_X^\times)\). A *generator datum* \(t\) for \(\mathcal L\) is a family of units \(t_i\in\Gamma(U_i,\mathcal O_X^\times)\); it is *generating* (or *genuine*) when \(t_i|_{U_i\cap U_j}=g_{ij}t_j|_{U_i\cap U_j}\) for all \(i,j\in I_{\mathcal L}\). For a finite set \(K\), a family of morphisms \(\phi=(\phi_k)_{k\in K}\) from \(Y\) to \(X\), and weights \(\epsilon:K\to\mathbb Z\), the *combined datum* \(\mathcal L(\phi,\epsilon)\) on \(Y\) has index set \(K\to I_{\mathcal L}\), charts
\[
W_{\mathcal L}(\phi,j)=\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)}),
\]
and transition units \(\prod_{k\in K}(\phi_k^*g_{j(k),j'(k)})^{\epsilon(k)}\). When all weights equal \(1\), we call \(\mathcal L(\phi,\mathbf 1)\) the *box product* of \(\mathcal L\) along \(\phi\) and write \(\mathcal L^{\boxtimes\phi}\). The *quotient* \(\mathcal M/\mathcal N\) of two line-bundle data on the same scheme has index set \(I_{\mathcal M}\times I_{\mathcal N}\), charts \(U^{\mathcal M}_i\cap U^{\mathcal N}_{i'}\), and transition units \(g^{\mathcal M}_{ij}(g^{\mathcal N}_{i'j'})^{-1}\); an *isomorphism* \(\mathcal N\to\mathcal M\) of line-bundle data is a generator datum of \(\mathcal M/\mathcal N\).

Given two combined data \(\mathcal L(\phi,\epsilon)\) (indexed by \(K\)) and \(\mathcal L(\phi',\epsilon')\) (indexed by \(K'\)) on \(Y\), a chart index tuple \(j:K\to I_{\mathcal L}\) is *coherent* for \(\phi\) if \(\phi_{k_1}=\phi_{k_2}\) implies \(j(k_1)=j(k_2)\). Two generator data \(t\) for \(\mathcal L(\phi,\epsilon)\) and \(t'\) for \(\mathcal L(\phi',\epsilon')\) *correspond* if for all coherent tuples \(j:K\to I_{\mathcal L}\) and \(j':K'\to I_{\mathcal L}\) satisfying \(j(k)=j'(k')\) whenever \(\phi_k=\phi'_{k'}\), the restrictions of \(t_j\) and \(t'_{j'}\) to \(W_{\mathcal L}(\phi,j)\cap W_{\mathcal L}(\phi',j')\) are equal.

For a group scheme \(G\) over \(S\), we write \(e_G:S\to G\) for its identity section. A *polarized abelian variety datum* \(P=(A,L,g)\) over \(S\) consists of an abelian scheme \(A\) over \(S\) of relative dimension \(g\) equipped with a rigidified, symmetric, relatively ample line-bundle datum \(L\) having trivial polarization kernel. An *\(m\)-fold group power structure* on a group scheme \(G'\) over \(G\) consists of group homomorphisms \(\pi_i:G'\to G\) (\(i\in\{0,\dots,m-1\}\)) exhibiting \(G'\) as the \(m\)-fold fiber product of \(G\) over \(S\). For an integral domain \(R\) with fraction field \(K=\operatorname{Frac}R\) and canonical map \(j_K:\operatorname{Spec}K\to\operatorname{Spec}R\), a *degeneration pre-datum* \(D\) over \(R\) supplies a polarized abelian variety datum \((B,L_B)\) over \(\operatorname{Spec}R\) with rigidifying generator \(\mathrm{rig}\), cubical structure, and symmetry generator; a finite free abelian group \(X\); an additive map \(c:X\to B(\operatorname{Spec}R)\) with generic fiber \(c_K(\chi):\operatorname{Spec}K\to B\); and for each \(\chi\in X\) a generator datum \(\psi_\chi\) for \(c_K(\chi)^*L_B^{-1}\). A *degeneration datum* for an ideal \(I\subseteq R\) is a degeneration pre-datum satisfying evenness, bimultiplicativity, positivity in \(I\), and \(I\)-adic decay. A *uniformization datum* \(U\) for \((I,D,A,G)\) supplies a generic-fiber group isomorphism \(\gamma:G_K\xrightarrow{\sim} A\), a rigidified line-bundle datum \(L_G\) on \(G\) with rigidification \(\mathrm{rig}_G\), thickening quotient morphisms \(q_e:G_e\to B_e\) over \(\operatorname{Spec}(R/I^{e+1})\) for each \(e\in\mathbb N\), and the associated compatibility and expansion-bijectivity conditions.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.finProdGen -->
**Definition 1 (Finite product of generator data).** Let \(\mathcal L\) be a line-bundle datum on a scheme \(X\), let \(K\) and \(J\) be finite sets, and for each \(i\in J\) let \(\phi_i=(\phi_{i,k})_{k\in K}\) be a family of morphisms \(Y\to X\) and \(\epsilon_i:K\to\mathbb Z\) a weight function. Suppose that for each \(i\in J\) we are given a generator datum \(\tau_i\) for \(\mathcal L(\phi_i,\epsilon_i)\). Define \(\Phi:J\times K\to\operatorname{Hom}(Y,X)\) by \(\Phi(i,k)=\phi_{i,k}\) and \(E:J\times K\to\mathbb Z\) by \(E(i,k)=\epsilon_i(k)\). The *finite product* \(\prod_{i\in J}\tau_i\) is the generator datum for \(\mathcal L(\Phi,E)\) whose component at an index \(j:J\times K\to I_{\mathcal L}\) is
\[
\prod_{i\in J}\operatorname{res}_{W_{\mathcal L}(\Phi,j)}\bigl((\tau_i)_{k\mapsto j(i,k)}\bigr),
\]
which is well defined since \(W_{\mathcal L}(\Phi,j)\subseteq W_{\mathcal L}(\phi_i,k\mapsto j(i,k))\) for every \(i\in J\). The construction requires only the unit families of the \(\tau_i\), not that they be genuine.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.mapsAt_le_b -->
**Lemma 2 (First chart containment).** Let \(\mathcal L\) be a line-bundle datum on \(X\) with charts \((U_a)_{a\in I_{\mathcal L}}\), and let \(\mathcal L'\) be a line-bundle datum on \(X'\) with charts \((U'_b)_{b\in I_{\mathcal L'}}\). Let \(J\) be a finite set, let \(\pi=(\pi_i)_{i\in J}\) be a family of morphisms \(X'\to X\), let \(p:Y\to X'\), let \(j_N:J\to I_{\mathcal L}\), and let \(j_L\in I_{\mathcal L'}\). Let
\[
V=W_{\mathcal L}(\pi,j_N)\cap U'_{j_L}
\]
be the \((j_N,j_L)\)-chart of the quotient datum \(\mathcal L^{\boxtimes\pi}/\mathcal L'\). Then
\[
p^{-1}(V)\subseteq W_{\mathcal L}\bigl(i\mapsto \pi_i\circ p,\ j_N\bigr).
\]

*Proof.* If \(y\in p^{-1}(V)\), then \(p(y)\in W_{\mathcal L}(\pi,j_N)\), so \(\pi_i(p(y))\in U_{j_N(i)}\) for every \(i\in J\). Hence \(y\in\bigcap_{i\in J}(\pi_i\circ p)^{-1}(U_{j_N(i)})=W_{\mathcal L}(i\mapsto\pi_i\circ p,j_N)\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.mapsAt_le_a -->
**Lemma 3 (Second chart containment).** In the setting of Lemma 2, with the same open \(V=W_{\mathcal L}(\pi,j_N)\cap U'_{j_L}\),
\[
p^{-1}(V)\subseteq W_{\mathcal L'}(p,j_L)=p^{-1}(U'_{j_L}),
\]
where \(W_{\mathcal L'}(p,j_L)\) denotes the chart of the singleton family \(p\) at the constant index \(j_L\).

*Proof.* If \(y\in p^{-1}(V)\), then \(p(y)\in U'_{j_L}\), so \(y\in p^{-1}(U'_{j_L})\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.MapsAt -->
**Definition 4 (Pullback compatibility of generator data).** In the setting of Lemmas 2 and 3, let \(w:\mathcal L'\to\mathcal L^{\boxtimes\pi}\) be an isomorphism of line-bundle data (a generator datum of \(\mathcal L^{\boxtimes\pi}/\mathcal L'\)), and let \(n\in\mathbb Z\). Let \(a\) be a generator datum for the combined datum on \(Y\) obtained from \(\mathcal L'\) along \(p\) with weight \(n\), and let \(b\) be a generator datum for the combined datum on \(Y\) obtained from \(\mathcal L\) along \(i\mapsto \pi_i\circ p\) with constant weight \(n\). We say that \(w\) *maps \(a\) to \(b\) at \((p,n)\)* if for every \(j_N:J\to I_{\mathcal L}\) and every \(j_L\in I_{\mathcal L'}\), setting \(V=W_{\mathcal L}(\pi,j_N)\cap U'_{j_L}\), one has
\[
\operatorname{res}_{p^{-1}(V)}(b_{j_N})
=
\bigl(p^*w_{j_N,j_L}\bigr)^n\cdot \operatorname{res}_{p^{-1}(V)}(a_{j_L}),
\]
where the restrictions are well defined by Lemmas 2 and 3, and negative exponents invert the unit.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IsPowPolAV -->
**Definition 5 (Power structure on polarized abelian varieties).** Let \(S\) be a scheme, let \(P'=(A',L',g')\) and \(P=(A,L,g)\) be polarized abelian variety data over \(S\), and let \(m\in\mathbb N\). An *\(m\)-fold power structure* on \(P'\) over \(P\) consists of an \(m\)-fold group power structure \(\pi=(\pi_i:A'\to A)_{i=0}^{m-1}\) together with a generating isomorphism of line-bundle data
\[
w:L'\longrightarrow L^{\boxtimes\pi}.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IsPowDeg -->
**Definition 6 (Power structure on degeneration pre-data).** Let \(R\) be an integral domain, let \(D'=(B',L_{B'},\mathrm{rig}',X',c',\psi')\) and \(D=(B,L_B,\mathrm{rig},X,c,\psi)\) be degeneration pre-data over \(R\), and let \(m\in\mathbb N\). An *\(m\)-fold power structure* on \(D'\) over \(D\) consists of:

1. an \(m\)-fold group power structure \(\pi=(\pi_i:B'\to B)_{i=0}^{m-1}\);
2. a generating isomorphism of line-bundle data \(w:L_{B'}\to L_B^{\boxtimes\pi}\);
3. *rigidification compatibility*: there exists a generator datum \(b_{\mathrm{rig}}\) for \(L_B(i\mapsto \pi_i\circ e_{B'},\mathbf 1)\) such that \(w\) maps \(\mathrm{rig}'\) to \(b_{\mathrm{rig}}\) at \((e_{B'},1)\) in the sense of Definition 4, and \(b_{\mathrm{rig}}\) corresponds to the \(m\)-fold finite product \(\prod_{i=0}^{m-1}\mathrm{rig}\) formed by Definition 1;
4. an additive isomorphism \(x_e:X'\xrightarrow{\sim} X^m\);
5. *point-map compatibility*: \(\pi_i\circ c'(x)=c(x_e(x)_i)\) for every \(x\in X'\) and every \(i\in\{0,\dots,m-1\}\); and
6. *character compatibility*: for every \(x\in X'\), there exists a generator datum \(b_{\psi,x}\) for \(L_B(i\mapsto \pi_i\circ c'_K(x),-\mathbf 1)\) such that \(w\) maps \(\psi'_x\) to \(b_{\psi,x}\) at \((c'_K(x),-1)\) in the sense of Definition 4, and \(b_{\psi,x}\) corresponds to the \(m\)-fold finite product \(\prod_{i=0}^{m-1}\psi_{x_e(x)_i}\) formed by Definition 1.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.UnifPowOf -->
**Definition 7 (Power uniformization relation).** Let \(R\) be an integral domain, let \(I\subseteq R\) be an ideal, and let \(m\in\mathbb N\). Let \(\mathcal D',\mathcal D\) be degeneration data for \(I\) with underlying pre-data \(D',D\), let \(A',A\) be polarized abelian variety data over \(\operatorname{Spec}K\), and let \(G',G\) be commutative group schemes over \(\operatorname{Spec}R\). Suppose we are given \(m\)-fold power structures \(p_D\) on \(D'\) over \(D\) (with projections \(\pi^B_i:B'\to B\)), \(p_A\) on \(A'\) over \(A\) (with projections \(\pi^A_i:A'\to A\)), and \(p_G\) on \(G'\) over \(G\) (with projections \(\pi^G_i:G'\to G\)). Let \(U'\) and \(U\) be uniformization data for \((I,\mathcal D',A',G')\) and \((I,\mathcal D,A,G)\), with generic-fiber isomorphisms \(\gamma',\gamma\), rigidified line-bundle data \((L_{G'},\mathrm{rig}_{G'})\) and \((L_G,\mathrm{rig}_G)\), and thickening quotient morphisms \(q'_e,q_e\) over \(\operatorname{Spec}(R/I^{e+1})\). A *power uniformization relation* between \(U'\) and \(U\) consists of:

1. *generic-fiber compatibility*: for every \(i\in\{0,\dots,m-1\}\),
\[
\pi^A_i\circ \gamma'=\gamma\circ j_K^*(\pi^G_i);
\]
2. a generating isomorphism of line-bundle data \(w_L:L_{G'}\to L_G^{\boxtimes\pi^G}\);
3. *rigidification compatibility*: there exists a generator datum \(b_{\mathrm{rig}}\) for \(L_G(i\mapsto \pi^G_i\circ e_{G'},\mathbf 1)\) such that \(w_L\) maps \(\mathrm{rig}_{G'}\) to \(b_{\mathrm{rig}}\) at \((e_{G'},1)\) in the sense of Definition 4, and \(b_{\mathrm{rig}}\) corresponds to the \(m\)-fold finite product \(\prod_{i=0}^{m-1}\mathrm{rig}_G\); and
4. *thickening compatibility*: for every \(e\in\mathbb N\) and every \(i\in\{0,\dots,m-1\}\), letting \(j_e:\operatorname{Spec}(R/I^{e+1})\to\operatorname{Spec}R\) be the thickening morphism,
\[
j_e^*(\pi^B_i)\circ q'_e=q_e\circ j_e^*(\pi^G_i).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.UnifPowSt -->
**Proposition 8 (Existence of powered uniformizations).** Let \(R\) be an integral domain and let \(I\subseteq R\) be an ideal. For every degeneration datum \(\mathcal D\) for \(I\), every polarized abelian variety datum \(A\) over \(\operatorname{Spec}K\), every commutative group scheme \(G\) over \(\operatorname{Spec}R\), every uniformization datum \(U\) for \((I,\mathcal D,A,G)\), every \(m\in\mathbb N\), every triple \((\mathcal D',A',G')\) of the same kind, and every triple of \(m\)-fold power structures \((p_D,p_A,p_G)\) on \((D',A',G')\) over \((D,A,G)\), there exists a uniformization datum \(U'\) for \((I,\mathcal D',A',G')\) admitting a power uniformization relation with \(U\) in the sense of Definition 7. This proposition is stated without proof in the module.
