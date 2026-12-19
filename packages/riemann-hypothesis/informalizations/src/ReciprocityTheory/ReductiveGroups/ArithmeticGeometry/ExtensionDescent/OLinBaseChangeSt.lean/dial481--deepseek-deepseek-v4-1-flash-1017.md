---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/OLinBaseChangeSt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module formulates a compatibility predicate for greater-point data under base change, three base-change and existence principles in the extension-descent theory for abelian schemes with degeneration data, and a combined proposition packaging those three principles together. No proofs are supplied in the module; all declarations are definitions of propositions.

We use the following terminology and notation. Let \(R\) be an integral domain with fraction field \(K = \operatorname{Frac} R\), and let \(j_K : \operatorname{Spec} K \to \operatorname{Spec} R\) be the canonical morphism. An ideal \(I \subseteq R\) is *admissible* when \(R\) is a Noetherian integrally closed domain that is complete for the \(I\)-adic topology. A *polarized abelian variety datum* over a scheme \(S\) consists of an abelian scheme \(A\) over \(S\) of relative dimension \(g\) equipped with a rigidified, symmetric, relatively ample line-bundle datum \(L_A\) having trivial polarization kernel.

A *degeneration pre-datum* \(D\) over \(R\) supplies a polarized abelian variety datum \((B, L_B)\) over \(\operatorname{Spec} R\) with rigidification \(\mathrm{rig}\), symmetry isomorphism \(\mathrm{sym}\), and cubical structure on \(L_B\); a character lattice \(X\); an additive family of sections \(c(\chi) : \operatorname{Spec} R \to B\) for \(\chi \in X\) (with generic fiber \(c_K(\chi) : \operatorname{Spec} K \to B\)); and generating sections \(\psi(\chi)\) of \(c_K(\chi)^* L_B^{-1}\) over \(\operatorname{Spec} K\), from which one defines the pairing
\[
\tau(a, b) = \psi(a+b)\,\psi(a)^{-1}\,\psi(b)^{-1}\,\mathrm{rig}_K^{-1}
\]
for \(a, b \in X\). A *degeneration datum* \(\mathcal{D}\) over \((R, I)\) consists of a degeneration pre-datum \(D\) over \(R\) satisfying:
- *evenness*: \(\psi(-\chi) \cdot c_K(\chi)^*\mathrm{sym}\) corresponds to \(\psi(\chi)\) for all \(\chi \in X\);
- *bimultiplicativity*: \(\tau(a + a', b)\) multiplied by the pullback of the cubical trivialization at \((c_K(a), c_K(a'), c_K(b))\) corresponds to \(\tau(a, b)\tau(a', b)\) for all \(a, a', b \in X\);
- *positivity*: for every nonzero \(\chi \in X\), \(\psi(\chi)\) lies in \(I\) (meaning that on every affine open \(V \subseteq \operatorname{Spec} R\) contained in the pullback of a chart of \(L_B\) along \(c(\chi)\), the generic-fiber unit \(\psi(\chi)\) is the image of an element of \(I \cdot \Gamma(\operatorname{Spec} R, V)\)); and
- *decay*: for every \(n \in \mathbb{N}\), only finitely many \(\chi \in X\) fail to have \(\psi(\chi)\) lie in \(I^n\).

Given \((R, I, \mathcal{D})\), a polarized abelian variety datum \(A\) over \(\operatorname{Spec} K\), and a commutative group scheme \(G\) over \(\operatorname{Spec} R\), a *uniformization pre-datum* \(U_0\) for \((I, \mathcal{D}, A, G)\) consists of proofs that \(G \to \operatorname{Spec} R\) is smooth and separated, a group isomorphism \(\gamma : G_K \xrightarrow{\sim} A\) over \(\operatorname{Spec} K\) (where \(G_K = G \times_{\operatorname{Spec} R} \operatorname{Spec} K\)), a rigidified symmetric cubical line-bundle datum \(L_G\) on \(G\), an extension witness, and compatible coordinate and line-bundle comparison data on every \(I^e\)-thickening (\(e \in \mathbb{N}\)). A *uniformization datum* \(U\) for \((I, \mathcal{D}, A, G)\) is a uniformization pre-datum \(U_0\) such that for every integer \(k \ge 1\), the expansion relation induces a bijection between sections of \(L_G^{\otimes k}\) on \(G_K\) and \(k\)-families of sections on \(B_K\).

For a field \(F\) equipped with a \(K\)-algebra structure, we regard \(\operatorname{Spec} F\) as a scheme over \(\operatorname{Spec} K\) via \(K \to F\) and over \(\operatorname{Spec} R\) via \(R \to K \to F\). A *greater-point datum* \(g\) for \(D\) over \(F\) consists of a point \(b : \operatorname{Spec} F \to B\) over \(\operatorname{Spec} R\) together with generating sections \(s(\chi)\) (\(\chi \in X\)) of the corresponding weight-\((-1,1,1,-1)\) theta line bundle on \(\operatorname{Spec} F\), satisfying normalization at \(\chi = 0\) and multiplicativity in \(\chi\). A *\(k\)-th quotient point* \(p = (y, g)\) for \(D\) over \(F\) consists of a character \(y \in X\) and a greater-point datum \(g\) for \(D\) over \(F\) such that there exists a greater-point datum \(h\) that is both a \(k\)-fold sum of \(g\) (via a chain of \(k\) additions starting from a zero datum) and the period-map image of \(y\). For an open subset \(W \subseteq \operatorname{Spec} R\), a *local theta-generator datum* on \(W\) assigns to each \(\chi \in X\) a generating section \(\psi_W(\chi)\) of \((c(\chi)|_W)^* L_B^{-1}\) whose pullback to \(j_K^{-1}(W)\) agrees with \(\psi(\chi)\).

Finally, given a ring homomorphism \(\varphi : R \to R'\) with induced morphism \(f_\varphi : \operatorname{Spec} R' \to \operatorname{Spec} R\), a *base-change comparison* \(h_D\) from a degeneration pre-datum \(D = (B, L_B, X)\) over \(R\) to a degeneration pre-datum \(D' = (B', L_{B'}, X')\) over \(R'\) provides a group isomorphism \(e : B' \xrightarrow{\sim} f_\varphi^* B\), a generating line-bundle isomorphism \(w : L_{B'} \xrightarrow{\sim} (p_B \circ e)^* L_B\) (where \(p_B : f_\varphi^* B \to B\) is the projection) compatible with rigidifications, an additive isomorphism \(x_e : X' \xrightarrow{\sim} X\) compatible with \(c\) and \(c'\), and local theta-generator data \(\psi_W\) on an open \(W \subseteq \operatorname{Spec} R\) together with a morphism \(g : \operatorname{Spec} K' \to W\) over \(\operatorname{Spec} R\) (where \(K' = \operatorname{Frac} R'\)) such that for every \(\chi \in X'\), \(w\) maps \(\psi'(\chi)\) at \((c'_K(\chi), -1)\) to a generator correlated with \(g^*(\psi_W(x_e(\chi)))\). When \(O\) is a commutative ring with involution acting on \(X\) and on \(D\) (in particular via an action \(\iota_B\) on \(B\)), an element \(w_0 \in O\) satisfies the *trace-form twist condition* for \((D, \iota_D)\) if there exists a generating section \(u\) of
\[
(\operatorname{id}_B + \iota_B(w_0))^* L_B \otimes L_B^{\otimes(-2)} \otimes \iota_B(w_0)^* L_B^{-1} \otimes e_B^* L_B^{\otimes 2}
\]
on \(B\) whose pullback along the identity section \(e_B\) matches \(1\) and such that for every \(y \in X\), \(\tau(y, w_0 \cdot y) \cdot c_K(y)^* u\) matches \(\psi(y) \cdot \mathrm{rig}_K\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IsPullGtF -->
**Definition 1 (Compatibility of greater-point data under base change).** Let \(R, R'\) be integral domains, let \(\varphi : R \to R'\) be a ring homomorphism, and let \(D = (B, L_B, X)\) and \(D' = (B', L_{B'}, X')\) be degeneration pre-data over \(R\) and \(R'\). Let \(h_D = (e, w, x_e, \dots)\) be a base-change comparison for \(\varphi\) from \(D\) to \(D'\), and write \(\pi_B = p_B \circ e : B' \to B\) for the composite of \(e : B' \xrightarrow{\sim} f_\varphi^* B\) with the projection \(p_B : f_\varphi^* B \to B\). Let \(F\) be a field equipped with algebra structures over \(\operatorname{Frac} R\) and \(\operatorname{Frac} R'\). Greater-point data \(g = (b, s)\) for \((D, F)\) and \(g' = (b', s')\) for \((D', F)\) are *compatible under* \(h_D\) if:

1. \(\pi_B \circ b' = b\) as morphisms \(\operatorname{Spec} F \to B\); and
2. for every \(\chi \in X'\), letting \(\phi'_{g',\chi,0}, \dots, \phi'_{g',\chi,3} : \operatorname{Spec} F \to B'\) and \(\phi_{g,x_e(\chi),0}, \dots, \phi_{g,x_e(\chi),3} : \operatorname{Spec} F \to B\) be the four theta-coordinate morphisms, one has \(\pi_B \circ \phi'_{g',\chi,m} = \phi_{g,x_e(\chi),m}\) for each \(m \in \{0, 1, 2, 3\}\), and the isomorphism of combined line bundles with weight vector \((-1, 1, 1, -1)\) induced by \(w\) maps \(s'(\chi)\) to the pullback along \(\pi_B\) of \(s(x_e(\chi))\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.OLinBaseChangeSt -->
**Definition 2 (\(O\)-linear base-change principle).** The *\(O\)-linear base-change principle* asserts that for all integral domains \(R, R'\) with admissible ideals \(I \subseteq R\) and \(I' \subseteq R'\), every ring homomorphism \(\varphi : R \to R'\), every degeneration datum \(\mathcal{D}\) over \((R, I)\) with underlying pre-datum \(D = (B, L_B, X)\), every polarized abelian variety datum \(A\) over \(\operatorname{Spec}\operatorname{Frac} R\), every commutative group scheme \(G\) over \(\operatorname{Spec} R\) with uniformization datum \(U\), every corresponding tuple \((\mathcal{D}', A', G', U')\) over \((R', I')\) equipped with a group isomorphism \(\beta : G' \xrightarrow{\sim} f_\varphi^* G\), a base-change comparison \(h_D = (e, w, x_e, \dots)\) from \(D\) to \(D'\), and a base-change comparison of uniformizations from \(U\) to \(U'\), the following holds.

Let \(O\) be a commutative ring with involution such that \(X\) is an \(O\)-module and \((D, A, G)\) carry compatible \(O\)-actions \((\iota_D, \iota_A, \iota_G)\) for which \(U\) is \(O\)-linear. Suppose \(G'\) carries an \(O\)-action \(\iota_{G'}\) intertwining \(\beta\) with \(f_\varphi^* \iota_G\) (that is, \(\beta \circ \iota_{G'}(a) = f_\varphi^*(\iota_G(a)) \circ \beta\) for all \(a \in O\)), and suppose \(A'\) carries an \(O\)-action \(\iota_{A'}\) intertwining the uniformization isomorphism \(\gamma' : G'_{K'} \xrightarrow{\sim} A'\) with \(j_{K'}^* \iota_{G'}\) (that is, \(\gamma' \circ j_{K'}^*(\iota_{G'}(a)) = \iota_{A'}(a) \circ \gamma'\) for all \(a \in O\)). Then there exist an \(O\)-module structure on \(X'\) and an \(O\)-action \(\iota_{D'}\) on \(D'\) (with induced action \(\iota_{B'}\) on \(B'\)) such that:
1. \(x_e(a \cdot y) = a \cdot x_e(y)\) for all \(a \in O\) and \(y \in X'\);
2. \(e \circ \iota_{B'}(a) = f_\varphi^*(\iota_B(a)) \circ e\) for all \(a \in O\);
3. \(U'\) is \(O\)-linear with respect to \((\iota_{D'}, \iota_{A'}, \iota_{G'})\); and
4. every \(w_0 \in O\) satisfying the trace-form twist condition for \((D, \iota_D)\) also satisfies the trace-form twist condition for \((D', \iota_{D'})\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QkBaseChangeSt -->
**Definition 3 (Quotient-point base-change principle).** In the setting of Definition 2 (without the \(O\)-actions), let \(F\) be a field equipped with algebra structures over \(K = \operatorname{Frac} R\) and \(K' = \operatorname{Frac} R'\) that agree on \(R\), meaning that the composite \(R \to K \to F\) equals \(R \xrightarrow{\varphi} R' \to K' \to F\). Let \(k \ge 1\). Let \(p = (y, g)\) be a \(k\)-th quotient point for \((D, F)\), let \(x : \operatorname{Spec} F \to A\) be an \(F\)-point over \(\operatorname{Spec} K\), and let \(p' = (y', g')\) and \(x' : \operatorname{Spec} F \to A'\) be the analogous data for \((D', F, A')\). Assume:
1. \(y' = x_e^{-1}(y)\);
2. the greater-point data \(g\) and \(g'\) are compatible under \(h_D\) in the sense of Definition 1; and
3. the points \(x'\) and \(x\) agree after transport to \(G\), meaning that the composite
\[
\operatorname{Spec} F \xrightarrow{x'} A' \xrightarrow{(\gamma')^{-1}} G'_{K'} \xrightarrow{\operatorname{pr}_{G'}} G' \xrightarrow{\beta} f_\varphi^* G \xrightarrow{p_G} G
\]
equals the composite
\[
\operatorname{Spec} F \xrightarrow{x} A \xrightarrow{\gamma^{-1}} G_K \xrightarrow{\operatorname{pr}_G} G.
\]

The *quotient-point base-change principle* asserts that if \((p, x)\) satisfies the uniformized quotient-to-abelian condition for \(U\) — namely, for every generating line-bundle isomorphism \(w : \gamma^* L_A \xrightarrow{\sim} \operatorname{pr}_G^* L_G\) on \(G_K\), one has \(x^k = 1\) and for every element \(\theta\) of the theta group of \(L_A^{\otimes k}\) over \(\operatorname{Spec} F\) lying over \(x\) there exists a generating section \(w_p\) of the line bundle on \(\operatorname{Spec} F\) associated to \((b, k)\) such that sections \(t, t'\) of \(L_A^{\otimes k}\) related by the action of \(\theta\) and expanding relative to \(w\) to \(k\)-families \(s, s'\) satisfy the translation-compatibility relation for \((p, w_p)\) — then \((p', x')\) satisfies the corresponding uniformized quotient-to-abelian condition for \(U'\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.PsiOnExistsSt -->
**Definition 4 (Existence of local theta-generator data near the generic point).** This principle asserts that for every integral domain \(R\), every admissible ideal \(I \subseteq R\), and every degeneration datum \(\mathcal{D}\) over \((R, I)\) with underlying pre-datum \(D\), there exists an open subset \(W \subseteq \operatorname{Spec} R\) containing the generic point of \(\operatorname{Spec} R\) that admits a local theta-generator datum for \(D\) on \(W\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Laws5 -->
**Definition 5 (The base-change and existence law package).** This proposition is the conjunction of the three principles above: the \(O\)-linear base-change principle (Definition 2), the quotient-point base-change principle (Definition 3), and the existence of local theta-generator data near the generic point (Definition 4).

No proof of any of these propositions is contained in the module.
