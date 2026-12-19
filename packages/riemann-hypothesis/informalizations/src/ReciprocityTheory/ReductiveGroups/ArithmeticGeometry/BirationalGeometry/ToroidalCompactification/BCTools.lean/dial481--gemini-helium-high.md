---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/BCTools.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects base-change utility statements and lemmas used in toroidal compactifications and degeneration data. It opens by formulating two base-change propositions — pullback existence for torsion points of a degeneration datum and pullback of polarized ring actions on abelian schemes — without proving them. It then proves three basic properties of group-scheme pullback squares (congruence, pullback along a group isomorphism, and uniqueness up to group isomorphism), constructs chart-level line-bundle pullbacks and deduces stability of line bundles under pullback as well as symmetry and transitivity of chart-based line-bundle isomorphism, establishes two stalk-germ identities for corresponding and pulled-back line-bundle generators, and finally relates field-valued generator comparison relations to stalk-germ identities over the spectrum of a field, proving their invariance under compatible pullback triangles.

## Background and Notation

Composition of morphisms is written in standard order: for morphisms \(\alpha : T_1 \to T_2\) and \(\beta : T_2 \to T_3\), we write \(\beta \circ \alpha : T_1 \to T_3\). For any scheme \(T\) and open subset \(V \subseteq T\), we write \(\Gamma(T, V)\) for the commutative ring of sections on \(V\), \(\Gamma(T, V)^\times\) for its group of units, and \(\mathcal{O}_{T, v}\) for the stalk of the structure sheaf at a point \(v \in T\), with unit group \(\mathcal{O}_{T, v}^\times\). When \(V = T\) is the whole space, we also write \(\top\) for \(T\) as the top element of the lattice of open subsets.

### Schemes, Restrictions, Germs, and Group Objects

- **Restriction and pullback of units.** For open subsets \(V' \subseteq V\) of a scheme \(T\), write \(\operatorname{res}_{V' \subseteq V} : \Gamma(T, V)^\times \to \Gamma(T, V')^\times\) for the restriction homomorphism induced on units by the structure sheaf. For a scheme morphism \(\alpha : T' \to T\) and an open subset \(V \subseteq T\), write \(\alpha^\sharp_V : \Gamma(T, V) \to \Gamma(T', \alpha^{-1}(V))\) for the ring homomorphism on sections, \(\alpha^\sharp_{V, V'} : \Gamma(T, V) \to \Gamma(T', V')\) for its composition with restriction to an open \(V' \subseteq \alpha^{-1}(V)\), and \(\alpha^*_V : \Gamma(T, V)^\times \to \Gamma(T', \alpha^{-1}(V))^\times\) for the induced group homomorphism on units.
- **Germs and the unit-germ homomorphism.** For a point \(v\) in an open subset \(V \subseteq T\), write \(\operatorname{germ}_{V, v} : \Gamma(T, V) \to \mathcal{O}_{T, v}\) for the canonical germ ring homomorphism. For any scheme morphism \(\alpha : T' \to T\), point \(v' \in T'\), and open subset \(V \subseteq T\), define the group homomorphism
  \[
  \operatorname{gm}_{\alpha, v', V} : \Gamma(T, V)^\times \longrightarrow \mathcal{O}_{T', v'}^\times
  \]
  by sending a unit \(u \in \Gamma(T, V)^\times\) to the image of \(\alpha^*_V(u)\) under the unit map induced by \(\operatorname{germ}_{\alpha^{-1}(V), v'}\) whenever \(\alpha(v') \in V\), and to \(1\) whenever \(\alpha(v') \notin V\). From naturality of \(\alpha^\sharp\), functoriality of restriction, and compatibility of germs with restriction, this satisfies:
  1. *(Restriction invariance.)* If \(V' \subseteq V\) and \(\alpha(v') \in V'\), then \(\operatorname{gm}_{\alpha, v', V'}(\operatorname{res}_{V' \subseteq V}(u)) = \operatorname{gm}_{\alpha, v', V}(u)\).
  2. *(Composition.)* For \(\alpha_1 : T'' \to T'\), \(\alpha_2 : T' \to T\), \(v'' \in T''\), and \(\alpha_2(\alpha_1(v'')) \in V\), \(\operatorname{gm}_{\alpha_1, v'', \alpha_2^{-1}(V)}((\alpha_2)^*_V(u)) = \operatorname{gm}_{\alpha_2 \circ \alpha_1, v'', V}(u)\).
  3. *(Separating property.)* Because the structure sheaf is a sheaf, two units \(u_1, u_2 \in \Gamma(T, V)^\times\) are equal if and only if \(\operatorname{gm}_{\mathrm{id}_T, v, V}(u_1) = \operatorname{gm}_{\mathrm{id}_T, v, V}(u_2)\) for every \(v \in V\).
- **Affine spectra.** For a commutative ring \(R_0\), write \(\operatorname{Sp}(R_0) := \operatorname{Spec}(R_0)\), and for a ring homomorphism \(\rho : R_0 \to R_1\), write \(\operatorname{sp}(\rho) : \operatorname{Sp}(R_1) \to \operatorname{Sp}(R_0)\) for the induced morphism of affine schemes. When \(R_0\) is a field, \(\operatorname{Sp}(R_0)\) is a singleton whose unique point is the zero ideal \((0)\).
- **Slice categories and group objects.** For a base scheme \(S\), let \(\operatorname{Over}(S)\) be the slice category of schemes over \(S\). For an object \(G \in \operatorname{Over}(S)\), write \(\underline{G}\) for its underlying scheme and \(\pi_G : \underline{G} \to S\) for its structure morphism; for a morphism \(\tau : G_1 \to G_2\) in \(\operatorname{Over}(S)\), write \(\underline{\tau} : \underline{G_1} \to \underline{G_2}\) for its underlying scheme morphism. The terminal object is \(\mathbf{1}_S := (S, \mathrm{id}_S)\), and for any \(T \in \operatorname{Over}(S)\) we write \(!_T : T \to \mathbf{1}_S\) for the unique morphism. Binary products in \(\operatorname{Over}(S)\) are fiber products \(G_1 \times_S G_2\) with projections \(\mathrm{pr}_1, \mathrm{pr}_2\), and we write \(\langle \tau_1, \tau_2 \rangle : T \to G_1 \times_S G_2\) for the pairing morphism. We also write \(G^{\times n}\) for iterated products (in particular \(G^2 = G \times_S G\), \(G^3 = G \times_S (G \times_S G)\), \(G^4 = G \times_S (G \times_S (G \times_S G))\)) with coordinate projections \(\mathrm{pr}^{(n)}_0, \dots, \mathrm{pr}^{(n)}_{n-1}\).

  A *group object* \(G\) in \(\operatorname{Over}(S)\) carries multiplication \(\mu_G : G^2 \to G\), unit \(\eta_G : \mathbf{1}_S \to G\), and inverse \(\iota_G : G \to G\) satisfying the group axioms. Write \(\sigma_G := \underline{\eta_G} : S \to \underline{G}\) for its unit section. For any \(T \in \operatorname{Over}(S)\), the morphism set \(\operatorname{Hom}_{\operatorname{Over}(S)}(T, G)\) becomes a group with product \(a \cdot b := \mu_G \circ \langle a, b \rangle\) (also written \(\operatorname{padd}_G(a, b)\) when \(G\) is commutative) and identity \(0_{G, T} := \eta_G \circ !_T\). For a tuple \(\mathbf{x} = (x_0, \dots, x_{n-1})\) of morphisms \(T \to G\) and a subset \(I \subseteq \{0, \dots, n-1\}\), write \(\operatorname{psum}_G(\mathbf{x}, I) : T \to G\) for the iterated sum \(\operatorname{padd}_G(x_{i_1}, \operatorname{padd}_G(\cdots, \operatorname{padd}_G(x_{i_\ell}, 0_{G, T})\cdots))\) where \(i_1 < \dots < i_\ell\) are the elements of \(I\). A morphism \(\tau : G_1 \to G_2\) between group objects over \(S\) is a *monoid homomorphism* (group-scheme homomorphism) if \(\tau \circ \eta_{G_1} = \eta_{G_2}\) and \(\tau \circ \mu_{G_1} = \mu_{G_2} \circ (\tau \times_S \tau)\). For a base-change morphism \(f : S' \to S\), write \(f^* G := (\underline{G} \times_S S', \mathrm{pr}_2) \in \operatorname{Over}(S')\) for the pullback object, equipped with its first projection \(\mathrm{pr}_1 : \underline{f^* G} \to \underline{G}\).
- **Group pullbacks.** Given a base morphism \(f : S' \to S\), group objects \(G \in \operatorname{Over}(S)\) and \(G' \in \operatorname{Over}(S')\), and a scheme morphism \(\varphi : \underline{G'} \to \underline{G}\), the predicate \(\operatorname{IsGrpPullback}(G', G, f, \varphi)\) asserts:
  1. The square with top \(\varphi : \underline{G'} \to \underline{G}\), left \(\pi_{G'} : \underline{G'} \to S'\), right \(\pi_G : \underline{G} \to S\), and bottom \(f : S' \to S\) is a pullback square of schemes (so in particular \(\pi_G \circ \varphi = f \circ \pi_{G'}\)).
  2. For every \(T \in \operatorname{Over}(S')\), every \(a, b : T \to G'\), and every \(a_0, b_0 : (\underline{T}, f \circ \pi_T) \to G\) satisfying \(\underline{a_0} = \varphi \circ \underline{a}\) and \(\underline{b_0} = \varphi \circ \underline{b}\), we have \(\underline{a_0 \cdot b_0} = \varphi \circ \underline{a \cdot b}\).

  For any \(a : T \to G'\), the equality \(\pi_G \circ \varphi = f \circ \pi_{G'}\) induces a canonical push-forward morphism \(a_\varphi : (\underline{T}, f \circ \pi_T) \to G\) with underlying scheme morphism \(\varphi \circ \underline{a}\).

### Chart-Based Line Bundles, Generators, and Isomorphisms

- **Line-bundle presentations.** A *line-bundle presentation* \(L\) on a scheme \(X\) consists of a chart index type \(\mathcal{I}_L\), a family of open subsets \(U^L_i \subseteq X\) (\(i \in \mathcal{I}_L\)), and transition units \(\gamma^L_{i, i'} \in \Gamma(X, U^L_i \cap U^L_{i'})^\times\) (\(i, i' \in \mathcal{I}_L\)). It satisfies the *line-bundle condition* \(L.\mathrm{IsLB}\) if:
  1. *(Cover.)* \(\bigcup_{i \in \mathcal{I}_L} U^L_i = X\).
  2. *(Normalization.)* For every \(i \in \mathcal{I}_L\), \(\operatorname{res}_{U^L_i \subseteq U^L_i \cap U^L_i}(\gamma^L_{i, i}) = 1\).
  3. *(Cocycle.)* For every \(i_1, i_2, i_3 \in \mathcal{I}_L\), on \(U^L_{i_1} \cap U^L_{i_2} \cap U^L_{i_3}\) we have \(\operatorname{res}(\gamma^L_{i_1, i_2}) \cdot \operatorname{res}(\gamma^L_{i_2, i_3}) = \operatorname{res}(\gamma^L_{i_1, i_3})\).

  In particular, if \(L.\mathrm{IsLB}\) holds, then every point of \(X\) lies in some \(U^L_i\); for any \(\alpha : Y \to X\) and \(y \in Y\), \(\operatorname{gm}_{\alpha, y, U^L_i \cap U^L_i}(\gamma^L_{i, i}) = 1\) whenever \(\alpha(y) \in U^L_i\); and \(\operatorname{gm}_{\alpha, y, U^L_{i_1} \cap U^L_{i_2}}(\gamma^L_{i_1, i_2}) \cdot \operatorname{gm}_{\alpha, y, U^L_{i_2} \cap U^L_{i_3}}(\gamma^L_{i_2, i_3}) = \operatorname{gm}_{\alpha, y, U^L_{i_1} \cap U^L_{i_3}}(\gamma^L_{i_1, i_3})\) whenever \(\alpha(y) \in U^L_{i_1} \cap U^L_{i_2} \cap U^L_{i_3}\).
- **Sections, generators, and isomorphisms.** A *section* \(s \in \operatorname{Sec}(L)\) is a family \(s_i \in \Gamma(X, U^L_i)\) satisfying \(\operatorname{res}(s_i) = \gamma^L_{i, i'} \cdot \operatorname{res}(s_{i'})\) on \(U^L_i \cap U^L_{i'}\) for all \(i, i' \in \mathcal{I}_L\) (here treating \(\gamma^L_{i, i'}\) as an element of \(\Gamma(X, U^L_i \cap U^L_{i'})\)). A *generator* \(t \in \operatorname{Gen}(L)\) is a family of units \(t_i \in \Gamma(X, U^L_i)^\times\); it is *generating* (written \(t.\mathrm{IsGen}\)) if \(\operatorname{res}(t_i) = \gamma^L_{i, i'} \cdot \operatorname{res}(t_{i'})\) on \(U^L_i \cap U^L_{i'}\) for all \(i, i' \in \mathcal{I}_L\).

  For two presentations \(L_1, L_2\) on \(X\), define the *quotient presentation* \(\operatorname{div}(L_2, L_1)\) with index type \(\mathcal{I}_{L_2} \times \mathcal{I}_{L_1}\), opens \(U^{\operatorname{div}(L_2, L_1)}_{(i_2, i_1)} := U^{L_2}_{i_2} \cap U^{L_1}_{i_1}\), and transition units
  \[
  \gamma^{\operatorname{div}(L_2, L_1)}_{(i_2, i_1), (i'_2, i'_1)} := \operatorname{res}(\gamma^{L_2}_{i_2, i'_2}) \cdot \operatorname{res}(\gamma^{L_1}_{i_1, i'_1})^{-1}
  \]
  on \((U^{L_2}_{i_2} \cap U^{L_1}_{i_1}) \cap (U^{L_2}_{i'_2} \cap U^{L_1}_{i'_1})\). An *isomorphism datum* \(\omega \in \operatorname{Iso}(L_1, L_2)\) is a generator of \(\operatorname{div}(L_2, L_1)\) (note the order: \(L_2\) in the numerator, \(L_1\) in the denominator). We write \(\operatorname{LBIso}(L_1, L_2)\) for the proposition that there exists a generating \(\omega \in \operatorname{Iso}(L_1, L_2)\).
- **Linear combinations and pullbacks.** Given a presentation \(L\) on \(X\), a finite type \(K\), a family of scheme morphisms \(\xi : K \to (Y \to X)\) (writing \(\xi_k : Y \to X\)), and an integer weight function \(\varepsilon : K \to \mathbb{Z}\), for each index assignment \(j : K \to \mathcal{I}_L\) define the open subset
  \[
  W^L_{\xi, j} := \bigcap_{k \in K} \xi_k^{-1}(U^L_{j(k)}) \subseteq Y.
  \]
  The *linear combination* \(L.\mathrm{LinComb}(\xi, \varepsilon)\) on \(Y\) has index type \(K \to \mathcal{I}_L\), open charts \(W^L_{\xi, j}\), and transition units
  \[
  \gamma_{j, j'} := \prod_{k \in K} \operatorname{res}\!\left(\xi_k^*(\gamma^L_{j(k), j'(k)})\right)^{\varepsilon(k)} \in \Gamma(Y, W^L_{\xi, j} \cap W^L_{\xi, j'})^\times.
  \]
  By the homomorphism, restriction-invariance, and composition properties of \(\operatorname{gm}\), for any \(\alpha : Z \to Y\) and \(v \in Z\) with \(\alpha(v) \in W^L_{\xi, j} \cap W^L_{\xi, j'}\), we have
  \[
  \operatorname{gm}_{\alpha, v, W^L_{\xi, j} \cap W^L_{\xi, j'}}(\gamma_{j, j'}) = \prod_{k \in K} \operatorname{gm}_{\xi_k \circ \alpha, v, U^L_{j(k)} \cap U^L_{j'(k)}}(\gamma^L_{j(k), j'(k)})^{\varepsilon(k)}.
  \]
  For a single morphism \(\kappa : Y \to X\), the *pullback* \(\kappa^* L\) is the special case \(L.\mathrm{LinComb}(() \mapsto \kappa, () \mapsto 1)\) indexed by the one-point type \(\{\star\}\). Thus \(y \in U^{\kappa^* L}_J \iff \kappa(y) \in U^L_{J(\star)}\), and for \(\alpha : Z \to Y\) and \(v \in Z\) with \(\alpha(v) \in U^{\kappa^* L}_J \cap U^{\kappa^* L}_{J'}\), the transition germ equals \(\operatorname{gm}_{\kappa \circ \alpha, v, U^L_{J(\star)} \cap U^L_{J'(\star)}}(\gamma^L_{J(\star), J'(\star)})\).

  Given \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\) and \(h : Z \to Y\), define the *pulled-back generator* \(\operatorname{pullGen}(L, \xi, \varepsilon, t, h) \in \operatorname{Gen}(L.\mathrm{LinComb}(k \mapsto \xi_k \circ h, \varepsilon))\) by setting its \(j\)-component to \(\operatorname{res}_{W^L_{\xi \circ h, j} \subseteq h^{-1}(W^L_{\xi, j})}(h^*_{W^L_{\xi, j}}(t_j))\). Given \(t_1 \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi_1, \varepsilon_1))\) and \(t_2 \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi_2, \varepsilon_2))\) on finite types \(K_1, K_2\), their *product* \(\operatorname{mulGen}(t_1, t_2)\) is the generator on \(K_1 \sqcup K_2\) given by multiplying the restrictions of \((t_1)_{j \circ \mathrm{inl}}\) and \((t_2)_{j \circ \mathrm{inr}}\); the *inverse* \(\operatorname{invGen}(t)\) on weight \(-\varepsilon\) has components \(t_j^{-1}\); and the *empty generator* \(\operatorname{oneGen}(L)\) on the empty index type \(\emptyset\) has constant component \(1\).
- **Coherence, correspondence, and generator maps.** An assignment \(j : K \to \mathcal{I}_L\) is *coherent* for \(\xi\) (written \(\operatorname{Coh}(L, \xi, j)\)) if \(\xi_{k_1} = \xi_{k_2}\) implies \(j(k_1) = j(k_2)\). Two generators \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\) and \(t' \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi', \varepsilon'))\) *correspond* (written \(\operatorname{Gen.Corr}(L, \xi, \varepsilon, \xi', \varepsilon', t, t')\)) if for all coherent assignments \(j : K \to \mathcal{I}_L\) and \(j' : K' \to \mathcal{I}_L\) satisfying \(\xi_k = \xi'_{k'} \implies j(k) = j'(k')\), the restrictions of \(t_j\) and \(t'_{j'}\) agree on \(W^L_{\xi, j} \cap W^L_{\xi', j'}\).

  An isomorphism datum \(\omega \in \operatorname{Iso}(L_1, L_2)\) induces an isomorphism datum \(\operatorname{linCombIso}(\omega, \xi, \varepsilon) \in \operatorname{Iso}(L_1.\mathrm{LinComb}(\xi, \varepsilon), L_2.\mathrm{LinComb}(\xi, \varepsilon))\) whose \((j_2, j_1)\)-component is \(\prod_{k \in K} \operatorname{res}(\xi_k^*(\omega_{j_2(k), j_1(k)}))^{\varepsilon(k)}\). Given \(\omega \in \operatorname{Iso}(L_1, L_2)\), \(t_1 \in \operatorname{Gen}(L_1)\), and \(t_2 \in \operatorname{Gen}(L_2)\), the predicate \(\operatorname{Gen.Maps}(\omega, t_1, t_2)\) asserts that for every \((i_2, i_1) \in \mathcal{I}_{L_2} \times \mathcal{I}_{L_1}\), we have \(\operatorname{res}((t_2)_{i_2}) = \omega_{i_2, i_1} \cdot \operatorname{res}((t_1)_{i_1})\) on \(U^{L_2}_{i_2} \cap U^{L_1}_{i_1}\).

  We also need two pullback constructions for generators:
  1. *(\(\operatorname{MapsAt}\)).* Let \(X, X', Y\) be schemes, let \(L\) on \(X\) and \(L'\) on \(X'\) be line-bundle presentations, let \(K_0\) be a finite type, let \(\zeta : K_0 \to (X' \to X)\) be a family of morphisms (writing \(\zeta_k : X' \to X\)), let \(\omega \in \operatorname{Iso}(L', L.\mathrm{LinComb}(\zeta, k \mapsto 1))\), let \(\kappa_0 : Y \to X'\), and let \(n_0 \in \mathbb{Z}\). For any \(j_{\mathrm{in}} : K_0 \to \mathcal{I}_L\) and \(j_{\mathrm{out}} \in \mathcal{I}_{L'}\), put
     \[
     U_{\mathrm{div}}(j_{\mathrm{in}}, j_{\mathrm{out}}) := U^{\operatorname{div}(L.\mathrm{LinComb}(\zeta, k \mapsto 1),\, L')}_{(j_{\mathrm{in}}, j_{\mathrm{out}})} = W^L_{\zeta, j_{\mathrm{in}}} \cap U^{L'}_{j_{\mathrm{out}}} \subseteq X'.
     \]
     Then \(\kappa_0^{-1}(U_{\mathrm{div}}(j_{\mathrm{in}}, j_{\mathrm{out}})) \subseteq W^L_{k \mapsto \zeta_k \circ \kappa_0, j_{\mathrm{in}}}\) and \(\kappa_0^{-1}(U_{\mathrm{div}}(j_{\mathrm{in}}, j_{\mathrm{out}})) \subseteq W^{L'}_{() \mapsto \kappa_0, () \mapsto j_{\mathrm{out}}}\). Given generators \(t_{\mathrm{in}} \in \operatorname{Gen}(L'.\mathrm{LinComb}(() \mapsto \kappa_0, () \mapsto n_0))\) and \(t_{\mathrm{out}} \in \operatorname{Gen}(L.\mathrm{LinComb}(k \mapsto \zeta_k \circ \kappa_0, () \mapsto n_0))\), the predicate
     \[
     \operatorname{MapsAt}(L, L', \zeta, \omega, \kappa_0, n_0, t_{\mathrm{in}}, t_{\mathrm{out}})
     \]
     asserts that for all \(j_{\mathrm{in}} : K_0 \to \mathcal{I}_L\) and \(j_{\mathrm{out}} \in \mathcal{I}_{L'}\), we have in \(\Gamma(Y, \kappa_0^{-1}(U_{\mathrm{div}}(j_{\mathrm{in}}, j_{\mathrm{out}})))^\times\):
     \[
     \operatorname{res}_{\kappa_0^{-1}(U_{\mathrm{div}}) \subseteq W^L_{k \mapsto \zeta_k \circ \kappa_0, j_{\mathrm{in}}}}\!\left((t_{\mathrm{out}})_{j_{\mathrm{in}}}\right)
     = \left((\kappa_0)^*_{U_{\mathrm{div}}}\!\left(\omega_{j_{\mathrm{in}}, j_{\mathrm{out}}}\right)\right)^{n_0} \cdot \operatorname{res}_{\kappa_0^{-1}(U_{\mathrm{div}}) \subseteq W^{L'}_{() \mapsto \kappa_0, () \mapsto j_{\mathrm{out}}}}\!\left((t_{\mathrm{in}})_{() \mapsto j_{\mathrm{out}}}\right),
     \]
     where \(U_{\mathrm{div}} := U_{\mathrm{div}}(j_{\mathrm{in}}, j_{\mathrm{out}})\).
  2. *(\(\operatorname{pullAlong}\)).* Let \(X, X', Y, Y'\) be schemes, let \(L\) be a presentation on \(X\), let \(K\) be a finite type, let \(\Psi : X' \to X\) and \(h : Y' \to Y\) be morphisms, let \(\xi : K \to (Y \to X)\) and \(\xi' : K \to (Y' \to X')\) satisfy \(h_\xi : \Psi \circ \xi'_k = \xi_k \circ h\) for all \(k \in K\), let \(\varepsilon : K \to \mathbb{Z}\), and let \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\). For any assignment \(J_0 : K \to \mathcal{I}_{\Psi^* L}\) (where \(\mathcal{I}_{\Psi^* L}\) consists of maps \(\{\star\} \to \mathcal{I}_L\)), write \(J_{0,\star} : K \to \mathcal{I}_L\) for \(k \mapsto J_0(k)(\star)\). By \(h_\xi\), we have \(W^{\Psi^* L}_{\xi', J_0} \subseteq h^{-1}(W^L_{\xi, J_{0,\star}})\). Define
     \[
     \operatorname{pullAlong}(L, \Psi, h, \xi, \varepsilon, \xi', h_\xi, t) \in \operatorname{Gen}\!\left((\Psi^* L).\mathrm{LinComb}(\xi', \varepsilon)\right)
     \]
     componentwise by
     \[
     \operatorname{pullAlong}(L, \Psi, h, \xi, \varepsilon, \xi', h_\xi, t)_{J_0}
     := \operatorname{res}_{W^{\Psi^* L}_{\xi', J_0} \subseteq h^{-1}(W^L_{\xi, J_{0,\star}})}\!\left(h^*_{W^L_{\xi, J_{0,\star}}}(t_{J_{0,\star}})\right).
     \]
- **Chart pullbacks and triangles.** A *chart pullback* \(\operatorname{ChartPull}(L'_1, L_1, h)\) for presentations \(L'_1\) on \(Y'\), \(L_1\) on \(Y\), and a morphism \(h : Y' \to Y\) consists of a map \(\mathrm{idx} : \mathcal{I}_{L'_1} \to \mathcal{I}_{L_1}\) such that \(U^{L'_1}_i \subseteq h^{-1}(U^{L_1}_{\mathrm{idx}(i)})\) for all \(i\), and for all \(y' \in U^{L'_1}_i \cap U^{L'_1}_{i'}\),
  \[
  \operatorname{gm}_{\mathrm{id}_{Y'}, y', U^{L'_1}_i \cap U^{L'_1}_{i'}}(\gamma^{L'_1}_{i, i'}) = \operatorname{gm}_{h, y', U^{L_1}_{\mathrm{idx}(i)} \cap U^{L_1}_{\mathrm{idx}(i')}}(\gamma^{L_1}_{\mathrm{idx}(i), \mathrm{idx}(i')}).
  \]
  We use three previously established facts:
  1. If \(\operatorname{ChartPull}(L'_1, L_1, h)\) and \(\operatorname{ChartPull}(L'_2, L_2, h)\) exist, then \(\operatorname{LBIso}(L_1, L_2) \implies \operatorname{LBIso}(L'_1, L'_2)\) (pulling back the isomorphism datum along \(h\) and checking the generating relation on stalks).
  2. For any \(L\) on \(X\) and morphisms \(\kappa, h : X' \to X\) with \(h = \kappa\), there is a chart pullback \(\operatorname{ChartPull}(\kappa^* L, L, h)\) sending \(J : \{\star\} \to \mathcal{I}_L\) to \(J(\star)\).
  3. Given \(\omega \in \operatorname{Iso}(L', \kappa^* L)\) for \(\kappa : X' \to X\), any \(\alpha : Y \to X'\), \(y \in Y\), \(j \in \mathcal{I}_L\), and \(j' \in \mathcal{I}_{L'}\), define the stalk unit
     \[
     \operatorname{gw}_{\omega, \alpha, y, j, j'} := \operatorname{gm}_{\alpha, y, U^{\kappa^* L}_{() \mapsto j} \cap U^{L'}_{j'}}(\omega_{() \mapsto j, j'}) \in \mathcal{O}_{Y, y}^\times.
     \]
     The *pointwise generating condition* \(\operatorname{PGen}(\omega)\) asserts that for every scheme \(Y\), every \(\alpha : Y \to X'\), \(y \in Y\), \(j_1, j_2 \in \mathcal{I}_L\), \(j'_1, j'_2 \in \mathcal{I}_{L'}\) with \(\kappa(\alpha(y)) \in U^L_{j_1} \cap U^L_{j_2}\) and \(\alpha(y) \in U^{L'}_{j'_1} \cap U^{L'}_{j'_2}\),
     \[
     \operatorname{gw}_{\omega, \alpha, y, j_1, j'_1} = \operatorname{gm}_{\kappa \circ \alpha, y, U^L_{j_1} \cap U^L_{j_2}}(\gamma^L_{j_1, j_2}) \cdot \operatorname{gm}_{\alpha, y, U^{L'}_{j'_1} \cap U^{L'}_{j'_2}}(\gamma^{L'}_{j'_1, j'_2})^{-1} \cdot \operatorname{gw}_{\omega, \alpha, y, j_2, j'_2}.
     \]
     By the separating property of \(\operatorname{gm}\), \(\omega.\mathrm{IsGen} \iff \operatorname{PGen}(\omega)\).

  Given \(\omega \in \operatorname{Iso}(L', \kappa^* L)\), finite \(K\), \(\xi' : K \to (Y' \to X')\), \(\xi : K \to (Y \to X)\), \(\varepsilon : K \to \mathbb{Z}\), \(t' \in \operatorname{Gen}(L'.\mathrm{LinComb}(\xi', \varepsilon))\), \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\), and \(h : Y' \to Y\), the predicate \(\operatorname{PMaps}(\omega, \xi', \xi, \varepsilon, t', t, h)\) asserts that for every scheme \(Z\), every \(q : Z \to Y'\), \(v \in Z\), \(j : K \to \mathcal{I}_L\), and \(j' : K \to \mathcal{I}_{L'}\) with \(\kappa(\xi'_k(q(v))) \in U^L_{j(k)}\) and \(\xi'_k(q(v)) \in U^{L'}_{j'(k)}\) for all \(k \in K\),
  \[
  \operatorname{gm}_{h \circ q, v, W^L_{\xi, j}}(t_j) = \left(\prod_{k \in K} \operatorname{gw}_{\omega, \xi'_k \circ q, v, j(k), j'(k)}^{\varepsilon(k)}\right) \cdot \operatorname{gm}_{q, v, W^{L'}_{\xi', j'}}(t'_{j'}).
  \]
  Finally, for composable morphisms \(\kappa' : X'' \to X'\) and \(\kappa : X' \to X\), and isomorphism data \(\omega \in \operatorname{Iso}(L', \kappa^* L)\), \(\omega' \in \operatorname{Iso}(L'', (\kappa')^* L')\), and \(\omega'' \in \operatorname{Iso}(L'', (\kappa \circ \kappa')^* L)\), the *triangle compatibility condition* \(\operatorname{Tri}(\omega, \omega', \omega'')\) asserts that for every scheme \(Y\), every \(\alpha : Y \to X''\), \(y \in Y\), \(j \in \mathcal{I}_L\), \(i \in \mathcal{I}_{L'}\), and \(j'' \in \mathcal{I}_{L''}\) with \(\kappa(\kappa'(\alpha(y))) \in U^L_j\), \(\kappa'(\alpha(y)) \in U^{L'}_i\), and \(\alpha(y) \in U^{L''}_{j''}\),
  \[
  \operatorname{gw}_{\omega'', \alpha, y, j, j''} = \operatorname{gw}_{\omega, \kappa' \circ \alpha, y, j, i} \cdot \operatorname{gw}_{\omega', \alpha, y, i, j''}.
  \]
  Previously established results show:
  - *(Composition existence.)* If \(L, L', L''\) satisfy \(\mathrm{IsLB}\) and \(\omega, \omega'\) satisfy \(\operatorname{PGen}\), then there exists \(\omega'' \in \operatorname{Iso}(L'', (\kappa \circ \kappa')^* L)\) such that \(\operatorname{Tri}(\omega, \omega', \omega'')\).
  - *(Preservation of \(\operatorname{PGen}\)).* If \(\operatorname{Tri}(\omega, \omega', \omega'')\), \(L'.\mathrm{IsLB}\), \(\operatorname{PGen}(\omega)\), and \(\operatorname{PGen}(\omega')\), then \(\operatorname{PGen}(\omega'')\).
  - *(Product formula.)* If \(\operatorname{Tri}(\omega, \omega', \omega'')\) and \(\kappa' \circ \xi''_k = \xi'_k \circ h'\) for all \(k \in K\) (where \(h' : Y'' \to Y'\)), then for any \(q : Z \to Y''\), \(v \in Z\), and covering tuples \(j : K \to \mathcal{I}_L\), \(i : K \to \mathcal{I}_{L'}\), \(j'' : K \to \mathcal{I}_{L''}\),
    \[
    \prod_{k \in K} \operatorname{gw}_{\omega'', \xi''_k \circ q, v, j(k), j''(k)}^{\varepsilon(k)} = \left(\prod_{k \in K} \operatorname{gw}_{\omega, \xi'_k \circ h' \circ q, v, j(k), i(k)}^{\varepsilon(k)}\right) \cdot \left(\prod_{k \in K} \operatorname{gw}_{\omega', \xi''_k \circ q, v, i(k), j''(k)}^{\varepsilon(k)}\right).
    \]
- **Cubical structures.** For a commutative group object \(G \in \operatorname{Over}(S)\), a *rigidified line bundle* on \(G\) consists of \(L\) on \(\underline{G}\) satisfying \(L.\mathrm{IsLB}\) together with a generating section \(r_0 \in \operatorname{Gen}(\sigma_G^* L)\). Given another commutative group object \(G' \in \operatorname{Over}(S')\) and scheme morphisms \(\Psi : \underline{G'} \to \underline{G}\) and \(f_S : S' \to S\) satisfying the unit-section compatibility \(h_e : \Psi \circ \sigma_{G'} = \sigma_G \circ f_S\), define the pulled-back rigidification
  \[
  \operatorname{rigPullOf}(\Psi, f_S, h_e, L, r_0) \in \operatorname{Gen}\!\left(\sigma_{G'}^*(\Psi^* L)\right)
  \]
  componentwise: for each \(J_{\mathrm{rig}} : \{\star\} \to (\{\star\} \to \mathcal{I}_L)\), by \(h_e\) we have \(U^{\sigma_{G'}^*(\Psi^* L)}_{J_{\mathrm{rig}}} \subseteq f_S^{-1}\bigl(U^{\sigma_G^* L}_{() \mapsto J_{\mathrm{rig}}(\star)(\star)}\bigr)\), and we set
  \[
  \operatorname{rigPullOf}(\Psi, f_S, h_e, L, r_0)_{J_{\mathrm{rig}}}
  := \operatorname{res}_{U^{\sigma_{G'}^*(\Psi^* L)}_{J_{\mathrm{rig}}} \subseteq f_S^{-1}(U^{\sigma_G^* L}_{() \mapsto J_{\mathrm{rig}}(\star)(\star)})}\!\left((f_S)^*_{U^{\sigma_G^* L}_{() \mapsto J_{\mathrm{rig}}(\star)(\star)}}\!\left((r_0)_{() \mapsto J_{\mathrm{rig}}(\star)(\star)}\right)\right).
  \]
  (This is the special case of \(\operatorname{pullAlong}\) with \(K = \{\star\}\), \(\varepsilon = () \mapsto 1\), \(\xi = () \mapsto \sigma_G\), \(\xi' = () \mapsto \sigma_{G'}\), and \(h = f_S\).)

  The *cube bundle* \(\Theta_G(L)\) on \(\underline{G^3}\) is \(L.\mathrm{LinComb}(\mathrm{th}\varphi, \mathrm{th}\varepsilon)\) indexed by subsets \(I \subseteq \{0, 1, 2\}\) with maps \(\mathrm{th}\varphi_I := \underline{\operatorname{psum}_G(\mathrm{pr}^{(3)}, I)}\) and weights \(\mathrm{th}\varepsilon_I := (-1)^{3 - |I|}\). A *cubical structure* on \((G, L, r_0)\) consists of a generator \(t \in \operatorname{Gen}(\Theta_G(L))\) such that:
  1. *(Generating.)* \(t.\mathrm{IsGen}\).
  2. *(Face conditions.)* For each of the three coordinate-zero face maps \(\mathrm{face}_0 := \langle 0_{G, G^2}, \langle \mathrm{pr}^{(2)}_0, \mathrm{pr}^{(2)}_1 \rangle \rangle\), \(\mathrm{face}_1 := \langle \mathrm{pr}^{(2)}_0, \langle 0_{G, G^2}, \mathrm{pr}^{(2)}_1 \rangle \rangle\), and \(\mathrm{face}_2 := \langle \mathrm{pr}^{(2)}_0, \langle \mathrm{pr}^{(2)}_1, 0_{G, G^2} \rangle \rangle\) from \(G^2\) to \(G^3\), \(\operatorname{Gen.Corr}\) holds on \(\underline{G^2}\) between \(\operatorname{pullGen}(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\mathrm{face}_i})\) and \(\operatorname{oneGen}(L)\).
  3. *(Symmetry.)* On \(\underline{G^3}\), \(\operatorname{Gen.Corr}\) holds between \(t\) and \(\operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \mathrm{pr}^{(3)}_1, \langle \mathrm{pr}^{(3)}_0, \mathrm{pr}^{(3)}_2 \rangle \rangle}\bigr)\) (swapping the first two coordinates), and between \(t\) and \(\operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \mathrm{pr}^{(3)}_0, \langle \mathrm{pr}^{(3)}_2, \mathrm{pr}^{(3)}_1 \rangle \rangle}\bigr)\) (swapping the last two coordinates).
  4. *(Four-variable cocycle.)* On \(\underline{G^4}\), \(\operatorname{Gen.Corr}\) holds between
     \[
     \operatorname{mulGen}\!\Bigl(
       \operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \operatorname{padd}_G(\mathrm{pr}^{(4)}_0, \mathrm{pr}^{(4)}_1), \langle \mathrm{pr}^{(4)}_2, \mathrm{pr}^{(4)}_3 \rangle \rangle}\bigr),\;
       \operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \mathrm{pr}^{(4)}_0, \langle \mathrm{pr}^{(4)}_1, \mathrm{pr}^{(4)}_3 \rangle \rangle}\bigr)
     \Bigr)
     \]
     and
     \[
     \operatorname{mulGen}\!\Bigl(
       \operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \mathrm{pr}^{(4)}_0, \langle \operatorname{padd}_G(\mathrm{pr}^{(4)}_1, \mathrm{pr}^{(4)}_2), \mathrm{pr}^{(4)}_3 \rangle \rangle}\bigr),\;
       \operatorname{pullGen}\bigl(L, \mathrm{th}\varphi, \mathrm{th}\varepsilon, t, \underline{\langle \mathrm{pr}^{(4)}_1, \langle \mathrm{pr}^{(4)}_2, \mathrm{pr}^{(4)}_3 \rangle \rangle}\bigr)
     \Bigr).
     \]

### Polarized Abelian Schemes and Ring Actions

- **Abelian schemes and polarizations.** A group object \(A \in \operatorname{Over}(S)\) is an *abelian scheme* if it is commutative, smooth, proper, and geometrically connected over \(S\). For a presentation \(L\) on \(\underline{A}\):
  - \(\operatorname{Rigidified}(A, L)\) means \(\sigma_A^* L\) admits a generating section.
  - \(\operatorname{Sym}(A, L)\) means every point of \(S\) has an open neighborhood \(V \subseteq S\) such that the linear combination of \(L\) along \((\underline{\iota_A} \circ \iota_{\pi_A^{-1}(V)}, \iota_{\pi_A^{-1}(V)})\) with weights \((1, -1)\) admits a generating section.
  - \(\operatorname{RelAmple}(A, L)\) means for every affine open \(V \subseteq S\), there exist integers \(N \ge 1\) and \(M_{\mathrm{s}} \ge 0\) and sections \(s_0, \dots, s_{M_{\mathrm{s}}}\) of the \(N\)-fold constant-map linear combination \(L^{\otimes N}_V\) on \(A_V := \pi_A^{-1}(V)\) whose nonvanishing loci \(D(s_i) := \bigcup_{j} (A_V)_{(s_i)_j}\) cover \(A_V\), are affine open, and admit regular functions \(\varrho_0, \dots, \varrho_{M_{\mathrm{s}}} \in \Gamma(A_V, D(s_i))\) satisfying \(s_n = \varrho_n s_i\) on each chart overlap and generating \(\Gamma(A_V, D(s_i))\) as a \(\Gamma(V, \top)\)-algebra.
  - \(\operatorname{KTriv}(A, L)\) means for every commutative ring \(R_0\), morphism \(\alpha : \operatorname{Sp}(R_0) \to S\), and section \(a : (\operatorname{Sp}(R_0), \alpha) \to A\), if every point of \(\operatorname{Sp}(R_0)\) has an open neighborhood \(V\) over which the pullback of the translation-difference bundle \(L.\mathrm{LinComb}((\underline{\mu_A \circ \langle a \circ \mathrm{pr}_1, \mathrm{pr}_2 \rangle}, \underline{\mathrm{pr}_2}), (1, -1))\) admits a generating section, then \(a = 0_{A, (\operatorname{Sp}(R_0), \alpha)}\).

  A *polarized abelian scheme* \(P \in \operatorname{PolAV}(S)\) consists of a group object \(P.A \in \operatorname{Over}(S)\) that is an abelian scheme of some fixed smooth relative dimension, together with a presentation \(P.L\) on \(\underline{P.A}\) satisfying \((P.L).\mathrm{IsLB}\), \(\operatorname{Rigidified}\), \(\operatorname{Sym}\), \(\operatorname{RelAmple}\), and \(\operatorname{KTriv}\).
- **Ring actions and Rosati adjointness.** For a commutative group object \(A \in \operatorname{Over}(S)\) and a ring \(O\), a *ring action* \(\operatorname{RingAct}(A, O)\) is a map \(\mathrm{act} : O \to \operatorname{End}_{\operatorname{Over}(S)}(A)\) such that each \(\mathrm{act}(c_O)\) is a group-scheme homomorphism, \(\mathrm{act}(1) = \mathrm{id}_A\), \(\mathrm{act}(c_1 c_2) = \mathrm{act}(c_1) \circ \mathrm{act}(c_2)\), and \(\mathrm{act}(c_1 + c_2) = \operatorname{padd}_A(\mathrm{act}(c_1), \mathrm{act}(c_2))\). For a \(*\)-ring \(O\) (equipped with an additive anti-involution \(c_O \mapsto c_O^*\)) and \(P \in \operatorname{PolAV}(S)\), a *polarized \(O\)-action* \(o \in P.\mathrm{OAct}(O)\) is a ring action on \(P.A\) such that for every \(c_O \in O\), the pair \((o.\mathrm{act}(c_O), o.\mathrm{act}(c_O^*))\) satisfies *Rosati adjointness*: every point of \(S\) has an open neighborhood \(V \subseteq S\) over which the six-term linear combination of \(P.L\) on \((P.A \times_S P.A)_V\) along
  \[
  (\operatorname{padd}(o.\mathrm{act}(c_O) \circ \mathrm{pr}_1, \mathrm{pr}_2),\; o.\mathrm{act}(c_O) \circ \mathrm{pr}_1,\; \mathrm{pr}_2,\; \operatorname{padd}(\mathrm{pr}_1, o.\mathrm{act}(c_O^*) \circ \mathrm{pr}_2),\; \mathrm{pr}_1,\; o.\mathrm{act}(c_O^*) \circ \mathrm{pr}_2)
  \]
  with weights \((1, -1, -1, -1, 1, 1)\) admits a generating section.

### Degeneration Pre-Data, Pullbacks, and Torsion Points

Let \(R\) be a commutative integral domain with fraction field \(\operatorname{Frac}(R)\) and canonical inclusion \(\operatorname{can}_R : R \to \operatorname{Frac}(R)\). Write \(\operatorname{gen}_R := \operatorname{sp}(\operatorname{can}_R) : \operatorname{Sp}(\operatorname{Frac}(R)) \to \operatorname{Sp}(R)\) and \(T_K(R) := (\operatorname{Sp}(\operatorname{Frac}(R)), \operatorname{gen}_R) \in \operatorname{Over}(\operatorname{Sp}(R))\). For any field \(F\) equipped with a \(\operatorname{Frac}(R)\)-algebra structure \(\iota_R : \operatorname{Frac}(R) \to F\), write \(\operatorname{gen}_{R, F} := \operatorname{sp}(\iota_R) : \operatorname{Sp}(F) \to \operatorname{Sp}(\operatorname{Frac}(R))\) and \(T_F(R, F) := (\operatorname{Sp}(F), \operatorname{gen}_R \circ \operatorname{gen}_{R, F}) \in \operatorname{Over}(\operatorname{Sp}(R))\).

- **Degeneration pre-data.** An object \(D \in \operatorname{DegPre}(R)\) consists of:
  - a polarized abelian scheme \(D.P \in \operatorname{PolAV}(\operatorname{Sp}(R))\), a generating rigidification \(D.\mathrm{rig}\) of \(\sigma_{D.P.A}^*(D.P.L)\), a cubical structure \(D.\mathrm{cub}\) on \((D.P.A, D.P.L, D.\mathrm{rig})\), and a generating symmetry section \(D.\mathrm{sym}\) of \(D.P.L.\mathrm{LinComb}((\underline{\iota_{D.P.A}}, \mathrm{id}), (1, -1))\) whose pullback along \(\sigma_{D.P.A}\) corresponds to \(\operatorname{oneGen}(D.P.L)\);
  - a finitely generated free abelian group \(D.X\) (the character lattice), a group homomorphism \(D.c : D.X \to \operatorname{Hom}_{\operatorname{Over}(\operatorname{Sp}(R))}(\mathbf{1}_{\operatorname{Sp}(R)}, D.P.A)\), and for each \(\chi \in D.X\) a generating section \(D.\psi(\chi)\) of \(D.P.L.\mathrm{LinComb}(() \mapsto D.\mathrm{xK}(\chi), () \mapsto -1)\), where \(D.\mathrm{xK}(\chi) := \underline{D.c(\chi) \circ !_{T_K(R)}}\).

  Write \(D.\mathrm{rigK} := \operatorname{pullGen}(D.\mathrm{rig}, \underline{!_{T_K(R)}})\) and define the symmetric biextension-like generator \(D.\tau(y, \chi) = D.\mathrm{io}(y, \chi)\) as the product of \(D.\psi(y + \chi)\), \(\operatorname{invGen}(D.\psi(y))\), \(\operatorname{invGen}(D.\psi(\chi))\), and \(\operatorname{invGen}(D.\mathrm{rigK})\).
- **Sections on an open subset and pullback of degeneration pre-data.** For an open subset \(W_0 \subseteq \operatorname{Sp}(R)\), let \(T_W(W_0) := (W_0, \iota_{W_0}) \in \operatorname{Over}(\operatorname{Sp}(R))\). An object \(\psi_{W_0} \in \operatorname{PsiOn}(D, W_0)\) consists of generating sections \(\psi_{W_0}.\psi(\chi)\) of \(D.P.L.\mathrm{LinComb}(() \mapsto \underline{D.c(\chi) \circ !_{T_W(W_0)}}, () \mapsto -1)\) whose pullbacks to \(\operatorname{gen}_R^{-1}(W_0)\) correspond to the restrictions of \(D.\psi(\chi)\).

  Given a ring homomorphism \(\theta : R \to R'\) between domains, \(D \in \operatorname{DegPre}(R)\), and \(D' \in \operatorname{DegPre}(R')\), a *pullback datum* \(h_D \in \operatorname{IsPullDeg}(\theta, D, D')\) consists of:
  1. a group-scheme isomorphism \(h_D.e : D'.P.A \xrightarrow{\sim} \operatorname{sp}(\theta)^*(D.P.A)\) over \(\operatorname{Sp}(R')\) whose forward morphism \(h_D.e.\mathrm{hom}\) is a monoid homomorphism (write \(\varpi_D := \mathrm{pr}_1 \circ \underline{h_D.e.\mathrm{hom}} : \underline{D'.P.A} \to \underline{D.P.A}\));
  2. a generating isomorphism datum \(h_D.w \in \operatorname{Iso}(D'.P.L, \varpi_D^*(D.P.L))\) and the unit-section compatibility \(he : \varpi_D \circ \sigma_{D'.P.A} = \sigma_{D.P.A} \circ \operatorname{sp}(\theta)\) such that
     \[
     \operatorname{Gen.Maps}\!\left(\operatorname{linCombIso}(h_D.w,\, () \mapsto \sigma_{D'.P.A},\, () \mapsto 1),\; D'.\mathrm{rig},\; \operatorname{rigPullOf}(\varpi_D, \operatorname{sp}(\theta), he, D.P.L, D.\mathrm{rig})\right);
     \]
  3. an additive isomorphism \(h_D.\mathrm{xe} : D'.X \xrightarrow{\sim} D.X\) such that \(\varpi_D \circ \underline{D'.c(\chi)} = \underline{D.c(h_D.\mathrm{xe}(\chi))} \circ \operatorname{sp}(\theta)\) for all \(\chi \in D'.X\);
  4. an open subset \(W_0 \subseteq \operatorname{Sp}(R)\), a datum \(\psi_{W_0} \in \operatorname{PsiOn}(D, W_0)\), and a morphism \(\alpha_W : \operatorname{Sp}(\operatorname{Frac}(R')) \to W_0\) with \(\iota_{W_0} \circ \alpha_W = \operatorname{sp}(\theta) \circ \operatorname{gen}_{R'}\), such that for every \(\chi \in D'.X\) there exists a generator
     \[
     b \in \operatorname{Gen}\!\left(D.P.L.\mathrm{LinComb}\bigl(() \mapsto \varpi_D \circ D'.\mathrm{xK}(\chi),\; () \mapsto -1\bigr)\right)
     \]
     satisfying both
     \[
     \operatorname{MapsAt}\bigl(D.P.L,\; D'.P.L,\; () \mapsto \varpi_D,\; h_D.w,\; D'.\mathrm{xK}(\chi),\; -1,\; D'.\psi(\chi),\; b\bigr)
     \]
     (i.e., \(\operatorname{MapsAt}\) with \(K_0 = \{\star\}\) at exponent \(n_0 = -1\)) and
     \[
     \operatorname{Gen.Corr}\!\Bigl(D.P.L,\; () \mapsto \varpi_D \circ D'.\mathrm{xK}(\chi),\; () \mapsto -1,\; () \mapsto \underline{D.c(h_D.\mathrm{xe}(\chi)) \circ !_{T_W(W_0)}} \circ \alpha_W,\; () \mapsto -1,\; b,\; \operatorname{pullGen}\bigl(D.P.L, () \mapsto \underline{D.c(h_D.\mathrm{xe}(\chi)) \circ !_{T_W(W_0)}}, () \mapsto -1, \psi_{W_0}.\psi(h_D.\mathrm{xe}(\chi)), \alpha_W\bigr)\Bigr).
     \]
- **Torsion points of the Tate extension.** For \(D \in \operatorname{DegPre}(R)\) and a \(\operatorname{Frac}(R)\)-algebra field \(F\), write \(c_F(\chi) := D.c(\chi) \circ !_{T_F(R, F)}\) and \(0_F := \eta_{D.P.A} \circ !_{T_F(R, F)}\). For any \(b_F : T_F(R, F) \to D.P.A\) and \(\chi \in D.X\), let \(\operatorname{gt}\varphi_{D, F}(b_F, \chi)\) be the four-tuple \((\underline{\operatorname{padd}(c_F(\chi), b_F)}, \underline{c_F(\chi)}, \underline{b_F}, \underline{0_F})\) with weight \(\operatorname{gt}\varepsilon := (-1, 1, 1, -1)\), and let \(\operatorname{cubAt}(a_1, a_2, a_3)\) be the pullback of \(D.\mathrm{cub}\) along \(\underline{\langle a_1, \langle a_2, a_3 \rangle \rangle}\). A point \(\mathsf{g} \in \operatorname{GtPtF}(D, F)\) consists of a base point \(\mathsf{g}.b : T_F(R, F) \to D.P.A\) and generating sections \(\mathsf{g}.s(\chi)\) of \(D.P.L.\mathrm{LinComb}(\operatorname{gt}\varphi_{D, F}(\mathsf{g}.b, \chi), \operatorname{gt}\varepsilon)\) such that \(\mathsf{g}.s(0)\) corresponds to \(\operatorname{oneGen}(D.P.L)\) and \(\operatorname{mulGen}(\mathsf{g}.s(\chi + \chi'), \operatorname{cubAt}(c_F(\chi), c_F(\chi'), \mathsf{g}.b))\) corresponds to \(\operatorname{mulGen}(\mathsf{g}.s(\chi), \mathsf{g}.s(\chi'))\).

  We define the predicates:
  - \(\mathsf{g}.\mathrm{IsZero}\): \(\mathsf{g}.b = 0_F\) and \(\mathsf{g}.s(\chi)\) corresponds to \(\operatorname{oneGen}(D.P.L)\) for all \(\chi\).
  - \(\operatorname{IsAdd}(\mathsf{g}_1, \mathsf{g}_2, \mathsf{g}_3)\): \(\mathsf{g}_3.b = \operatorname{padd}(\mathsf{g}_1.b, \mathsf{g}_2.b)\) and \(\operatorname{mulGen}(\mathsf{g}_3.s(\chi), \operatorname{cubAt}(c_F(\chi), \mathsf{g}_1.b, \mathsf{g}_2.b))\) corresponds to \(\operatorname{mulGen}(\mathsf{g}_1.s(\chi), \mathsf{g}_2.s(\chi))\) for all \(\chi\).
  - \(\operatorname{IsNsmul}(m, \mathsf{g}, \mathsf{g}')\) for \(m \in \mathbb{N}\): there exist \(\mathsf{g}_0, \dots, \mathsf{g}_m \in \operatorname{GtPtF}(D, F)\) with \(\mathsf{g}_0.\mathrm{IsZero}\), \(\operatorname{IsAdd}(\mathsf{g}_\ell, \mathsf{g}, \mathsf{g}_{\ell+1})\) for \(0 \le \ell < m\), and \(\mathsf{g}_m = \mathsf{g}'\).
  - \(\operatorname{IsIota}(y_X, \mathsf{g})\): \(\mathsf{g}.b = c_F(y_X)\) and \(\mathsf{g}.s(\chi)\) corresponds to \(\operatorname{pullGen}(D.\mathrm{io}(y_X, \chi), \operatorname{gen}_{R, F})\) for all \(\chi\).

  A *level-\(m\) torsion point* \(\mathsf{p} \in \operatorname{QkPt}(D, F, m)\) consists of a character \(\mathsf{p}.y \in D.X\), a point \(\mathsf{p}.g \in \operatorname{GtPtF}(D, F)\), and the existence of \(\mathsf{h} \in \operatorname{GtPtF}(D, F)\) satisfying \(\operatorname{IsNsmul}(m, \mathsf{p}.g, \mathsf{h})\) and \(\operatorname{IsIota}(\mathsf{p}.y, \mathsf{h})\).
- **Pullback relation for \(\operatorname{GtPtF}\).** Given \(\theta : R \to R'\), \(h_D \in \operatorname{IsPullDeg}(\theta, D, D')\), a field \(F\) over both \(\operatorname{Frac}(R)\) and \(\operatorname{Frac}(R')\), \(\mathsf{g} \in \operatorname{GtPtF}(D, F)\), and \(\mathsf{g}' \in \operatorname{GtPtF}(D', F)\), the predicate \(\operatorname{IsPullGtF}(\theta, h_D, F, \mathsf{g}, \mathsf{g}')\) asserts that \(\varpi_D \circ \underline{\mathsf{g}'.b} = \underline{\mathsf{g}.b}\), and that for every \(\chi \in D'.X\) there exists a proof \(h_\psi\) that \(\varpi_D \circ \operatorname{gt}\varphi_{D', F}(\mathsf{g}'.b, \chi)_\ell = \operatorname{gt}\varphi_{D, F}(\mathsf{g}.b, h_D.\mathrm{xe}(\chi))_\ell \circ \mathrm{id}_{\operatorname{Sp}(F)}\) for all \(\ell \in \{0, 1, 2, 3\}\) such that
  \[
  \operatorname{Gen.Maps}\!\Bigl(
    \operatorname{linCombIso}\bigl(h_D.w, \operatorname{gt}\varphi_{D', F}(\mathsf{g}'.b, \chi), \operatorname{gt}\varepsilon\bigr),\;
    \mathsf{g}'.s(\chi),\;
    \operatorname{pullAlong}\bigl(D.P.L, \varpi_D, \mathrm{id}_{\operatorname{Sp}(F)}, \operatorname{gt}\varphi_{D, F}(\mathsf{g}.b, h_D.\mathrm{xe}(\chi)), \operatorname{gt}\varepsilon, \operatorname{gt}\varphi_{D', F}(\mathsf{g}'.b, \chi), h_\psi, \mathsf{g}.s(h_D.\mathrm{xe}(\chi))\bigr)
  \Bigr).
  \]

### Field-Valued Evaluation and Generator Comparison

For a field \(F\), a scheme \(X\), a morphism \(p : \operatorname{Sp}(F) \to X\), an open subset \(V \subseteq X\), and a section \(s_0 \in \Gamma(X, V)\), define
\[
\operatorname{valF}(p, V, s_0) :=
\begin{cases}
\Gamma\mathrm{Spec}_F\!\left(p^\sharp_{V, \top}(s_0)\right), & \text{if } \top \subseteq p^{-1}(V),\\
0, & \text{otherwise},
\end{cases}
\]
where \(\Gamma\mathrm{Spec}_F : \Gamma(\operatorname{Sp}(F), \top) \xrightarrow{\sim} F\) is the canonical global-sections isomorphism for \(\operatorname{Sp}(F)\).

Given schemes \(B, B_0\), line-bundle presentations \(M\) on \(B\) and \(M_0\) on \(B_0\), a morphism \(\beta : B \to B_0\), an isomorphism datum \(\omega \in \operatorname{Iso}(M, \beta^* M_0)\), a finite type \(K\), weight \(\varepsilon : K \to \mathbb{Z}\), families of \(F\)-points \(\mathbf{p} : K \to (\operatorname{Sp}(F) \to B)\) and \(\mathbf{p}_0 : K \to (\operatorname{Sp}(F) \to B_0)\), generators \(t \in \operatorname{Gen}(M.\mathrm{LinComb}(\mathbf{p}, \varepsilon))\) and \(t_0 \in \operatorname{Gen}(M_0.\mathrm{LinComb}(\mathbf{p}_0, \varepsilon))\), and a scalar \(\lambda \in F\), the *generator comparison relation* \(\operatorname{GenRel}(\omega, t, t_0, \lambda)\) asserts:
1. \(\beta \circ \mathbf{p}_k = \mathbf{p}_{0, k}\) for all \(k \in K\); and
2. for all assignments \(j : K \to \mathcal{I}_M\) and \(j_0 : K \to \mathcal{I}_{M_0}\) such that \(\top \subseteq \mathbf{p}_k^{-1}(U^{\beta^* M_0}_{() \mapsto j_0(k)} \cap U^M_{j(k)})\) for all \(k \in K\), we have the equality in \(F\):
   \[
   \operatorname{valF}(\mathrm{id}_{\operatorname{Sp}(F)}, W^M_{\mathbf{p}, j}, t_j) = \lambda \cdot \left(\prod_{k \in K} \operatorname{valF}\!\left(\mathbf{p}_k, U^{\beta^* M_0}_{() \mapsto j_0(k)} \cap U^M_{j(k)}, \omega_{() \mapsto j_0(k), j(k)}\right)^{-\varepsilon(k)}\right) \cdot \operatorname{valF}(\mathrm{id}_{\operatorname{Sp}(F)}, W^{M_0}_{\mathbf{p}_0, j_0}, (t_0)_{j_0}).
   \]

---

## Main Statements and Proofs

### Base-Change Propositions

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkPullExistsSt -->
**Definition 1 (Pullback existence for torsion points).** Define the proposition `QkPullExistsSt` to be the following assertion: for all commutative integral domains \(R, R'\), every ring homomorphism \(\theta : R \to R'\), all degeneration pre-data \(D \in \operatorname{DegPre}(R)\) and \(D' \in \operatorname{DegPre}(R')\), every pullback datum \(h_D \in \operatorname{IsPullDeg}(\theta, D, D')\), every field \(F\) equipped with algebra maps \(\iota_R : \operatorname{Frac}(R) \to F\) and \(\iota_{R'} : \operatorname{Frac}(R') \to F\) satisfying
\[
\iota_R(\operatorname{can}_R(r)) = \iota_{R'}(\operatorname{can}_{R'}(\theta(r))) \qquad \text{for all } r \in R,
\]
every natural number \(m \ge 0\) (including \(m = 0\)), and every torsion point \(\mathsf{p}' \in \operatorname{QkPt}(D', F, m)\), there exists a torsion point \(\mathsf{p} \in \operatorname{QkPt}(D, F, m)\) such that
\[
\mathsf{p}'.y = h_D.\mathrm{xe}^{-1}(\mathsf{p}.y) \qquad \text{and} \qquad \operatorname{IsPullGtF}(\theta, h_D, F, \mathsf{p}.g, \mathsf{p}'.g).
\]

*Remark.* This declaration is only the definition of a proposition; no proof is given in this module.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PolOActPullSt -->
**Definition 2 (Pullback of polarized ring actions).** Define the proposition `PolOActPullSt` to be the following assertion: for all schemes \(S, S'\), every morphism \(f : S' \to S\), all polarized abelian schemes \(P \in \operatorname{PolAV}(S)\) and \(P' \in \operatorname{PolAV}(S')\), and every scheme morphism \(\psi_P : \underline{P'.A} \to \underline{P.A}\) such that
\[
\operatorname{IsGrpPullback}(P'.A, P.A, f, \psi_P) \qquad \text{and} \qquad \operatorname{LBIso}(\psi_P^*(P.L), P'.L),
\]
for every commutative \(*\)-ring \(O\) and every polarized action \(o \in P.\mathrm{OAct}(O)\), there exists a polarized action \(o' \in P'.\mathrm{OAct}(O)\) such that
\[
\psi_P \circ \underline{o'.\mathrm{act}(c_O)} = \underline{o.\mathrm{act}(c_O)} \circ \psi_P \qquad \text{for all } c_O \in O.
\]

*Remark.* This declaration is only the definition of a proposition; no proof is given in this module.

### Group-Scheme Pullbacks

Throughout this subsection, \(S\) and \(S'\) are schemes.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.congr -->
**Lemma 3 (Congruence for group pullbacks).** Let \(G \in \operatorname{Over}(S)\) and \(G' \in \operatorname{Over}(S')\) be group objects, let \(f, f' : S' \to S\), and let \(\varphi, \varphi' : \underline{G'} \to \underline{G}\). If \(\operatorname{IsGrpPullback}(G', G, f, \varphi)\), \(f = f'\), and \(\varphi = \varphi'\), then \(\operatorname{IsGrpPullback}(G', G, f', \varphi')\).

*Proof.* Substituting \(f = f'\) and \(\varphi = \varphi'\) reduces the conclusion directly to the hypothesis. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_of_iso -->
**Lemma 4 (Group isomorphism gives a group pullback over the identity).** Let \(G_1, G_2 \in \operatorname{Over}(S)\) be group objects, and let \(e : G_1 \xrightarrow{\sim} G_2\) be an isomorphism in \(\operatorname{Over}(S)\) whose forward morphism \(e.\mathrm{hom}\) is a monoid homomorphism. Then
\[
\operatorname{IsGrpPullback}(G_1, G_2, \mathrm{id}_S, \underline{e.\mathrm{hom}}).
\]

*Proof.* First, \(\underline{e.\mathrm{hom}} : \underline{G_1} \to \underline{G_2}\) is an isomorphism of schemes, with two-sided inverse \(\underline{e.\mathrm{inv}}\), because \(\underline{e.\mathrm{inv}} \circ \underline{e.\mathrm{hom}} = \underline{e.\mathrm{inv} \circ e.\mathrm{hom}} = \mathrm{id}_{\underline{G_1}}\) and similarly \(\underline{e.\mathrm{hom}} \circ \underline{e.\mathrm{inv}} = \mathrm{id}_{\underline{G_2}}\). Since \(e.\mathrm{hom}\) is a morphism in \(\operatorname{Over}(S)\), we have \(\pi_{G_2} \circ \underline{e.\mathrm{hom}} = \pi_{G_1} = \mathrm{id}_S \circ \pi_{G_1}\). A commutative square whose two horizontal arrows (\(\underline{e.\mathrm{hom}}\) and \(\mathrm{id}_S\)) are isomorphisms is a pullback square: for any cone \((W_1, \alpha_1 : W_1 \to \underline{G_2}, \alpha_2 : W_1 \to S)\) with \(\pi_{G_2} \circ \alpha_1 = \mathrm{id}_S \circ \alpha_2 = \alpha_2\), the unique mediating morphism is \(\underline{e.\mathrm{inv}} \circ \alpha_1 : W_1 \to \underline{G_1}\).

For the second axiom, let \(T = (\underline{T}, \pi_T) \in \operatorname{Over}(S)\), let \(a, b : T \to G_1\), and let \(a_0, b_0 : (\underline{T}, \mathrm{id}_S \circ \pi_T) \to G_2\) satisfy \(\underline{a_0} = \underline{e.\mathrm{hom}} \circ \underline{a}\) and \(\underline{b_0} = \underline{e.\mathrm{hom}} \circ \underline{b}\). Because \(e.\mathrm{hom}\) is a monoid homomorphism in \(\operatorname{Over}(S)\), post-composition with \(e.\mathrm{hom}\) preserves pointwise products:
\[
e.\mathrm{hom} \circ (a \cdot b) = (e.\mathrm{hom} \circ a) \cdot (e.\mathrm{hom} \circ b).
\]
In particular, \(\underline{e.\mathrm{hom}} \circ \underline{a \cdot b} = \underline{(e.\mathrm{hom} \circ a) \cdot (e.\mathrm{hom} \circ b)}\). Since \(\mathrm{id}_S \circ \pi_T = \pi_T\), the morphisms \(e.\mathrm{hom} \circ a, e.\mathrm{hom} \circ b : T \to G_2\) and \(a_0, b_0 : (\underline{T}, \mathrm{id}_S \circ \pi_T) \to G_2\) share the same base morphism and the same underlying scheme morphisms, hence are equal. Therefore \(\underline{a_0 \cdot b_0} = \underline{(e.\mathrm{hom} \circ a) \cdot (e.\mathrm{hom} \circ b)} = \underline{e.\mathrm{hom}} \circ \underline{a \cdot b}\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.grpPullback_iso -->
**Theorem 5 (Uniqueness of group pullbacks up to isomorphism).** Let \(G \in \operatorname{Over}(S)\) and \(G_1, G_2 \in \operatorname{Over}(S')\) be group objects, let \(f : S' \to S\), and let \(\varphi_1 : \underline{G_1} \to \underline{G}\) and \(\varphi_2 : \underline{G_2} \to \underline{G}\). If \(\operatorname{IsGrpPullback}(G_1, G, f, \varphi_1)\) and \(\operatorname{IsGrpPullback}(G_2, G, f, \varphi_2)\), then there exists an isomorphism \(e : G_1 \xrightarrow{\sim} G_2\) in \(\operatorname{Over}(S')\) such that \(e.\mathrm{hom}\) is a monoid homomorphism and
\[
\varphi_2 \circ \underline{e.\mathrm{hom}} = \varphi_1.
\]

*Proof.* Both \((\underline{G_1}, \varphi_1, \pi_{G_1})\) and \((\underline{G_2}, \varphi_2, \pi_{G_2})\) are pullback cones for the cospan \(\underline{G} \xrightarrow{\pi_G} S \xleftarrow{f} S'\). By the universal property of pullbacks, there is a unique scheme isomorphism \(e_0 : \underline{G_1} \xrightarrow{\sim} \underline{G_2}\) satisfying \(\varphi_2 \circ e_0 = \varphi_1\) and \(\pi_{G_2} \circ e_0 = \pi_{G_1}\). The second identity implies \(\pi_{G_1} \circ e_0^{-1} = \pi_{G_2}\) as well, so \(e_0\) lifts to an isomorphism \(e : G_1 \xrightarrow{\sim} G_2\) in \(\operatorname{Over}(S')\) with \(\underline{e.\mathrm{hom}} = e_0\) and \(\varphi_2 \circ \underline{e.\mathrm{hom}} = \varphi_1\).

We claim that for every \(T \in \operatorname{Over}(S')\) and all \(a, b : T \to G_1\),
\[
e.\mathrm{hom} \circ (a \cdot b) = (e.\mathrm{hom} \circ a) \cdot (e.\mathrm{hom} \circ b).
\]
Two morphisms \(T \to G_2\) in \(\operatorname{Over}(S')\) are equal if their underlying scheme morphisms agree, and by uniqueness in the pullback property of \((\underline{G_2}, \varphi_2, \pi_{G_2})\) it suffices to check equality after post-composing with \(\varphi_2\) and \(\pi_{G_2}\). After \(\pi_{G_2}\), both sides equal \(\pi_T\) because both are morphisms \(T \to G_2\) over \(S'\). After \(\varphi_2\), let \(a_{\varphi_1}, b_{\varphi_1} : (\underline{T}, f \circ \pi_T) \to G\) be the push-forwards of \(a, b\) along \(\varphi_1\), so \(\underline{a_{\varphi_1}} = \varphi_1 \circ \underline{a}\) and \(\underline{b_{\varphi_1}} = \varphi_1 \circ \underline{b}\). Using \(\varphi_2 \circ \underline{e.\mathrm{hom}} = \varphi_1\), we also have \(\underline{a_{\varphi_1}} = \varphi_2 \circ \underline{e.\mathrm{hom} \circ a}\) and \(\underline{b_{\varphi_1}} = \varphi_2 \circ \underline{e.\mathrm{hom} \circ b}\). Applying the second axiom of \(\operatorname{IsGrpPullback}\) first to \(G_1\) and then to \(G_2\) yields
\[
\varphi_2 \circ \underline{e.\mathrm{hom} \circ (a \cdot b)} = \varphi_1 \circ \underline{a \cdot b} = \underline{a_{\varphi_1} \cdot b_{\varphi_1}} = \varphi_2 \circ \underline{(e.\mathrm{hom} \circ a) \cdot (e.\mathrm{hom} \circ b)}.
\]
This proves the claim.

It remains to verify that \(e.\mathrm{hom}\) is a monoid homomorphism:
1. *(Unit.)* Taking \(T = \mathbf{1}_{S'}\) and \(a = b = 1\) (the identity element \(\eta_{G_1}\) of \(\operatorname{Hom}_{\operatorname{Over}(S')}(\mathbf{1}_{S'}, G_1)\)) in the claim gives \(e.\mathrm{hom} \circ 1 = (e.\mathrm{hom} \circ 1) \cdot (e.\mathrm{hom} \circ 1)\), since \(1 \cdot 1 = 1\). Cancelling \(e.\mathrm{hom} \circ 1\) in the group \(\operatorname{Hom}_{\operatorname{Over}(S')}(\mathbf{1}_{S'}, G_2)\) yields \(e.\mathrm{hom} \circ 1 = 1\), i.e., \(e.\mathrm{hom} \circ \eta_{G_1} = \eta_{G_2}\).
2. *(Multiplication.)* Taking \(T = G_1^2\), \(a = \mathrm{pr}_1\), and \(b = \mathrm{pr}_2\) in the claim, and noting that \(\mathrm{pr}_1 \cdot \mathrm{pr}_2 = \mu_{G_1} \circ \langle \mathrm{pr}_1, \mathrm{pr}_2 \rangle = \mu_{G_1}\), we obtain
   \[
   e.\mathrm{hom} \circ \mu_{G_1} = (e.\mathrm{hom} \circ \mathrm{pr}_1) \cdot (e.\mathrm{hom} \circ \mathrm{pr}_2) = \mu_{G_2} \circ \langle e.\mathrm{hom} \circ \mathrm{pr}_1, e.\mathrm{hom} \circ \mathrm{pr}_2 \rangle = \mu_{G_2} \circ (e.\mathrm{hom} \times_{S'} e.\mathrm{hom}).
   \]
Thus \(e.\mathrm{hom}\) is a monoid homomorphism. \(\square\)

### Chart Pullbacks, Line-Bundle Isomorphisms, and Germs

Throughout this subsection, \(X, Y, Y', Z, Z'\) are schemes.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullSame -->
**Definition 6 (Chart pullback of compatible linear combinations).** Let \(L\) be a line-bundle presentation on \(X\), let \(K\) be a finite type, let \(\xi' : K \to (Y' \to X)\) and \(\xi : K \to (Y \to X)\) be families of morphisms, let \(\varepsilon : K \to \mathbb{Z}\) be weights, and let \(h : Y' \to Y\) satisfy \(\xi'_k = \xi_k \circ h\) for all \(k \in K\). Define a chart pullback
\[
\operatorname{ChartPull}\!\left(L.\mathrm{LinComb}(\xi', \varepsilon),\; L.\mathrm{LinComb}(\xi, \varepsilon),\; h\right)
\]
by taking \(\mathrm{idx}\) to be the identity map on \(K \to \mathcal{I}_L\).

*Verification.* For any \(j : K \to \mathcal{I}_L\) and \(y' \in W^L_{\xi', j}\), each \(k \in K\) satisfies \(\xi_k(h(y')) = \xi'_k(y') \in U^L_{j(k)}\), so \(h(y') \in W^L_{\xi, j}\). For any \(j, j' : K \to \mathcal{I}_L\) and \(y' \in W^L_{\xi', j} \cap W^L_{\xi', j'}\), the transition-germ formula for linear combinations applied first to \(\mathrm{id}_{Y'}\) and \(\xi'\) and then to \(h\) and \(\xi\) (together with \(\xi'_k \circ \mathrm{id}_{Y'} = \xi'_k = \xi_k \circ h\)) gives
\[
\operatorname{gm}_{\mathrm{id}_{Y'}, y'}(\gamma^{\xi'}_{j, j'}) = \prod_{k \in K} \operatorname{gm}_{\xi'_k, y'}(\gamma^L_{j(k), j'(k)})^{\varepsilon(k)} = \prod_{k \in K} \operatorname{gm}_{\xi_k \circ h, y'}(\gamma^L_{j(k), j'(k)})^{\varepsilon(k)} = \operatorname{gm}_{h, y'}(\gamma^\xi_{j, j'}),
\]
where the open subsets are \(W^L_{\xi', j} \cap W^L_{\xi', j'}\), \(U^L_{j(k)} \cap U^L_{j'(k)}\), and \(W^L_{\xi, j} \cap W^L_{\xi, j'}\) respectively. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullId -->
**Definition 7 (Identity chart pullback).** For any line-bundle presentation \(L\) on \(X\), define \(\operatorname{ChartPull}(L, L, \mathrm{id}_X)\) by taking \(\mathrm{idx} := \mathrm{id}_{\mathcal{I}_L}\).

*Verification.* We have \(U^L_i = \mathrm{id}_X^{-1}(U^L_i)\) for every \(i \in \mathcal{I}_L\), and the germ compatibility equation holds by reflexivity. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullUnpull -->
**Definition 8 (Chart pullback from a presentation to its pullback along the identity).** Let \(L\) be a line-bundle presentation on \(X\), and let \(\kappa : X \to X\) satisfy \(\kappa = \mathrm{id}_X\). Define \(\operatorname{ChartPull}(L, \kappa^* L, \mathrm{id}_X)\) by sending \(i \in \mathcal{I}_L\) to the constant assignment \(() \mapsto i\) on \(\{\star\}\).

*Verification.* Substituting \(\kappa = \mathrm{id}_X\), a point \(y \in X\) lies in \(U^L_i\) if and only if \(\mathrm{id}_X(y) \in U^L_i\), which holds if and only if \(y \in U^{\mathrm{id}_X^* L}_{() \mapsto i}\). For \(y \in U^L_i \cap U^L_{i'}\), the transition-germ formula for pullbacks gives
\[
\operatorname{gm}_{\mathrm{id}_X, y, U^{\mathrm{id}_X^* L}_{() \mapsto i} \cap U^{\mathrm{id}_X^* L}_{() \mapsto i'}}(\gamma^{\mathrm{id}_X^* L}_{() \mapsto i, () \mapsto i'}) = \operatorname{gm}_{\mathrm{id}_X \circ \mathrm{id}_X, y, U^L_i \cap U^L_{i'}}(\gamma^L_{i, i'}) = \operatorname{gm}_{\mathrm{id}_X, y, U^L_i \cap U^L_{i'}}(\gamma^L_{i, i'}).
\]
Symmetry of equality yields the required chart-pullback condition. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pull_isLB -->
**Lemma 9 (Pullback preserves the line-bundle condition).** Let \(L\) be a line-bundle presentation on \(X\) satisfying \(L.\mathrm{IsLB}\), and let \(\kappa : Y \to X\) be any morphism. Then \(\kappa^* L\) satisfies \((\kappa^* L).\mathrm{IsLB}\).

*Proof.* We verify the three axioms of \(\mathrm{IsLB}\) for \(\kappa^* L\):
1. *(Cover.)* For any \(y \in Y\), since \(L\) covers \(X\), there exists \(i \in \mathcal{I}_L\) with \(\kappa(y) \in U^L_i\). Then \(y \in U^{\kappa^* L}_{() \mapsto i}\). Hence the charts of \(\kappa^* L\) cover \(Y\).
2. *(Normalization.)* Let \(J : \{\star\} \to \mathcal{I}_L\). To prove \(\operatorname{res}_{U^{\kappa^* L}_J \subseteq U^{\kappa^* L}_J \cap U^{\kappa^* L}_J}(\gamma^{\kappa^* L}_{J, J}) = 1\), by the separating property of \(\operatorname{gm}\) it suffices to check equality of germs at every \(y \in U^{\kappa^* L}_J\). For such \(y\), we have \(\kappa(y) \in U^L_{J(\star)}\), so by restriction invariance of \(\operatorname{gm}\), the transition-germ formula for pullbacks, and normalization of \(L\),
   \[
   \operatorname{gm}_{\mathrm{id}_Y, y}(\operatorname{res}(\gamma^{\kappa^* L}_{J, J})) = \operatorname{gm}_{\mathrm{id}_Y, y}(\gamma^{\kappa^* L}_{J, J}) = \operatorname{gm}_{\kappa, y}(\gamma^L_{J(\star), J(\star)}) = 1 = \operatorname{gm}_{\mathrm{id}_Y, y}(1).
   \]
3. *(Cocycle.)* Let \(J_1, J_2, J_3 : \{\star\} \to \mathcal{I}_L\), and let \(V := U^{\kappa^* L}_{J_1} \cap U^{\kappa^* L}_{J_2} \cap U^{\kappa^* L}_{J_3}\). For every \(y \in V\), we have \(\kappa(y) \in U^L_{J_1(\star)} \cap U^L_{J_2(\star)} \cap U^L_{J_3(\star)}\). Since \(\operatorname{gm}_{\mathrm{id}_Y, y, V}\) is a group homomorphism, restriction invariance, the transition-germ formula for pullbacks, and the cocycle identity for \(L\) give
   \[
   \begin{aligned}
   \operatorname{gm}_{\mathrm{id}_Y, y, V}(\operatorname{res}(\gamma^{\kappa^* L}_{J_1, J_2}) \cdot \operatorname{res}(\gamma^{\kappa^* L}_{J_2, J_3}))
   &= \operatorname{gm}_{\kappa, y}(\gamma^L_{J_1(\star), J_2(\star)}) \cdot \operatorname{gm}_{\kappa, y}(\gamma^L_{J_2(\star), J_3(\star)}) \\
   &= \operatorname{gm}_{\kappa, y}(\gamma^L_{J_1(\star), J_3(\star)}) = \operatorname{gm}_{\mathrm{id}_Y, y, V}(\operatorname{res}(\gamma^{\kappa^* L}_{J_1, J_3})).
   \end{aligned}
   \]
   By the separating property of \(\operatorname{gm}\), the cocycle identity holds in \(\Gamma(Y, V)^\times\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.symm -->
**Lemma 10 (Symmetry of line-bundle isomorphism).** Let \(L_1, L_2\) be line-bundle presentations on \(X\). If \(\operatorname{LBIso}(L_1, L_2)\), then \(\operatorname{LBIso}(L_2, L_1)\).

*Proof.* Note first that in the presheaf of units on \(X\), restriction is functorial: if \(V_3 \subseteq V_2 \subseteq V_1\), then \(\operatorname{res}_{V_3 \subseteq V_2} \circ \operatorname{res}_{V_2 \subseteq V_1} = \operatorname{res}_{V_3 \subseteq V_1}\) (directly from functoriality of the structure sheaf).

Let \(\omega \in \operatorname{Iso}(L_1, L_2) = \operatorname{Gen}(\operatorname{div}(L_2, L_1))\) be a generating section witnessing \(\operatorname{LBIso}(L_1, L_2)\). Define \(\tilde{\omega} \in \operatorname{Gen}(\operatorname{div}(L_1, L_2))\) by setting, for each pair \((i_1, i_2) \in \mathcal{I}_{L_1} \times \mathcal{I}_{L_2}\),
\[
\tilde{\omega}_{i_1, i_2} := \left(\operatorname{res}_{U^{L_1}_{i_1} \cap U^{L_2}_{i_2} \subseteq U^{L_2}_{i_2} \cap U^{L_1}_{i_1}}(\omega_{i_2, i_1})\right)^{-1} \in \Gamma(X, U^{L_1}_{i_1} \cap U^{L_2}_{i_2})^\times.
\]
To check that \(\tilde{\omega}\) is generating, fix \((i_1, i_2), (i'_1, i'_2) \in \mathcal{I}_{L_1} \times \mathcal{I}_{L_2}\), and set
\[
V := (U^{L_1}_{i_1} \cap U^{L_2}_{i_2}) \cap (U^{L_1}_{i'_1} \cap U^{L_2}_{i'_2}), \qquad V' := (U^{L_2}_{i_2} \cap U^{L_1}_{i_1}) \cap (U^{L_2}_{i'_2} \cap U^{L_1}_{i'_1}).
\]
Clearly \(V \subseteq V'\). The generating identity for \(\omega\) at \((i_2, i_1)\) and \((i'_2, i'_1)\) holds in \(\Gamma(X, V')^\times\):
\[
\operatorname{res}_{V' \subseteq U^{L_2}_{i_2} \cap U^{L_1}_{i_1}}(\omega_{i_2, i_1}) = \operatorname{res}_{V' \subseteq U^{L_2}_{i_2} \cap U^{L_2}_{i'_2}}(\gamma^{L_2}_{i_2, i'_2}) \cdot \operatorname{res}_{V' \subseteq U^{L_1}_{i_1} \cap U^{L_1}_{i'_1}}(\gamma^{L_1}_{i_1, i'_1})^{-1} \cdot \operatorname{res}_{V' \subseteq U^{L_2}_{i'_2} \cap U^{L_1}_{i'_1}}(\omega_{i'_2, i'_1}).
\]
Restricting this equation along \(V \subseteq V'\) (a group homomorphism) gives an identity of the form \(u_0 = u_1 u_2^{-1} u_3\) in the abelian group \(\Gamma(X, V)^\times\). Inverting both sides and using commutativity yields
\[
u_0^{-1} = u_3^{-1} u_2 u_1^{-1} = (u_2 u_1^{-1}) u_3^{-1}.
\]
By compatibility of restriction with inversion and functoriality of restriction (collapsing each composite restriction to the single restriction onto \(V\)), the left-hand side equals \(\operatorname{res}_{V \subseteq U^{L_1}_{i_1} \cap U^{L_2}_{i_2}}(\tilde{\omega}_{i_1, i_2})\), while the right-hand side equals
\[
\operatorname{res}_{V \subseteq U^{L_1}_{i_1} \cap U^{L_1}_{i'_1}}(\gamma^{L_1}_{i_1, i'_1}) \cdot \operatorname{res}_{V \subseteq U^{L_2}_{i_2} \cap U^{L_2}_{i'_2}}(\gamma^{L_2}_{i_2, i'_2})^{-1} \cdot \operatorname{res}_{V \subseteq U^{L_1}_{i'_1} \cap U^{L_2}_{i'_2}}(\tilde{\omega}_{i'_1, i'_2}),
\]
which is precisely \(\gamma^{\operatorname{div}(L_1, L_2)}_{(i_1, i_2), (i'_1, i'_2)} \cdot \operatorname{res}_{V \subseteq U^{L_1}_{i'_1} \cap U^{L_2}_{i'_2}}(\tilde{\omega}_{i'_1, i'_2})\). Hence \(\tilde{\omega}\) is generating. \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.trans -->
**Theorem 11 (Transitivity of line-bundle isomorphism).** Let \(L_1, L_2, L_3\) be line-bundle presentations on \(X\) satisfying \(L_1.\mathrm{IsLB}\), \(L_2.\mathrm{IsLB}\), and \(L_3.\mathrm{IsLB}\). If \(\operatorname{LBIso}(L_1, L_2)\) and \(\operatorname{LBIso}(L_2, L_3)\), then \(\operatorname{LBIso}(L_1, L_3)\).

*Proof.* Using the identity chart pullback (Definition 7) on \(L_1\) and the pullback chart pullback \(\operatorname{ChartPull}(\mathrm{id}_X^* L_2, L_2, \mathrm{id}_X)\), the chart-pullback property of \(\operatorname{LBIso}\) converts \(\operatorname{LBIso}(L_1, L_2)\) into \(\operatorname{LBIso}(L_1, \mathrm{id}_X^* L_2)\), witnessed by a generating \(\omega' \in \operatorname{Iso}(L_1, \mathrm{id}_X^* L_2)\). Likewise, \(\operatorname{LBIso}(L_2, L_3)\) converts into \(\operatorname{LBIso}(L_2, \mathrm{id}_X^* L_3)\), witnessed by a generating \(\omega \in \operatorname{Iso}(L_2, \mathrm{id}_X^* L_3)\).

By the equivalence of \(\mathrm{IsGen}\) and \(\operatorname{PGen}\), both \(\omega\) and \(\omega'\) satisfy \(\operatorname{PGen}\). Since \(L_1, L_2, L_3\) satisfy \(\mathrm{IsLB}\), composition existence for triangles produces an isomorphism datum \(\omega'' \in \operatorname{Iso}(L_1, (\mathrm{id}_X \circ \mathrm{id}_X)^* L_3)\) satisfying \(\operatorname{Tri}(\omega, \omega', \omega'')\). Because \(\operatorname{Tri}\) preserves \(\operatorname{PGen}\) (using \(L_2.\mathrm{IsLB}\)), \(\omega''\) satisfies \(\operatorname{PGen}\), hence is generating, establishing \(\operatorname{LBIso}(L_1, (\mathrm{id}_X \circ \mathrm{id}_X)^* L_3)\). Applying the chart-pullback property of \(\operatorname{LBIso}\) once more with Definition 7 on \(L_1\) and Definition 8 on \(L_3\) (since \(\mathrm{id}_X \circ \mathrm{id}_X = \mathrm{id}_X\)) yields \(\operatorname{LBIso}(L_1, L_3)\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_corr -->
**Lemma 12 (Stalk germs of corresponding singleton generators agree).** Let \(L\) be a line-bundle presentation on \(X\), let \(\xi, \xi' : \{\star\} \to (Y \to X)\) and \(\varepsilon, \varepsilon' : \{\star\} \to \mathbb{Z}\), and let \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\) and \(t' \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi', \varepsilon'))\) satisfy \(\operatorname{Gen.Corr}(L, \xi, \varepsilon, \xi', \varepsilon', t, t')\). For every morphism \(q : Z \to Y\), point \(v \in Z\), and index \(j \in \mathcal{I}_L\), if \(q(v) \in W^L_{\xi, () \mapsto j}\) and \(q(v) \in W^L_{\xi', () \mapsto j}\), then
\[
\operatorname{gm}_{q, v, W^L_{\xi, () \mapsto j}}(t_{() \mapsto j}) = \operatorname{gm}_{q, v, W^L_{\xi', () \mapsto j}}(t'_{() \mapsto j}).
\]

*Proof.* Because the index type \(\{\star\}\) is a singleton, any assignment \(\{\star\} \to \mathcal{I}_L\) is automatically coherent (any two elements of \(\{\star\}\) are equal). Moreover, the two constant assignments \(() \mapsto j\) trivially take the same value \(j\) on all pairs of indices, so the compatibility hypothesis of \(\operatorname{Gen.Corr}\) holds. Applying \(\operatorname{Gen.Corr}\) therefore yields
\[
\operatorname{res}_{V \subseteq W^L_{\xi, () \mapsto j}}(t_{() \mapsto j}) = \operatorname{res}_{V \subseteq W^L_{\xi', () \mapsto j}}(t'_{() \mapsto j})
\]
in \(\Gamma(Y, V)^\times\), where \(V := W^L_{\xi, () \mapsto j} \cap W^L_{\xi', () \mapsto j}\). Since \(q(v) \in V\), applying \(\operatorname{gm}_{q, v, V}\) to both sides and using restriction invariance of \(\operatorname{gm}\) (which follows from naturality of \(q^\sharp\) with respect to open inclusions and compatibility of germs with restriction) yields
\[
\operatorname{gm}_{q, v, W^L_{\xi, () \mapsto j}}(t_{() \mapsto j}) = \operatorname{gm}_{q, v, V}(\operatorname{res}(t_{() \mapsto j})) = \operatorname{gm}_{q, v, V}(\operatorname{res}(t'_{() \mapsto j})) = \operatorname{gm}_{q, v, W^L_{\xi', () \mapsto j}}(t'_{() \mapsto j}). \qquad \square
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pullGen -->
**Lemma 13 (Stalk germ of a pulled-back generator).** Let \(L\) be a line-bundle presentation on \(X\), let \(K\) be a finite type, let \(\xi : K \to (Y \to X)\), let \(\varepsilon : K \to \mathbb{Z}\), and let \(t \in \operatorname{Gen}(L.\mathrm{LinComb}(\xi, \varepsilon))\). For any morphisms \(h : Z \to Y\) and \(q' : Z' \to Z\), any point \(v' \in Z'\), and any assignment \(j : K \to \mathcal{I}_L\), if \(q'(v') \in W^L_{k \mapsto \xi_k \circ h, j}\), then
\[
\operatorname{gm}_{q', v', W^L_{k \mapsto \xi_k \circ h, j}}\!\left(\operatorname{pullGen}(L, \xi, \varepsilon, t, h)_j\right) = \operatorname{gm}_{h \circ q', v', W^L_{\xi, j}}(t_j).
\]

*Proof.* Set \(V_1 := W^L_{k \mapsto \xi_k \circ h, j} \subseteq Z\) and \(V_2 := W^L_{\xi, j} \subseteq Y\). By definition of intersection charts, \(V_1 \subseteq h^{-1}(V_2)\); in particular, \(q'(v') \in V_1\) implies \((h \circ q')(v') = h(q'(v')) \in V_2\). Unfolding \(\operatorname{pullGen}\), its \(j\)-component is \(\operatorname{res}_{V_1 \subseteq h^{-1}(V_2)}(h^*_{V_2}(t_j))\). On underlying elements of the stalk \(\mathcal{O}_{Z', v'}\), the left-hand side is therefore
\[
\operatorname{germ}_{(q')^{-1}(V_1), v'}\!\left((q')^\sharp_{V_1}\!\left(\operatorname{res}_{V_1 \subseteq h^{-1}(V_2)}\!\left(h^\sharp_{V_2}(t_j)\right)\right)\right).
\]
By naturality of \((q')^\sharp\) for the inclusion \(V_1 \subseteq h^{-1}(V_2)\) and compatibility of germs with restriction, this equals
\[
\operatorname{germ}_{(q')^{-1}(h^{-1}(V_2)), v'}\!\left((q')^\sharp_{h^{-1}(V_2)}\!\left(h^\sharp_{V_2}(t_j)\right)\right).
\]
Since \((q')^{-1}(h^{-1}(V_2)) = (h \circ q')^{-1}(V_2)\) and \((h \circ q')^\sharp_{V_2} = (q')^\sharp_{h^{-1}(V_2)} \circ h^\sharp_{V_2}\), this equals
\[
\operatorname{germ}_{(h \circ q')^{-1}(V_2), v'}\!\left((h \circ q')^\sharp_{V_2}(t_j)\right),
\]
which is the underlying element of \(\operatorname{gm}_{h \circ q', v', V_2}(t_j)\). Thus the two units in \(\mathcal{O}_{Z', v'}^\times\) coincide. \(\square\)

### Stalk Comparisons Over a Field

Throughout this subsection, \(F\) is a field.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk -->
**Definition 14 (Field-to-stalk ring homomorphism).** For any point \(z \in \operatorname{Sp}(F)\), define the ring homomorphism
\[
\operatorname{toStk}_z : F \longrightarrow \mathcal{O}_{\operatorname{Sp}(F), z}
\]
as the composition
\[
F \xrightarrow{\;\Gamma\mathrm{Spec}_F^{-1}\;} \Gamma(\operatorname{Sp}(F), \top) \xrightarrow{\;\operatorname{germ}_{\top, z}\;} \mathcal{O}_{\operatorname{Sp}(F), z},
\]
where \(\Gamma\mathrm{Spec}_F : \Gamma(\operatorname{Sp}(F), \top) \xrightarrow{\sim} F\) is the canonical isomorphism on global sections of \(\operatorname{Sp}(F)\).

*Remark.* Because \(F\) is a field and the stalk \(\mathcal{O}_{\operatorname{Sp}(F), z}\) is a local ring (hence nontrivial, as \(1 \ne 0\)), the ring homomorphism \(\operatorname{toStk}_z\) is injective.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.top_le_iff_mem -->
**Lemma 15 (Preimage of an open set under an \(F\)-point).** Let \(X\) be a scheme, let \(p : \operatorname{Sp}(F) \to X\), let \(V \subseteq X\) be an open subset, and let \(z \in \operatorname{Sp}(F)\). Then
\[
\top \subseteq p^{-1}(V) \iff p(z) \in V.
\]

*Proof.* If \(\top \subseteq p^{-1}(V)\), then \(z \in \top\) implies \(z \in p^{-1}(V)\), i.e., \(p(z) \in V\). Conversely, assume \(p(z) \in V\) and let \(z' \in \operatorname{Sp}(F)\). Because \(F\) is a field, its only prime ideal is \((0)\), so \(z' = z\). Hence \(p(z') = p(z) \in V\), showing \(z' \in p^{-1}(V)\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk_valF -->
**Lemma 16 (Compatibility of field evaluation with stalk germs).** Let \(X\) be a scheme, let \(p : \operatorname{Sp}(F) \to X\), let \(V \subseteq X\) be an open subset, let \(z \in \operatorname{Sp}(F)\) satisfy \(p(z) \in V\), and let \(u \in \Gamma(X, V)^\times\). Then, as elements of \(\mathcal{O}_{\operatorname{Sp}(F), z}\),
\[
\operatorname{toStk}_z(\operatorname{valF}(p, V, u)) = \operatorname{gm}_{p, z, V}(u).
\]

*Proof.* By Lemma 15, the hypothesis \(p(z) \in V\) gives \(\top \subseteq p^{-1}(V)\). Therefore \(\operatorname{valF}(p, V, u) = \Gamma\mathrm{Spec}_F(p^\sharp_{V, \top}(u))\). Applying \(\operatorname{toStk}_z = \operatorname{germ}_{\top, z} \circ \Gamma\mathrm{Spec}_F^{-1}\) cancels \(\Gamma\mathrm{Spec}_F^{-1} \circ \Gamma\mathrm{Spec}_F = \mathrm{id}\), leaving
\[
\operatorname{toStk}_z(\operatorname{valF}(p, V, u)) = \operatorname{germ}_{\top, z}(p^\sharp_{V, \top}(u)).
\]
By definition, \(p^\sharp_{V, \top}\) is the restriction of \(p^\sharp_V\) from \(p^{-1}(V)\) to \(\top\). Compatibility of germs with restriction yields
\[
\operatorname{germ}_{\top, z}(p^\sharp_{V, \top}(u)) = \operatorname{germ}_{p^{-1}(V), z}(p^\sharp_V(u)) = \operatorname{gm}_{p, z, V}(u),
\]
where the last equality holds because \(p(z) \in V\). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_iff -->
**Theorem 17 (Stalk-germ characterization of generator comparison).** Let \(B, B_0\) be schemes, let \(M\) on \(B\) and \(M_0\) on \(B_0\) be line-bundle presentations, let \(K\) be a finite type, let \(\varepsilon : K \to \mathbb{Z}\), let \(\beta : B \to B_0\), and let \(\omega \in \operatorname{Iso}(M, \beta^* M_0)\). Let \(\mathbf{p} : K \to (\operatorname{Sp}(F) \to B)\) and \(\mathbf{p}_0 : K \to (\operatorname{Sp}(F) \to B_0)\), let \(t \in \operatorname{Gen}(M.\mathrm{LinComb}(\mathbf{p}, \varepsilon))\) and \(t_0 \in \operatorname{Gen}(M_0.\mathrm{LinComb}(\mathbf{p}_0, \varepsilon))\), let \(\lambda \in F\), and let \(z \in \operatorname{Sp}(F)\). Then \(\operatorname{GenRel}(\omega, t, t_0, \lambda)\) holds if and only if:
1. \(\beta \circ \mathbf{p}_k = \mathbf{p}_{0, k}\) for all \(k \in K\); and
2. for all assignments \(j : K \to \mathcal{I}_M\) and \(j_0 : K \to \mathcal{I}_{M_0}\) such that \(\beta(\mathbf{p}_k(z)) \in U^{M_0}_{j_0(k)}\) for all \(k \in K\) and \(\mathbf{p}_k(z) \in U^M_{j(k)}\) for all \(k \in K\), we have the equality in \(\mathcal{O}_{\operatorname{Sp}(F), z}\):
   \[
   \left(\prod_{k \in K} \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}^{\varepsilon(k)}\right) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^M_{\mathbf{p}, j}}(t_j) = \operatorname{toStk}_z(\lambda) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^{M_0}_{\mathbf{p}_0, j_0}}((t_0)_{j_0}).
   \]

*Proof.* The first condition is identical on both sides, so assume \(\beta \circ \mathbf{p}_k = \mathbf{p}_{0, k}\) for all \(k \in K\). For any assignments \(j : K \to \mathcal{I}_M\) and \(j_0 : K \to \mathcal{I}_{M_0}\), Lemma 15 and the characterization of pullback charts show that for each \(k \in K\),
\[
\top \subseteq \mathbf{p}_k^{-1}\!\left(U^{\beta^* M_0}_{() \mapsto j_0(k)} \cap U^M_{j(k)}\right) \iff \beta(\mathbf{p}_k(z)) \in U^{M_0}_{j_0(k)} \;\text{ and }\; \mathbf{p}_k(z) \in U^M_{j(k)}.
\]
Thus it suffices to fix \(j, j_0\) satisfying both pointwise memberships for all \(k \in K\) and show that the corresponding field equation in \(\operatorname{GenRel}\) is equivalent to the stalk equation in (2).

Write \(V_k := U^{\beta^* M_0}_{() \mapsto j_0(k)} \cap U^M_{j(k)}\) and \(w_k := \operatorname{valF}(\mathbf{p}_k, V_k, \omega_{() \mapsto j_0(k), j(k)}) \in F\). By Lemma 16, we have:
- \(\operatorname{toStk}_z(\operatorname{valF}(\mathrm{id}_{\operatorname{Sp}(F)}, W^M_{\mathbf{p}, j}, t_j)) = \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^M_{\mathbf{p}, j}}(t_j)\), since \(z \in W^M_{\mathbf{p}, j}\);
- \(\operatorname{toStk}_z(\operatorname{valF}(\mathrm{id}_{\operatorname{Sp}(F)}, W^{M_0}_{\mathbf{p}_0, j_0}, (t_0)_{j_0})) = \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^{M_0}_{\mathbf{p}_0, j_0}}((t_0)_{j_0})\), since for every \(k \in K\), \(\mathbf{p}_{0, k}(z) = \beta(\mathbf{p}_k(z)) \in U^{M_0}_{j_0(k)}\);
- \(\operatorname{toStk}_z(w_k) = \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}\) for every \(k \in K\), since \(\mathbf{p}_k(z) \in V_k\).

Because each \(\operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}\) is a unit in \(\mathcal{O}_{\operatorname{Sp}(F), z}\), it is nonzero, so \(\operatorname{toStk}_z(w_k) \ne 0\) and hence \(w_k \ne 0\) in \(F\). Thus \(w_k\) is a unit in \(F^\times\) whose image under the unit map induced by \(\operatorname{toStk}_z\) is \(\operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}\). Consequently, for every \(k \in K\),
\[
\operatorname{toStk}_z(w_k^{-\varepsilon(k)}) = \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}^{-\varepsilon(k)} = \left(\operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}^{\varepsilon(k)}\right)^{-1}.
\]
Taking the product over \(k \in K\) and using that \(\operatorname{toStk}_z\) is a ring homomorphism and \(\mathcal{O}_{\operatorname{Sp}(F), z}^\times\) is commutative gives
\[
\operatorname{toStk}_z\!\left(\prod_{k \in K} w_k^{-\varepsilon(k)}\right) = \Pi^{-1}, \qquad \text{where } \Pi := \prod_{k \in K} \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), j(k)}^{\varepsilon(k)} \in \mathcal{O}_{\operatorname{Sp}(F), z}^\times.
\]
Since \(\operatorname{toStk}_z : F \to \mathcal{O}_{\operatorname{Sp}(F), z}\) is injective (Definition 14), the field equation in \(\operatorname{GenRel}\) holds if and only if its image under \(\operatorname{toStk}_z\) holds in \(\mathcal{O}_{\operatorname{Sp}(F), z}\). Substituting the evaluations above and commuting \(\operatorname{toStk}_z(\lambda)\) with \(\Pi^{-1}\), this image equation is
\[
\operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^M_{\mathbf{p}, j}}(t_j) = \Pi^{-1} \cdot \left(\operatorname{toStk}_z(\lambda) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^{M_0}_{\mathbf{p}_0, j_0}}((t_0)_{j_0})\right).
\]
Because \(\Pi\) is a unit in \(\mathcal{O}_{\operatorname{Sp}(F), z}\), multiplying by \(\Pi\) shows that this is equivalent to the desired equation (2). \(\square\)

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_transfer -->
**Theorem 18 (Transfer of generator comparison across a pullback triangle).** Let \(B, B', B_0\) be schemes, let \(M\) on \(B\), \(M'\) on \(B'\), and \(M_0\) on \(B_0\) be line-bundle presentations, let \(K\) be a finite type, and let \(\varepsilon : K \to \mathbb{Z}\). Let \(\beta : B \to B_0\) and \(\Phi : B' \to B\), and let \(\omega \in \operatorname{Iso}(M, \beta^* M_0)\), \(\omega_D \in \operatorname{Iso}(M', \Phi^* M)\), and \(\omega' \in \operatorname{Iso}(M', (\beta \circ \Phi)^* M_0)\) satisfy \(\operatorname{Tri}(\omega, \omega_D, \omega')\). Assume \(M.\mathrm{IsLB}\) and \(M'.\mathrm{IsLB}\). Let \(\mathbf{p} : K \to (\operatorname{Sp}(F) \to B)\), \(\mathbf{p}' : K \to (\operatorname{Sp}(F) \to B')\), and \(\mathbf{p}_0 : K \to (\operatorname{Sp}(F) \to B_0)\) satisfy
\[
\Phi \circ \mathbf{p}'_k = \mathbf{p}_k \circ \mathrm{id}_{\operatorname{Sp}(F)} \qquad \text{for all } k \in K.
\]
Let \(t \in \operatorname{Gen}(M.\mathrm{LinComb}(\mathbf{p}, \varepsilon))\), \(t' \in \operatorname{Gen}(M'.\mathrm{LinComb}(\mathbf{p}', \varepsilon))\), and \(t_0 \in \operatorname{Gen}(M_0.\mathrm{LinComb}(\mathbf{p}_0, \varepsilon))\), and assume \(\operatorname{PMaps}(\omega_D, \mathbf{p}', \mathbf{p}, \varepsilon, t', t, \mathrm{id}_{\operatorname{Sp}(F)})\). Then for every \(\lambda \in F\),
\[
\operatorname{GenRel}(\omega, t, t_0, \lambda) \iff \operatorname{GenRel}(\omega', t', t_0, \lambda).
\]

*Proof.* Since \(F\) is a field, \(\operatorname{Sp}(F)\) is nonempty; let \(z \in \operatorname{Sp}(F)\) be its unique point. By hypothesis, \(\Phi \circ \mathbf{p}'_k = \mathbf{p}_k\) for every \(k \in K\), so in particular \(\mathbf{p}_k(z) = \Phi(\mathbf{p}'_k(z))\) and \((\beta \circ \Phi) \circ \mathbf{p}'_k = \beta \circ \mathbf{p}_k\).

First observe the following key identity in \(\mathcal{O}_{\operatorname{Sp}(F), z}^\times\): for any assignments \(j_0 : K \to \mathcal{I}_{M_0}\), \(i : K \to \mathcal{I}_M\), and \(j' : K \to \mathcal{I}_{M'}\) such that \(\beta(\Phi(\mathbf{p}'_k(z))) \in U^{M_0}_{j_0(k)}\), \(\Phi(\mathbf{p}'_k(z)) \in U^M_{i(k)}\), and \(\mathbf{p}'_k(z) \in U^{M'}_{j'(k)}\) for all \(k \in K\), the product formula for \(\operatorname{Tri}(\omega, \omega_D, \omega')\) applied with \(q = \mathrm{id}_{\operatorname{Sp}(F)}\) gives
\[
\prod_{k \in K} \operatorname{gw}_{\omega', \mathbf{p}'_k, z, j_0(k), j'(k)}^{\varepsilon(k)} = \left(\prod_{k \in K} \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), i(k)}^{\varepsilon(k)}\right) \cdot \left(\prod_{k \in K} \operatorname{gw}_{\omega_D, \mathbf{p}'_k, z, i(k), j'(k)}^{\varepsilon(k)}\right),
\]
while the \(\operatorname{PMaps}\) hypothesis applied with \(Z = \operatorname{Sp}(F)\), \(q = \mathrm{id}_{\operatorname{Sp}(F)}\), and point \(z\) gives
\[
\operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^M_{\mathbf{p}, i}}(t_i) = \left(\prod_{k \in K} \operatorname{gw}_{\omega_D, \mathbf{p}'_k, z, i(k), j'(k)}^{\varepsilon(k)}\right) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^{M'}_{\mathbf{p}', j'}}(t'_{j'}).
\]
By associativity of multiplication in \(\mathcal{O}_{\operatorname{Sp}(F), z}^\times\), combining these two identities yields
\[
\left(\prod_{k \in K} \operatorname{gw}_{\omega', \mathbf{p}'_k, z, j_0(k), j'(k)}^{\varepsilon(k)}\right) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^{M'}_{\mathbf{p}', j'}}(t'_{j'}) = \left(\prod_{k \in K} \operatorname{gw}_{\omega, \mathbf{p}_k, z, j_0(k), i(k)}^{\varepsilon(k)}\right) \cdot \operatorname{gm}_{\mathrm{id}_{\operatorname{Sp}(F)}, z, W^M_{\mathbf{p}, i}}(t_i).
\]

Now rewrite both sides of the claimed equivalence using Theorem 17 at \(z\). The first conditions match because \((\beta \circ \Phi) \circ \mathbf{p}'_k = \beta \circ \mathbf{p}_k\) for all \(k \in K\). For the second conditions:
- \((\Rightarrow)\) Suppose the stalk condition for \(\omega\) holds, and let \(j' : K \to \mathcal{I}_{M'}\) and \(j_0 : K \to \mathcal{I}_{M_0}\) satisfy \(\beta(\Phi(\mathbf{p}'_k(z))) \in U^{M_0}_{j_0(k)}\) and \(\mathbf{p}'_k(z) \in U^{M'}_{j'(k)}\) for all \(k \in K\). Since \(M.\mathrm{IsLB}\), the charts of \(M\) cover \(B\), so for each \(k \in K\) we may choose \(i(k) \in \mathcal{I}_M\) with \(\Phi(\mathbf{p}'_k(z)) \in U^M_{i(k)}\). Then \(\beta(\mathbf{p}_k(z)) \in U^{M_0}_{j_0(k)}\) and \(\mathbf{p}_k(z) \in U^M_{i(k)}\) for all \(k \in K\). Applying the key identity and then the hypothesis for \((i, j_0)\) gives the desired equality for \((j', j_0)\).
- \((\Leftarrow)\) Suppose the stalk condition for \(\omega'\) holds, and let \(i : K \to \mathcal{I}_M\) and \(j_0 : K \to \mathcal{I}_{M_0}\) satisfy \(\beta(\mathbf{p}_k(z)) \in U^{M_0}_{j_0(k)}\) and \(\mathbf{p}_k(z) \in U^M_{i(k)}\) for all \(k \in K\). Since \(M'.\mathrm{IsLB}\), the charts of \(M'\) cover \(B'\), so for each \(k \in K\) we may choose \(j'(k) \in \mathcal{I}_{M'}\) with \(\mathbf{p}'_k(z) \in U^{M'}_{j'(k)}\). Since \(\mathbf{p}_k(z) = \Phi(\mathbf{p}'_k(z))\), the key identity and the hypothesis for \((j', j_0)\) give the desired equality for \((i, j_0)\).

Note that when \(K = \emptyset\), the empty products equal \(1\) and all chart-existence choices hold vacuously. \(\square\)
