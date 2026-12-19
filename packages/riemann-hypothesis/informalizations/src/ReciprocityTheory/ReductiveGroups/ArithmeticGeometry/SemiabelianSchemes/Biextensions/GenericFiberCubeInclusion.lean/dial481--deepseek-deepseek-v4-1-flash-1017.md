---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/Biextensions/GenericFiberCubeInclusion.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module contains no theorem statements; its declarations are definitions and one structure. The central idea is to encode the line-bundle and coherence data of a biextension on the square of a group scheme by two compatible three-term addition laws, and separately to define the generic-fiber maps used to compare a scheme over a base ring with its fiber over a field.

Throughout, a transition datum on a scheme \(X\) consists of an index set \(I\), open subsets \(U_i\subseteq X\), and units \(g_{ij}\) on the intersections \(U_i\cap U_j\). It is a line-bundle datum if the \(U_i\) cover \(X\), \(g_{ii}=1\), and \(g_{ij}g_{jk}=g_{ik}\) on triple overlaps. A generalized section of a transition datum is a family of units \(c_i\) on \(U_i\); it is consistent if \(c_i=g_{ij}c_j\) on overlaps. Pullback along a morphism replaces the opens by their preimages and pulls back the units, and generalized sections can be multiplied after pulling back to a common base. For a finite index set \(K\), morphisms \(\phi=(\phi_k)_{k\in K}\) with \(\phi_k:Y\to X\), and an exponent map \(\epsilon:K\to\mathbb Z\), the linear combination \(\operatorname{LinComb}(\mathcal L,\phi,\epsilon)\) of a transition datum \(\mathcal L\) on \(X\) is the transition datum on \(Y\) indexed by functions \(j:K\to I\), with open sets \(W(\phi,j)=\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)})\) and transition units \(\prod_{k\in K}\bigl(\phi_k^*(g_{j(k),j'(k)})|_{W(\phi,j)\cap W(\phi,j')}\bigr)^{\epsilon(k)}\), i.e., the tensor product of the \(\epsilon(k)\)-th powers of the pullbacks along the \(\phi_k\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.LB.genPull -->
**Definition 1 (Pullback of a generalized section).** Let \(X\) and \(Y\) be schemes, let \(f:Y\to X\) be a morphism, let \(\mathcal L\) be a transition datum on \(X\), and let \(c\) be a generalized section of \(\mathcal L\). The pullback of \(c\) along \(f\) is the generalized section of the pulled-back transition datum \(f^*\mathcal L\) whose component at an index is obtained by first pulling back the corresponding component of \(c\) along \(f\) and then restricting to the relevant open set of the pulled-back datum. Under the canonical identification of the index set of \(f^*\mathcal L\) with that of \(\mathcal L\), its \(i\)-th component is the restriction of the pulled-back unit \(f^*(c_i)\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.law1φ -->
**Definition 2 (First addition-law morphisms).** Let \(S\) be a base scheme, let \(A\) be a group object over \(S\), let \(T\) be a scheme over \(S\), and let \(u,u',v:T\to A\) be three \(T\)-points. Write \(A^{(2)}=A\times_S A\). On the three-element index set \(\{0,1,2\}\), define
\[
0\mapsto (u+u',v),\qquad
1\mapsto (u,v),\qquad
2\mapsto (u',v),
\]
where addition is the group law on \(A\). This gives a family of three \(S\)-morphisms \(T\to A^{(2)}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.law2φ -->
**Definition 3 (Second addition-law morphisms).** Let \(S\) be a base scheme, let \(A\) be a group object over \(S\), let \(T'\) be a scheme over \(S\), and let \(a,b,b':T'\to A\) be three \(T'\)-points. On the three-element index set \(\{0,1,2\}\), define
\[
0\mapsto (a,b+b'),\qquad
1\mapsto (a,b),\qquad
2\mapsto (a,b'),
\]
where again addition is the group law on \(A\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.lawε -->
**Definition 4 (Three-term exponent vector).** The integer-valued function \(\varepsilon\) on \(\{0,1,2\}\) is defined by
\[
\varepsilon(0)=1,\qquad
\varepsilon(1)=-1,\qquad
\varepsilon(2)=-1.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.IsBiext -->
**Definition 5 (Biextension data).** Let \(S\) be a base scheme, let \(A\) be a group object over \(S\), and let \(P\) be a transition datum on \(A^{(2)}=A\times_S A\). For morphisms \(x,y\) to \(A\), write \(P(x,y)\) for the pullback of \(P\) along the corresponding morphism to \(A^{(2)}\). A biextension structure on \(P\) consists of the following data and conditions.

First, \(P\) is a line-bundle datum: its opens cover \(A^{(2)}\), its self-transition units are \(1\), and its transition units satisfy the cocycle identity on triple overlaps.

Let \(p_1,p_2,p_3:A^{(3)}\to A\) be the three projections from the triple fiber product \(A^{(3)}=A\times_S A\times_S A\). Let \(\ell_1\) be a generalized section of the linear combination of \(P\) along the first addition-law morphisms evaluated at \(p_1,p_2,p_3\), with exponents \(\varepsilon\). Explicitly, \(\ell_1\) is a section of
\[
P(p_1+p_2,p_3)\otimes P(p_1,p_3)^{-1}\otimes P(p_2,p_3)^{-1}.
\]
Let \(\ell_2\) be a generalized section of the linear combination of \(P\) along the second addition-law morphisms evaluated at \(p_1,p_2,p_3\), with exponents \(\varepsilon\). Explicitly, \(\ell_2\) is a section of
\[
P(p_1,p_2+p_3)\otimes P(p_1,p_2)^{-1}\otimes P(p_1,p_3)^{-1}.
\]
Both \(\ell_1\) and \(\ell_2\) are required to be consistent generalized sections.

For morphisms \(a,b,c\) to \(A\), write \(\ell_1(a,b,c)\) and \(\ell_2(a,b,c)\) for the pullbacks of \(\ell_1\) and \(\ell_2\) along the corresponding morphisms to \(A^{(3)}\). Given a scheme \(Y\), a finite index set \(K\), and morphisms \(\phi:K\to(Y\to A^{(2)})\), an index choice \(j:K\to I\) (where \(\{U_i\}_{i\in I}\) are the opens of \(P\)) is called coherent for \(\phi\) if \(\phi(k_1)=\phi(k_2)\implies j(k_1)=j(k_2)\), and determines the open set \(W(\phi,j)=\bigcap_{k\in K}\phi(k)^{-1}(U_{j(k)})\). For finite index sets \(K,K'\), morphism families \(\phi:K\to(Y\to A^{(2)})\) and \(\phi':K'\to(Y\to A^{(2)})\), and exponent maps \(\epsilon:K\to\mathbb Z\) and \(\epsilon':K'\to\mathbb Z\), two generalized sections \(t\) of \(\operatorname{LinComb}(P,\phi,\epsilon)\) and \(t'\) of \(\operatorname{LinComb}(P,\phi',\epsilon')\) are called correlated if for all coherent index choices \(j:K\to I\) and \(j':K'\to I\) satisfying \(\phi(k)=\phi'(k')\implies j(k)=j'(k')\), the restricted units \(t_j|_{W(\phi,j)\cap W(\phi',j')}\) and \(t'_{j'}|_{W(\phi,j)\cap W(\phi',j')}\) agree. All products below are taken after pulling the factors back to the common base.

Let \(q_1,q_2,q_3,q_4:A^{(4)}\to A\) be the four projections from \(A^{(4)}=A\times_S A\times_S A\times_S A\). The coherence conditions are:

- Associativity in the first variable:
\[
\ell_1(q_1+q_2,q_3,q_4)\,\ell_1(q_1,q_2,q_4)
\]
is correlated with
\[
\ell_1(q_1,q_2+q_3,q_4)\,\ell_1(q_2,q_3,q_4).
\]

- Commutativity in the first variable: over \(A^{(3)}\) with projections \(p_1,p_2,p_3\), the section \(\ell_1(p_1,p_2,p_3)\) is correlated with \(\ell_1(p_2,p_1,p_3)\).

- Associativity in the second variable:
\[
\ell_2(q_1,q_2+q_3,q_4)\,\ell_2(q_1,q_2,q_3)
\]
is correlated with
\[
\ell_2(q_1,q_2,q_3+q_4)\,\ell_2(q_1,q_3,q_4).
\]

- Commutativity in the second variable: over \(A^{(3)}\), the section \(\ell_2(p_1,p_2,p_3)\) is correlated with \(\ell_2(p_1,p_3,p_2)\).

- Compatibility of the two laws:
\[
\ell_1(q_1,q_2,q_3+q_4)\,\ell_2(q_1,q_3,q_4)\,\ell_2(q_2,q_3,q_4)
\]
is correlated with
\[
\ell_2(q_1+q_2,q_3,q_4)\,\ell_1(q_1,q_2,q_3)\,\ell_1(q_1,q_2,q_4).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.etaK -->
**Definition 6 (Map of spectra induced by an algebra).** Let \(V\) be a commutative ring, let \(K\) be a field, and let \(\alpha:V\to K\) be a ring homomorphism making \(K\) a \(V\)-algebra. The map \(\eta_{V,K}:\operatorname{Spec} K\to\operatorname{Spec} V\) is the morphism of spectra induced by \(\alpha\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.genA -->
**Definition 7 (Generic fiber of a scheme over a base).** Let \(V\), \(K\), and \(\alpha:V\to K\) be as in Definition 6, and let \(M\) be a scheme over \(\operatorname{Spec} V\). The generic fiber \(M_K\) is the fiber product
\[
M_K=M\times_{\operatorname{Spec} V}\operatorname{Spec} K,
\]
where the map \(\operatorname{Spec} K\to\operatorname{Spec} V\) is \(\eta_{V,K}\). This is a scheme.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.jA -->
**Definition 8 (Projection from the generic fiber).** In the situation of Definition 7, let
\[
j_{M,K}:M_K\to M
\]
be the first projection of the fiber product \(M\times_{\operatorname{Spec} V}\operatorname{Spec} K\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.eK -->
**Definition 9 (Generic identity section).** Let \(V\), \(K\), and \(\alpha:V\to K\) be as in Definition 6, and let \(H\) be a group scheme over \(\operatorname{Spec} V\), with identity section \(e_H:\operatorname{Spec} V\to H\). The generic identity section \(e_K:\operatorname{Spec} K\to H\) is the composition \(e_H\circ\eta_{V,K}\), that is, first apply \(\eta_{V,K}:\operatorname{Spec} K\to\operatorname{Spec} V\), then apply \(e_H\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.genericFiberCubeInclusion -->
**Definition 10 (Projection from the generic fiber of the triple product).** Let \(V\), \(K\), and \(\alpha:V\to K\) be as in Definition 6, and let \(N\) be a scheme over \(\operatorname{Spec} V\). Let
\[
N^{(3)}=N\times_{\operatorname{Spec} V}N\times_{\operatorname{Spec} V}N
\]
be the threefold fiber product, with its structure morphism \(N^{(3)}\to\operatorname{Spec} V\). The generic fiber of \(N^{(3)}\) is the pullback
\[
N^{(3)}\times_{\operatorname{Spec} V}\operatorname{Spec} K.
\]
The map \(\gamma:N^{(3)}\times_{\operatorname{Spec} V}\operatorname{Spec} K\to N^{(3)}\) is the first projection of this fiber product.
