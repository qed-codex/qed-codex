---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/DegUnif.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines the thickened coordinate data and uniformization pre-data linking a commutative group scheme over a base ring \(R\) to a Faltings–Chai degeneration datum modulo powers of an ideal \(I\subseteq R\). After introducing auxiliary four-term morphism families, coefficient vectors, thickening projections, and character-generated units, it defines: (i) a coordinate datum at level \(e\) presenting the base change to \(R/I^{e+1}\) as a torus extension of the abelian part of a pre-degeneration datum equipped with compatible theta trivializations; (ii) the characterization proposition (stated without proof) equating the existence of such coordinate data with admitting a split-extension Gt-datum; and (iii) a uniformization pre-datum assembling a generic-fiber identification, a rigidified symmetric cubical line bundle, and a compatible inverse system of coordinate data and line-bundle isomorphisms across all thickenings \(R/I^{e+1}\).

Throughout, we denote a scheme over a base and its underlying scheme by the same letter unless emphasizing the underlying scheme morphism, and write \(f\circ g\) for applying \(g\) first and then \(f\). Let \(R\) be a commutative ring (assumed to be an integral domain whenever a pre-degeneration or degeneration datum is present), let \(I\subseteq R\) be an ideal, put \(B=\operatorname{Spec}R\) and \(B_e=\operatorname{Spec}(R/I^{e+1})\) for each \(e\in\mathbb N\), and let \(\tau_e:B_e\to B\) be the closed immersion induced by \(R\to R/I^{e+1}\). For a \(B\)-scheme \(X\), write \(X_e=X\times_B B_e\) for its base change to \(B_e\), and also regard \(X_e\) as a \(B\)-scheme via \(X_e\to B_e\xrightarrow{\tau_e} B\). For consecutive levels, let \(\theta_{X,e}:X_e\to X_{e+1}\) be the canonical transition morphism of underlying schemes induced by \(R/I^{e+2}\to R/I^{e+1}\). Let \(1_B\) be the terminal \(B\)-scheme (with identity structure morphism), and for a \(B\)-scheme \(T\) let \(u_T:T\to 1_B\) be its unique structure morphism. When \(R\) is a domain, let \(F=\operatorname{Frac}R\) and let \(j_R:\operatorname{Spec}F\to B\) be the canonical morphism.

We use the following line-bundle descent conventions. A *line-bundle descent datum* \(L=(I_L,(U_i)_{i\in I_L},(g_{ij}))\) on a scheme \(X\) consists of an index set \(I_L\), open subsets \(U_i\subseteq X\), and transition units \(g_{ij}\in\Gamma(U_i\cap U_j,\mathcal O_X^\times)\); it is a *line-bundle datum* when the \(U_i\) cover \(X\), \(g_{ii}=1\), and \(g_{ij}g_{jk}=g_{ik}\) on triple intersections. A *generator* of \(L\) is a family of local units \(s_i\in\Gamma(U_i,\mathcal O_X^\times)\), and it is *compatible* if \(s_i=g_{ij}s_j\) on \(U_i\cap U_j\). For a finite index set \(K\), morphisms \(\varphi_k:Y\to X\), and integer weights \(n_k\) (\(k\in K\)), the *linear-combination datum* \(L(\varphi,n)\) on \(Y\) has index set \(I_L^K\), chart opens \(\bigcap_{k\in K}\varphi_k^{-1}(U_{j(k)})\), and transition units \(\prod_{k\in K}(\varphi_k^*g_{j(k),j'(k)})^{n_k}\); the pullback \(f^*L\) along \(f:Y\to X\) is the single-term linear combination with morphism \(f\) and weight \(1\). Generators support tensor product (\(s\cdot s'\)), pullback (\(f^*s\)), and the unit generator \(1\) of the empty linear combination. Two generators of linear combinations of \(L\) on the same scheme are *correlated* if their restrictions to every coherent common chart refinement agree. An *isomorphism* \(w:L\to M\) of line-bundle descent data on \(X\) is a generator of the quotient datum \(M/L\) (indexed by \(I_M\times I_L\) with transition units \(g^M_{ii'}(g^L_{jj'})^{-1}\)), and \(w\) is *compatible* when it is a compatible generator of \(M/L\).

A *rigidified line-bundle datum* on a group \(S\)-scheme \(G\) consists of a line-bundle datum \(L\) on \(G\) together with a compatible generator \(r\) of \(e_G^*L\), where \(e_G:S\to G\) is the unit section. For a commutative group \(S\)-scheme \(G\), let \(\sigma_J^G:G^3\to G\) (\(J\subseteq\{0,1,2\}\)) be the partial-sum morphism sending \((x_0,x_1,x_2)\) to \(\sum_{k\in J}x_k\) (with the empty sum equal to the zero section), and let \(\Theta(G,L)\) be the linear-combination datum of \(L\) along the family \((\sigma_J^G)_{J\subseteq\{0,1,2\}}\) with weights \(\epsilon_J=(-1)^{3-|J|}\). A *cubical structure* on a rigidified line-bundle datum \((L,r)\) on \(G\) is a compatible generator \(t\) of \(\Theta(G,L)\) satisfying the face, symmetry-swap, and cocycle identities.

A *pre-degeneration datum* \(D\) over \(R\) consists of: a polarized abelian variety datum over \(B\), whose underlying abelian scheme we denote by \(P\) with line-bundle datum \(L_P\) and unit section \(e_P:1_B\to P\); a finitely generated free abelian group \(X\) (the character group); an additive homomorphism \(c_D:X\to\operatorname{Hom}_B(1_B,P)\); a rigidification generator \(\mathrm{rig}_D\) of \(e_P^*L_P\); a cubical structure on \((L_P,\mathrm{rig}_D)\) with theta generator \(\mathrm{cub}_D\); a symmetric generator \(\mathrm{sym}_D\) of the linear-combination datum of \(L_P\) along \((\iota_P,\mathrm{id}_P)\) with weights \((1,-1)\) (where \(\iota_P\) is inversion on \(P\)); and generating sections \(\psi_\chi\) for \(\chi\in X\). A *degeneration datum* \(\mathcal D\) over \((R,I)\) has an underlying pre-degeneration datum \(D\) over \(R\).

For a scheme \(S\) and an additive abelian group \(X\), let \(T_S(X)\) denote the split torus over \(S\) with character group \(X\), and for \(\chi\in X\) let \(u_{S,X,\chi}\in\Gamma(T_S(X),\mathcal O^\times)\) be the canonical global character unit. A *split-extension datum* \(E\) over a scheme \(Y\) consists of an abelian scheme \(E_B\) over \(Y\), a finitely generated free abelian group \(E_X\), and rigidified line-bundle data \(O_E(\chi)\) on \(E_B\) for \(\chi\in E_X\) with additive, zero, and primitive compatibility data. A commutative group scheme \(H\) over \(Y\) *admits a Gt-datum relative to \(E\)* if there exists a presentation of \(H\) as an extension of \(E_B\) by \(T_Y(E_X)\) equipped with local coordinate, transition, action, equivariance, and unit-normalization data.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.Oφ -->
**Definition 1 (Four-term morphism family from a point and a character).** Let \(D\) be a pre-degeneration datum over \(R\) with abelian scheme \(P\) and character group \(X\). Let \(T\) be a \(B\)-scheme, let \(p:T\to P\) be a \(B\)-morphism, and let \(\chi\in X\). Write \(c_T(\chi)=c_D(\chi)\circ u_T:T\to P\) and \(0_T=e_P\circ u_T:T\to P\). The ordered quadruple \(\Phi_D(p,\chi)\) of underlying scheme morphisms \(T\to P\) is defined by
\[
\Phi_D(p,\chi)_0 = p+_P c_T(\chi),\qquad
\Phi_D(p,\chi)_1 = c_T(\chi),\qquad
\Phi_D(p,\chi)_2 = p,\qquad
\Phi_D(p,\chi)_3 = 0_T,
\]
where \(+_P\) denotes addition of \(T\)-points in the group scheme \(P\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.DegPre.prBe -->
**Definition 2 (Projection from the thickened polarized abelian scheme).** For each \(e\in\mathbb N\), let \(\pi_{P,e}:P_e\to P\) be the canonical first projection of the fiber product \(P_e=P\times_B B_e\), regarded as a \(B\)-morphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Oε -->
**Definition 3 (First four-term coefficient vector).** Define \(\epsilon=(\epsilon_0,\epsilon_1,\epsilon_2,\epsilon_3)\in\mathbb Z^4\) by
\[
\epsilon=(1,-1,-1,1).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Oinvε -->
**Definition 4 (Inverse four-term coefficient vector).** Define \(\delta=(\delta_0,\delta_1,\delta_2,\delta_3)\in\mathbb Z^4\) by
\[
\delta=(-1,1,1,-1)=-\epsilon.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.fstG -->
**Definition 5 (Projection from the thickened base change of an arbitrary \(B\)-scheme).** Let \(R\) be any commutative ring, \(I\subseteq R\) an ideal, \(e\in\mathbb N\), and \(H\) any \(B\)-scheme (no domain assumption on \(R\) and no group structure on \(H\) are required). Let \(\pi_{H,e}:H_e\to H\) be the canonical first projection of \(H_e=H\times_B B_e\), regarded as a \(B\)-morphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.charGen -->
**Definition 6 (Character-generated unit on a product with a split torus).** Let \(S\) be a scheme, \(X\) an additive abelian group, \(H\) an \(S\)-scheme, \(Z\) a scheme, \(L\) a line-bundle descent datum on \(Z\), and \(\chi\in X\). Put \(T=T_S(X)\). The *character-generated unit* \(\operatorname{ch}_{S,X,H,L}(\chi)\) is the generator of the empty linear-combination datum of \(L\) on \(T\times_S H\) whose single local unit on \(T\times_S H\) is the pullback \(\operatorname{pr}_1^* u_{S,X,\chi}\) of the character unit along the first projection \(\operatorname{pr}_1:T\times_S H\to T\). Since the index set of the empty linear combination is a singleton, there are no transition constraints.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtCoord -->
**Structure 7 (Coordinate datum for a thickened group scheme).** Let \(R\) be a domain, \(I\subseteq R\) an ideal, \(D\) a pre-degeneration datum over \(R\) (with abelian scheme \(P\), line-bundle datum \(L_P\), and character group \(X\)), \(e\in\mathbb N\), and \(G\) a commutative group scheme over \(B\). Write \(T_e=T_{B_e}(X)\). A *coordinate datum* for \(G\) at level \(e\) consists of the following data and conditions:

1. A flat, surjective, affine group homomorphism \(q:G_e\to P_e\) over \(B_e\).
2. A group homomorphism \(i:T_e\to G_e\) over \(B_e\) such that the square formed by \(i\), the structure morphism \(T_e\to B_e\), \(q\), and the unit section \(e_{P_e}:B_e\to P_e\) is Cartesian (identifying \(T_e\) with \(\ker q\)).
3. Writing \(p_g=\pi_{P,e}\circ q:G_e\to P\) (as a \(B\)-morphism), for each \(\chi\in X\) a compatible generator \(t_\chi\) of the linear-combination datum \(L_P(\Phi_D(p_g,\chi),\delta)\) on \(G_e\), where \(\Phi_D(p_g,\chi)\) is the four-term family of Definition 1 and \(\delta=(-1,1,1,-1)\) is the vector of Definition 4.
4. **Multiplicativity with cubical correction:** for all \(\chi,\chi'\in X\), let \(c_e(\chi)=c_D(\chi)\circ u_{G_e}:G_e\to P\) and let \(\alpha_{\chi,\chi'}=(c_e(\chi),c_e(\chi'),p_g):G_e\to P^3\) be the induced \(B\)-morphism. Then the product
   \[
   t_{\chi+\chi'}\cdot \alpha_{\chi,\chi'}^*(\mathrm{cub}_D)
   \]
   is correlated with the product \(t_\chi\cdot t_{\chi'}\), where \(\alpha_{\chi,\chi'}^*(\mathrm{cub}_D)\) is the pullback of the cubical theta generator \(\mathrm{cub}_D\) of \(\Theta(P,L_P)\) along the underlying scheme morphism of \(\alpha_{\chi,\chi'}\).
5. **Unit normalization:** for each \(\chi\in X\), the pullback \(e_{G_e}^* t_\chi\) of \(t_\chi\) along the unit section \(e_{G_e}:B_e\to G_e\) is correlated with the unit generator \(1\) of the empty linear combination of \(L_P\).
6. **Torus weight equivariance:** let \(\mu_i:T_e\times_{B_e} G_e\to G_e\) be the torus action \((u,x)\mapsto i(u)\cdot x\), and let \(\operatorname{pr}_2:T_e\times_{B_e} G_e\to G_e\) be the second projection. For each \(\chi\in X\), the pullback \(\mu_i^* t_\chi\) is correlated with the product
   \[
   \operatorname{ch}_{B_e,X,G_e,L_P}(\chi)\cdot \operatorname{pr}_2^* t_\chi,
   \]
   where \(\operatorname{ch}_{B_e,X,G_e,L_P}(\chi)\) is the character-generated unit of Definition 6.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtCoord.pG -->
**Definition 8 (Induced projection to the polarized abelian scheme).** Given a coordinate datum \(g\) for \(G\) at level \(e\) (Structure 7) with quotient morphism \(q:G_e\to P_e\), its induced \(B\)-morphism \(p_g:G_e\to P\) is the composite \(p_g=\pi_{P,e}\circ q\), where \(q\) is viewed as a \(B\)-morphism via \(\tau_e\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GtCoordIsGt -->
**Definition 9 (Characterization by split extensions).** Let \(R\) be a domain, \(I\subseteq R\) an ideal, \(D\) a pre-degeneration datum over \(R\) (with abelian scheme \(P\), line-bundle datum \(L_P\), and character group \(X\)), \(e\in\mathbb N\), and \(G\) a commutative group scheme over \(B\). The proposition asserts (without proof) that a coordinate datum for \(G\) at level \(e\) exists if and only if there exist a split-extension datum \(E\) over \(B_e\) (with abelian scheme \(E_B\), character group \(E_X\), and rigidified line bundles \(O_E(\cdot)\)), an isomorphism \(\beta:E_B\xrightarrow{\sim} P_e\) of \(B_e\)-schemes that is a group homomorphism, and an additive group isomorphism \(x_e:X\xrightarrow{\sim} E_X\) such that:

1. writing \(p_\beta=\pi_{P,e}\circ\beta:E_B\to P\) (as an underlying scheme morphism), for every \(\chi\in X\) there exists a compatible isomorphism of line-bundle descent data on \(E_B\),
   \[
   w_\chi : O_E(x_e\chi)_{\mathrm{loc}} \longrightarrow L_P\bigl(\Phi_D(\mathrm{id}_P,\chi)\circ p_\beta,\ \epsilon\bigr),
   \]
   where \(O_E(x_e\chi)_{\mathrm{loc}}\) is the underlying line-bundle descent datum of \(O_E(x_e\chi)\), the four-term family \(\Phi_D(\mathrm{id}_P,\chi)\circ p_\beta\) composes \(p_\beta\) first and then each entry of \(\Phi_D(\mathrm{id}_P,\chi)\), and \(\epsilon=(1,-1,-1,1)\) is the vector of Definition 3;
2. the thickened group scheme \(G_e\) admits a Gt-datum relative to \(E\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.UnifPre -->
**Structure 10 (Uniformization pre-datum).** Let \(R\) be a domain, \(I\subseteq R\) an ideal, and \(\mathcal D\) a degeneration datum over \((R,I)\) with underlying pre-degeneration datum \(D\) (abelian scheme \(P\), line-bundle datum \(L_P\), character group \(X\), rigidification \(\mathrm{rig}_D\), cubical theta generator \(\mathrm{cub}_D\), and symmetric generator \(\mathrm{sym}_D\)). Let \(A=(A_{\mathrm{ab}},g_A,L_A)\) be a polarized abelian variety datum over \(\operatorname{Spec}F\), and let \(\mathcal G\) be a commutative group scheme over \(B\). A *uniformization pre-datum* for \((\mathcal D,A,\mathcal G)\) consists of the following data and compatibilities:

1. **Smoothness and separatedness:** the structure morphism \(\mathcal G\to B\) is smooth and separated.
2. **Generic-fiber identification:** an isomorphism \(\gamma:j_R^*\mathcal G\xrightarrow{\sim} A_{\mathrm{ab}}\) of \(\operatorname{Spec}F\)-schemes that is a group homomorphism.
3. **Rigidified line bundle:** a rigidified line-bundle datum \((L_{\mathcal G},r_{\mathcal G})\) on \(\mathcal G\).
4. **Cubical structure:** a cubical structure on \((L_{\mathcal G},r_{\mathcal G})\) with theta generator \(\mathrm{cub}_{\mathcal G}\).
5. **Symmetric generator:** a compatible generator \(\mathrm{sym}_{\mathcal G}\) of the linear-combination datum of \(L_{\mathcal G}\) along \((\iota_{\mathcal G},\mathrm{id}_{\mathcal G})\) with weights \((1,-1)\) (where \(\iota_{\mathcal G}\) is inversion on \(\mathcal G\)), such that its pullback \(e_{\mathcal G}^*\mathrm{sym}_{\mathcal G}\) along the unit section \(e_{\mathcal G}:B\to\mathcal G\) is correlated with the unit generator \(1\).
6. **Generic-fiber line-bundle compatibility:** there exists a compatible isomorphism of line-bundle descent data on \(j_R^*\mathcal G\) from \(\gamma^* L_A\) to \(\pi_{\mathrm{gen}}^* L_{\mathcal G}\), where \(\pi_{\mathrm{gen}}:j_R^*\mathcal G\to\mathcal G\) is the canonical projection.
7. **Thickened coordinate data:** for every \(e\in\mathbb N\), a coordinate datum \(g_e\) for \(\mathcal G\) at level \(e\) (Structure 7), with induced projection \(p_{g_e}:\mathcal G_e\to P\) (Definition 8) and generators \(t_{e,\chi}\) (\(\chi\in X\)).
8. **Projection compatibility across levels:** for every \(e\in\mathbb N\), \(p_{g_{e+1}}\circ\theta_{\mathcal G,e}=p_{g_e}\) as underlying scheme morphisms \(\mathcal G_e\to P\).
9. **Coordinate-generator compatibility across levels:** for every \(e\in\mathbb N\) and every \(\chi\in X\), the pullback \(\theta_{\mathcal G,e}^* t_{e+1,\chi}\) is correlated with \(t_{e,\chi}\).
10. **Line-bundle isomorphisms at each level:** for every \(e\in\mathbb N\), a compatible isomorphism of line-bundle descent data on \(\mathcal G_e\),
    \[
    w_e : \pi_{\mathcal G,e}^* L_{\mathcal G} \longrightarrow p_{g_e}^* L_P.
    \]
11. **Rigidification compatibility:** for every \(e\in\mathbb N\), every pair of chart indices \((i_P,i_{\mathcal G})\) for \((L_P,L_{\mathcal G})\), and every open \(V\subseteq B_e\) contained in the pullbacks of the corresponding chart opens along \(e_{\mathcal G_e}\) and \(\tau_e\), the restriction to \(V\) satisfies
    \[
    e_{\mathcal G_e}^*(w_e)_{i_P,i_{\mathcal G}}\cdot \tau_e^*(r_{\mathcal G})_{i_{\mathcal G}} = \tau_e^*(\mathrm{rig}_D)_{i_P}.
    \]
12. **Symmetry compatibility:** for every \(e\in\mathbb N\), every coherent pair of index pairs \(j_{\mathcal G}=(j_{\mathcal G,0},j_{\mathcal G,1})\) for \(L_{\mathcal G}\) and \(j_P=(j_{P,0},j_{P,1})\) for \(L_P\) (with respect to \((\iota_{\mathcal G}\circ\pi_{\mathcal G,e},\pi_{\mathcal G,e})\) and \((\iota_P\circ p_{g_e},p_{g_e})\)), and every open \(V\subseteq\mathcal G_e\) contained in the relevant chart opens, the restriction to \(V\) satisfies
    \[
    p_{g_e}^*(\mathrm{sym}_D)_{j_P}\cdot (w_e)_{j_{P,1},j_{\mathcal G,1}} = \iota_{\mathcal G_e}^*(w_e)_{j_{P,0},j_{\mathcal G,0}}\cdot \pi_{\mathcal G,e}^*(\mathrm{sym}_{\mathcal G})_{j_{\mathcal G}}.
    \]
13. **Cubical compatibility:** for every \(e\in\mathbb N\), every \(B_e\)-scheme \(T\), every triple of \(B_e\)-morphisms \(x=(x_0,x_1,x_2):T\to\mathcal G_e^3\), every coherent pair of index families \(j_{\mathcal G}=(j_{\mathcal G,J})\) for \(L_{\mathcal G}\) and \(j_P=(j_{P,J})\) for \(L_P\) indexed by subsets \(J\subseteq\{0,1,2\}\), and every open \(V\subseteq T\) contained in the relevant chart opens, the restriction to \(V\) satisfies
    \[
    (p_{g_e}^{\times 3}\circ x)^*(\mathrm{cub}_D)_{j_P}
    =
    \left(\prod_{J\subseteq\{0,1,2\}} (\sigma_J^{\mathcal G_e}\circ x)^*(w_e)_{j_{P,J},j_{\mathcal G,J}}^{(-1)^{3-|J|}}\right)
    \cdot
    (\pi_{\mathcal G,e}^{\times 3}\circ x)^*(\mathrm{cub}_{\mathcal G})_{j_{\mathcal G}}.
    \]
14. **Level compatibility of the isomorphisms \(w_e\):** for every \(e\in\mathbb N\), every pair of chart indices \((i_P,i_{\mathcal G})\), and every open \(V\subseteq\mathcal G_e\) contained in the relevant chart opens, the restriction to \(V\) satisfies \(\theta_{\mathcal G,e}^*(w_{e+1})_{i_P,i_{\mathcal G}}=(w_e)_{i_P,i_{\mathcal G}}\).
