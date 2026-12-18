---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/GtBaseChangeSt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This is a statement-only interface recording two base-change properties together with their conjunction. The first is a base-change assertion for split-extension coordinate data (Gt data) on group schemes. The second is a pullback assertion for cubical structures on commutative group schemes, including preservation of symmetry. The third packages these two properties as a single conjunction. None of the three propositions is proved here; each is stated without proof.

We use the following definitions. A line-bundle descent datum on a scheme \(X\) consists of an index set \(I\), an open subset \(U_i\subseteq X\) for each \(i\in I\), and a transition unit \(g_{ij}\in \Gamma(U_i\cap U_j,\mathcal O_X^\times)\) for each pair \(i,j\in I\). It is a line-bundle datum if the \(U_i\) cover \(X\), \(g_{ii}=1\), and \(g_{ij}g_{jk}=g_{ik}\) on \(U_i\cap U_j\cap U_k\). A generator of a line-bundle descent datum is a family of units \(s_i\in\Gamma(U_i,\mathcal O_X^\times)\); it is compatible if its restrictions satisfy \(s_i=g_{ij}s_j\) on \(U_i\cap U_j\). For two line-bundle descent data \(L\) and \(M\) on \(X\), the quotient \(M/L\) has index set \(I_M\times I_L\), opens \(U^M_i\cap U^L_j\), and transition units \(g^M_{ii'}(g^L_{jj'})^{-1}\). An isomorphism from \(L\) to \(M\) is a generator of \(M/L\), and it is compatible when it is a compatible generator of \(M/L\). For a morphism \(f:Y\to X\), the pullback \(f^*L\) has index set \(I_L\), opens \(f^{-1}(U_i)\), and transition units \(f^*g_{ij}\). A rigidified line-bundle datum on a group scheme \(G\) over a base \(S\) is a line-bundle datum \(L\) on \(G\) together with a compatible generator \(r\) of the pullback \(u_G^*L\), where \(u_G:S\to G\) is the unit section of \(G\). For a finite index set \(K\), a family of morphisms \(\phi_k:Y\to X\), and integers \(\epsilon_k\) (\(k\in K\)), the linear-combination datum \(L(\phi,\epsilon)\) on \(Y\) has index set \(I_L^K\), opens \(\bigcap_{k\in K}\phi_k^{-1}(U_{j_k})\), and transition units \(\prod_{k\in K}(\phi_k^* g_{j_k j'_k})^{\epsilon_k}\). For a commutative group scheme \(G\) over \(S\), the theta datum \(\Theta(G,L)\) on \(G^3=G\times_S G\times_S G\) is the linear-combination datum of \(L\) using the partial-sum morphisms \(\sigma_J^G:G^3\to G\) for subsets \(J\subseteq\{0,1,2\}\) (sending \((x_0,x_1,x_2)\) to \(\sum_{k\in J}x_k\), with the empty sum equal to the zero section) and the integer exponents \(\epsilon_J=(-1)^{3-|J|}\). A cubical structure on a commutative group scheme \(G\) with a rigidified line-bundle datum \(R=(L,r)\) is a compatible generator \(t\) of \(\Theta(G,L)\) satisfying the face equations, the two symmetry-swap equations, and the cocycle equation on \(G^4\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtBaseChangeSt -->
**Definition 1 (Base change for Gt data).** Let \(S\) and \(S'\) be schemes, let \(f:S'\to S\) be a morphism, let \(E\) be a split-extension datum over \(S\), and let \(G\) be a group scheme over \(S\) admitting a Gt datum over \(E\). Recall that a split-extension datum \(E\) over \(S\) consists of an abelian scheme \(E_B\) over \(S\), a finitely generated free abelian group \(E_X\), and a family \(O_E(\chi)\) of rigidified line-bundle data on \(E_B\) indexed by \(\chi\in E_X\), together with additive, zero, and primitive compatibility data. A Gt datum for \(G\) relative to \(E\) presents \(G\) as an extension of \(E_B\) by the split torus \(T_S(E_X)\) over \(S\) with character group \(E_X\): it consists of a flat, surjective, affine group homomorphism \(G\to E_B\), a group homomorphism \(T_S(E_X)\to G\) realizing \(T_S(E_X)\) as the kernel of \(G\to E_B\), and local coordinate data on a basis of \(E_X\) satisfying the transition, action, equivariance, and unit-normalization identities.

The base-change proposition for Gt data asserts (without proof) that for all such \(S,S',f,E,G\), there exist a split-extension datum \(E'\) over \(S'\), an additive group isomorphism \(\varphi:E_X\xrightarrow{\sim} E'_X\), and an isomorphism \(e:E'_B\xrightarrow{\sim} f^*E_B\) of \(S'\)-schemes that is a group homomorphism, such that:

1. writing \(c_e=\pi\circ e:E'_B\to E_B\) for the composition of \(e\) with the canonical projection \(\pi:f^*E_B\to E_B\), for every \(\chi\in E_X\) there exists a compatible isomorphism of line-bundle descent data
   \[
   w_\chi:c_e^*O_E(\chi)_{\mathrm{loc}}\longrightarrow O_{E'}(\varphi\chi)_{\mathrm{loc}},
   \]
   where the subscript \(\mathrm{loc}\) denotes the underlying line-bundle descent datum of a rigidified line-bundle datum;
2. the pulled-back group scheme \(f^*G\) over \(S'\) admits a Gt datum relative to \(E'\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.CubePullSt -->
**Definition 2 (Cubical pullback).** Let \(T\) and \(T'\) be schemes, let \(H\) be a commutative group scheme over \(T\), and let \(H'\) be a commutative group scheme over \(T'\). A cube map \(m:H'\to H\) consists of scheme morphisms \(F:H'\to H\), \(F_3:(H')^3\to H^3\), and \(b:T'\to T\) such that
\[
F\circ u_{H'}=u_H\circ b,\qquad
F\circ\sigma_J^{H'}=\sigma_J^H\circ F_3
\]
for every subset \(J\subseteq\{0,1,2\}\), where \(u_H\) and \(u_{H'}\) denote the unit sections and \(\sigma_J^H,\sigma_J^{H'}\) denote the partial-sum morphisms on triple products. Given a rigidified line-bundle datum \(R=(L,r)\) on \(H\), the pullback of \(L\) along \(F\) is \(F^*L\), and the pulled-back rigidification generator \(m^*r\) of \(u_{H'}^*(F^*L)\) is obtained by pulling back \(r\) along \(b\) using the identity \(F\circ u_{H'}=u_H\circ b\). Whenever \(h_L\) witnesses that \(F^*L\) is a line-bundle datum and \(h_r\) witnesses that \(m^*r\) is a compatible generator, they determine a pulled-back rigidified line-bundle datum \(R_m=(F^*L,m^*r,h_L,h_r)\) on \(H'\).

A cubical structure \(C'\) on \(H'\) with rigidified line-bundle datum \(R'=(L',r')\) is a pullback of a cubical structure \(C\) on \(H\) with \(R=(L,r)\) along \(m\) if there exists a compatible isomorphism of line-bundle descent data \(w:L'\to F^*L\) whose induced isomorphisms carry the rigidification generator \(r'\) to \(m^*r\) and the theta generator of \(C'\) to the pullback of the theta generator of \(C\) along \(F_3\). A rigidified line-bundle datum \(R=(L,r)\) on a commutative group scheme \(H\) is symmetric if the identity \(u_H\circ\mathrm{id}_T=\iota_H\circ u_H\) holds for the inversion morphism \(\iota_H:H\to H\) and there exists a compatible isomorphism \(L\to\iota_H^*L\) whose induced isomorphism on \(u_H^*L\) carries \(r\) to the pulled-back rigidification generator along \(\iota_H\).

The cubical pullback proposition asserts (without proof) that for all such \(T,T',H,H'\), every cube map \(m:H'\to H\), every rigidified line-bundle datum \(R=(L,r)\) on \(H\), and every cubical structure \(C\) on \(H\) with \(R\), there exist witnesses \(h_L\) (that \(F^*L\) is a line-bundle datum) and \(h_r\) (that \(m^*r\) is a compatible generator) such that:

1. there exists a cubical structure \(C'\) on \(H'\) with the pulled-back rigidified line-bundle datum \(R_m=(F^*L,m^*r,h_L,h_r)\) that is a pullback of \(C\) along \(m\);
2. if \(R\) is symmetric, then \(R_m\) is symmetric.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Laws3 -->
**Definition 3 (Conjunction of the base-change and cubical pullback laws).** The proposition \(\mathrm{Laws}_3\) is the conjunction of the two preceding propositions: it holds if and only if both the base-change property for Gt data (Definition 1) and the cubical pullback property (Definition 2) hold. This proposition is stated as a record of both properties without proof.
