---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/UniformisationConclusion.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines the algebraic and geometric structures underlying PEL uniformisation of degenerating semiabelian schemes, torsion and Tate-module isomorphisms for $Q_k$-points, formal arc data for integral models, and the local-to-global toroidal compactification clauses ($N_3$, $N_4$, and Part I). It is purely definitional: all proposition-valued declarations in this module—in particular Definitions 5–10, 12–16, and 19–22 (including the uniformisation conclusion, split fibres, clauses $N_3$ and $N_4$, and Part I)—are statement-only propositions with no proofs supplied here. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

Let $E$ be a CM number field with ring of integers $\mathcal O_E$ and maximal real subfield $E^+$. A *host datum* $H$ for $E$ consists of a prime integer $d_H \equiv 7 \pmod{16}$, an element $r_H \in \mathcal O_E$ with $r_H^2 = -d_H$, an element $w_H \in \mathcal O_E$ with $2w_H = 1 + r_H$, a ring involution $c_H : \mathcal O_E \xrightarrow{\sim} \mathcal O_E$ inducing complex conjugation on $E$, the condition that $\mathcal O_{E^+} \subseteq \mathcal O_E$ is unramified, and a complex square root $r_{H,\mathbb C} \in \mathbb C$ with $r_{H,\mathbb C}^2 = -d_H$. For a commutative ring $R$, write $\operatorname{Spec} R$ for its spectrum, $j_K(R) : \operatorname{Spec}(\operatorname{Frac} R) \to \operatorname{Spec} R$ for the localization morphism, and $\operatorname{Spec}(\phi) : \operatorname{Spec} R' \to \operatorname{Spec} R$ for the morphism induced by a ring homomorphism $\phi : R \to R'$. For a domain $R$ and a field $F$ over $\operatorname{Frac} R$, write $j_{F,K} : \operatorname{Spec} F \to \operatorname{Spec}(\operatorname{Frac} R)$ for the induced morphism.

A *line-bundle datum* $L$ on a scheme $X$ consists of an index set $I(L)$, an open cover $\{U_L(i)\}_{i \in I(L)}$, and transition units $g_{ij}$ on $U_L(i) \cap U_L(j)$ satisfying the cocycle condition. A *generating section* is a compatible family of local units; a *linear combination* $\operatorname{LC}(L; \mathrm{pt}, \varepsilon)$ attached to morphisms $\mathrm{pt}_k : T \to X$ and integer exponents $\varepsilon_k$ is the corresponding tensor product $\bigotimes_k (\mathrm{pt}_k^* L)^{\otimes \varepsilon_k}$. Two generating sections *correlate* if their unit values agree after passing to a common refinement and compatible choices of indices.

For a scheme $S$, an *SAB datum* $t$ over $S$ consists of a commutative semiabelian group scheme $G_t \to S$, an $\mathcal O_E$-action $\mathrm{act}_t$ on $G_t$, a symmetric rigidified line-bundle datum $P_t = (L_t, r_t)$ on $G_t$ equipped with a cubical structure $c_t$, adjointness isomorphisms for the $\mathcal O_E$-action, and a primitivity isomorphism. For SAB data $t'$ over $S'$ and $t$ over $S$ and a morphism $f : S' \to S$, an *SAB morphism* $m : t' \to t$ over $f$ consists of a cube map between $G_{t'}$ and $G_t$ with underlying morphism $\varphi_m : G_{t'} \to G_t$ and base map $f$ that is a group pullback along $f$, intertwines the $\mathcal O_E$-actions, and pulls back $c_t$ to $c_{t'}$.

For a commutative domain $R$, *degeneration pre-data* $D$ over $R$ consist of a principally polarized abelian scheme $A_D \to \operatorname{Spec} R$ equipped with a symmetric, relatively ample, rigidified line-bundle datum $L_D$ (with rigidification $\mathrm{rig}_D$ and trivialized canonical bundle), a free finite-rank abelian group (character lattice) $X_D$, an additive map $c_D : X_D \to A_D(\operatorname{Spec} R)$ (with base change $x_{K,D} : X_D \to A_D(\operatorname{Spec}\operatorname{Frac} R)$), and families of generating sections $\psi_y$ and $\tau_{y,z}$ for $y, z \in X_D$. *Degeneration data* over $(R, I)$ (for an ideal $I \subseteq R$) consist of degeneration pre-data together with parity ($\psi$ even), bimultiplicativity of $\tau$, positivity of $\psi$ with respect to $I$, and the tending-to-infinity condition. For degeneration pre-data $D$ over $R$, a field $F$ over $\operatorname{Frac} R$, and $k \in \mathbb N$, a *$Q_k$-point* $p$ of $D$ over $F$ consists of a lattice element $y_p \in X_D$ and a $G_t$-point $g_p$ over $F$ (consisting of a base point $b_{g_p} : \operatorname{Spec} F \to A_D$ and sections $s_{g_p}(\chi)$ for $\chi \in X_D$) such that $k \cdot g_p$ equals the $\iota$-image of $y_p$. Two $Q_k$-points $p, p'$ are *equivalent* (written $p \sim p'$) if there exists $z \in X_D$ with $y_{p'} = y_p + kz$ and $g_{p'}$ is the sum of $g_p$ with the $\iota$-image of $z$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host.starRing -->
**Definition 1 (Star involution on the ring of integers).** Let $H$ be a host datum for $E$. The star-ring structure $\star_H$ on $\mathcal O_E$ is defined by $a^{\star_H} = c_H(a)$. It satisfies $(a^{\star_H})^{\star_H} = a$, $(a + b)^{\star_H} = a^{\star_H} + b^{\star_H}$, and $(ab)^{\star_H} = b^{\star_H} a^{\star_H}$ (by multiplicativity of $c_H$ and commutativity of $\mathcal O_E$).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.toRingAct -->
**Definition 2 (Conversion of an additive action to a ring action).** Let $O$ be a commutative ring, let $S$ be a scheme, let $G$ be a commutative group scheme over $S$, and let $\mathrm{act}$ be an $O$-action on $G$ (satisfying $\mathrm{act}(1) = \operatorname{id}_G$, $\mathrm{act}(ab) = \mathrm{act}(b) \circ \mathrm{act}(a)$, and $\mathrm{act}(a + b) = \mathrm{act}(a) \cdot \mathrm{act}(b)$ in the group law). The converted *ring action* has the same underlying endomorphisms $\mathrm{act}(a)$ and satisfies $\mathrm{act}(1) = \operatorname{id}_G$, $\mathrm{act}(ab) = \mathrm{act}(a) \circ \mathrm{act}(b)$ (using commutativity of $O$), and $\mathrm{act}(a + b) = \mathrm{act}(a) \cdot \mathrm{act}(b)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ofRingAct -->
**Definition 3 (Conversion of a ring action to an additive action).** Conversely, given a ring action $\mathrm{act}$ of a commutative ring $O$ on a commutative group scheme $G$ over $S$ (with $\mathrm{act}(ab) = \mathrm{act}(a) \circ \mathrm{act}(b)$), reversing the multiplication order via commutativity of $O$ produces an $O$-action on $G$ with $\mathrm{act}(ab) = \mathrm{act}(b) \circ \mathrm{act}(a)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.valF -->
**Definition 4 (Evaluation of a section at a field-valued point).** Let $F$ be a field, let $X$ be a scheme, let $x : \operatorname{Spec} F \to X$ be a point, let $U \subseteq X$ be open, and let $f \in \Gamma(X, U)$. If the image of $x$ lies in $U$, then $\operatorname{eval}_F(x, U, f) \in F$ is the image of $f$ under $\Gamma(X, U) \to \Gamma(\operatorname{Spec} F, \mathcal O) \cong F$; otherwise $\operatorname{eval}_F(x, U, f) = 0$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso -->
**Definition 5 (Twisted trace-form condition).** Let $R$ be a commutative domain, let $D$ be degeneration pre-data over $R$, let $O$ be a commutative star ring acting on $X_D$ and on $D$ (inducing an endomorphism $[\omega]$ of $A_D$ for $\omega \in O$), and let $\omega \in O$. The *twisted trace-form condition* for $(D, \omega)$ holds if there exists a generating section $u$ of the line-bundle combination
\[
\operatorname{LC}\bigl(L_D;\ (\operatorname{id}_{A_D} + [\omega],\ \operatorname{id}_{A_D},\ [\omega],\ e_{A_D});\ (1, -2, -1, 2)\bigr)
\]
whose pullback along the identity section $e_{A_D}$ correlates with the unit section $1$, and such that for every $y \in X_D$, the product $\tau_{y, \omega y} \cdot (x_{K,D}(y)^* u)$ correlates with $\psi_y \cdot \mathrm{rig}_{K,D}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PsiUnitOn -->
**Definition 6 (Unit locus for the $\psi$-sections).** Let $R$ be a commutative domain, let $D$ be degeneration pre-data over $R$, let $\chi \in X_D$, and let $W \subseteq \operatorname{Spec} R$. We say that $\psi_\chi$ is a *unit on $W$* if, for every index $j \in I(L_D)$, every affine open $V \subseteq \operatorname{Spec} R$ contained in $W$ such that $V \subseteq c_D(\chi)^{-1} U_{L_D}(j)$, and every inclusion of $j_K(R)^{-1} V$ into the $j$-th open of $(x_{K,D}(\chi)^* L_D)^{\otimes (-1)}$, there exists a unit $r \in \Gamma(\operatorname{Spec} R, V)^\times$ whose image under $j_K(R)$ equals the restriction of $(\psi_\chi)_j$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.GtAct -->
**Definition 7 (Action on $G_t$-points).** Let $R$ be a commutative domain, let $D$ be degeneration pre-data over $R$, let $O$ be a commutative star ring acting on $X_D$ and on $D$ (inducing endomorphisms $\mathrm{act}_B(a)$ on $A_D$ for $a \in O$), let $F$ be a field over $\operatorname{Frac} R$, let $a \in O$, and let $g, g'$ be $G_t$-points of $D$ over $F$. The relation $\operatorname{GtAct}(a, g, g')$ holds when
\[
b_{g'} = \mathrm{act}_B(a) \circ b_g
\]
and, for every generating section $u$ of the Rosati line-bundle combination associated to $(A_D, \mathrm{act}_B(a^\star), \mathrm{act}_B(a))$ whose pullback along the zero section $(e_{A_D}, e_{A_D})$ correlates with $1$, and for every $\chi \in X_D$, the section $s_{g'}(\chi)$ correlates with the product of $s_g(a^\star \cdot \chi)$ and the pullback of $u$ along $(c_{D,F}(\chi), b_g)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAdd -->
**Definition 8 (Addition of $Q_k$-points).** Let $R$ be a commutative domain, let $D$ be degeneration pre-data over $R$, let $F$ be a field over $\operatorname{Frac} R$, let $k \in \mathbb N$, and let $p, p', p''$ be $Q_k$-points of $D$ over $F$. The relation $\operatorname{QkAdd}(p, p', p'')$ holds if there exists a $Q_k$-point $q$ over $F$ such that $y_q = y_p + y_{p'}$, $g_q$ is the sum of $g_p$ and $g_{p'}$, and $q \sim p''$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAct -->
**Definition 9 (Action on $Q_k$-points).** In the setting of Definition 7, for $k \in \mathbb N$, $a \in O$, and $Q_k$-points $p, p'$ over $F$, the relation $\operatorname{QkAct}(a, p, p')$ holds if there exists a $Q_k$-point $q$ over $F$ such that $y_q = a \cdot y_p$, $\operatorname{GtAct}(a, g_p, g_q)$ holds, and $q \sim p'$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkExt -->
**Definition 10 (Extension of $Q_k$-points along a field map).** Let $R$ be a commutative domain, let $D$ be degeneration pre-data over $R$, let $F$ and $F'$ be fields over $\operatorname{Frac} R$, and let $f : F \to F'$ be a ring homomorphism. For $k \in \mathbb N$, a $Q_k$-point $p$ over $F$, and a $Q_k$-point $p'$ over $F'$, the relation $\operatorname{QkExt}(f, p, p')$ holds when $y_{p'} = y_p$, the base point satisfies
\[
b_{p'} = b_p \circ \operatorname{Spec}(f),
\]
and for every $\chi \in X_D$, the section $s_{p'}(\chi)$ correlates with the pullback of $s_p(\chi)$ along $\operatorname{Spec}(f)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif -->
**Definition 11 (PEL-uniformised data).** Let $R$ be a commutative domain, let $I \subseteq R$ be an ideal, and let $t$ be an SAB datum over $\operatorname{Spec} R$. *PEL-uniformised data* $P$ for $(I, t)$ consist of:
- degeneration data $D_P$ over $(R, I)$ (with underlying degeneration pre-data $D_P^{\mathrm{pre}}$, character lattice $X_P$, abelian scheme $A_{D,P}$, and line-bundle datum $L_{D,P}$);
- an $\mathcal O_E$-module structure on $X_P$ and an $\mathcal O_E$-action $\mathrm{oD}_P$ on $D_P^{\mathrm{pre}}$ with respect to $\star_H$;
- a principally polarized abelian scheme $A_P$ over $\operatorname{Spec}(\operatorname{Frac} R)$ with line-bundle datum $L_{A,P}$ and an $\mathcal O_E$-action $\mathrm{oA}_P$ with respect to $\star_H$;
- uniformisation data $U_P$ relating $(I, D_P, A_P, G_t)$ (including a generic-fibre isomorphism $u_{\mathrm{gen}} : G_t \times_{\operatorname{Spec} R} \operatorname{Spec}(\operatorname{Frac} R) \xrightarrow{\sim} A_P$);
- equality of the uniformisation rigidified line bundle with $P_t$;
- $\mathcal O_E$-linearity of $U_P$ intertwining $\mathrm{oD}_P$, $\mathrm{oA}_P$, and the ring action of $t$ (Definition 2);
- the twisted trace-form condition (Definition 5) for $(D_P^{\mathrm{pre}}, \mathrm{oD}_P, w_H)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.ToA -->
**Definition 12 (Realisation of a $Q_k$-point in the generic abelian scheme).** Let $P$ be PEL-uniformised data for $(I, t)$, let $F$ be a field over $\operatorname{Frac} R$, let $k \in \mathbb N$, let $p$ be a $Q_k$-point of $D_P^{\mathrm{pre}}$ over $F$, and let $x : \operatorname{Spec} F \to A_P$ be an $F$-point of $A_P$. The realisation predicate $\operatorname{ToA}_P(F, k, p, x)$ holds when, for every generating comparison isomorphism $w$ between $L_{A,P}$ and the uniformisation line-bundle datum on $G_t$, the $Q_k$-point $p$ maps to $x$ under the uniformisation expansion at level $k$ determined by $w$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.TorsionIso -->
**Definition 13 (Torsion isomorphism for PEL-uniformised data).** Let $P$ be PEL-uniformised data for $(I, t)$. The *torsion-isomorphism condition* holds if, for every algebraically closed field $F$ over $\operatorname{Frac} R$ and every integer $k \ge 1$, there exists a map $f$ from $Q_k$-points of $D_P^{\mathrm{pre}}$ over $F$ to $F$-points of $A_P$ such that:
- for all $p$ and $x$, $\operatorname{ToA}_P(F, k, p, x) \iff x = f(p)$;
- every $k$-torsion $F$-point $x$ of $A_P$ ($x^k = 1$) lies in the image of $f$;
- for all $p, p'$, $f(p) = f(p') \iff p \sim p'$;
- if $\operatorname{QkAdd}(p, p', p'')$, then $f(p'') = f(p) \cdot f(p')$;
- for all $a \in \mathcal O_E$, if $\operatorname{QkAct}(\mathrm{oD}_P, a, p, p')$, then $f(p') = \mathrm{oA}_P(a) \circ f(p)$;
- for every $z \in F^\times$, the $Q_k$-Weil pairing of $(p, p')$ at level $k$ equals $z$ if and only if the Weil pairing of $(f(p), f(p'))$ on $(A_P, L_{A,P})$ at level $k$ equals the global unit on $\operatorname{Spec} F$ corresponding to $z$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.SplitFibres -->
**Definition 14 (Split fibres).** Let $Y$ be a model over $(X_{\mathrm{mod}}, c, \beta)$ with underlying scheme $X_Y$ and SAB datum $t_Y$ (with semiabelian group scheme $G_Y$). The *split-fibre condition* holds if, for every point $x \in X_Y$ with residue field $\kappa(x)$ and canonical morphism $\iota_x : \operatorname{Spec} \kappa(x) \to X_Y$, there exists a finite separable field extension $k / \kappa(x)$ such that the pullback of $G_Y$ along
\[
\iota_x \circ \operatorname{Spec}\bigl(\kappa(x) \hookrightarrow k\bigr) : \operatorname{Spec} k \longrightarrow X_Y
\]
admits a GT datum for some split extension over $\operatorname{Spec} k$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.UniformisationConclusion -->
**Definition 15 (Uniformisation conclusion).** Let $R$ be a commutative local domain with maximal ideal $\mathfrak m_R$, let $t$ be an SAB datum over $\operatorname{Spec} R$, and let $W \subseteq \operatorname{Spec} R$. The *uniformisation conclusion* holds for $(t, W)$ if there exist PEL-uniformised data $P$ for $(\mathfrak m_R, t)$ such that:
- for every $y \in X_P$, the section $\psi_y$ is a unit on $W$ (Definition 6);
- $P$ satisfies the torsion-isomorphism condition (Definition 13).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N3 -->
**Definition 16 (Local uniformisation clause $N_3$).** Let $Y$ be a model over $(X_{\mathrm{mod}}, c, \beta)$ with underlying scheme $X_Y$, SAB datum $t_Y$, and abelian locus $U_{\mathrm{ab}}(G_Y) \subseteq X_Y$. Clause $N_3$ holds if, for every complete noetherian integrally closed local domain $R$ of characteristic zero (complete for its maximal ideal, with residue field $\kappa(R)$ and residue map $\mathrm{res}_R : R \to \kappa(R)$), every morphism $\xi : \operatorname{Spec} R \to X_Y$, every SAB datum $t$ over $\operatorname{Spec} R$, and every SAB morphism $t \to t_Y$ over $\xi$: whenever $\xi^{-1}(U_{\mathrm{ab}}(G_Y))$ is nonempty and the pullback of $G_t$ along $\operatorname{Spec}(\mathrm{res}_R) : \operatorname{Spec} \kappa(R) \to \operatorname{Spec} R$ admits a GT datum for some split extension over $\operatorname{Spec} \kappa(R)$, the uniformisation conclusion (Definition 15) holds for $(t, \xi^{-1}(U_{\mathrm{ab}}(G_Y)))$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIsoQ -->
**Definition 17 (Tate-module isomorphism of $Q_k$-points).** Let $D$ be a datum for $H$ (with $\mathcal O_E$-module $L_D$ and alternating form $B_D$), let $R$ be a commutative domain, let $D_0$ be degeneration pre-data over $R$ with an $\mathcal O_E$-module structure on $X_0$ and an $\mathcal O_E$-action $\mathrm{oa}$ for $\star_H$, and let $F$ be a field over $\operatorname{Frac} R$. A *Tate-module isomorphism* $I = (\zeta_I, \operatorname{ev}_I)$ consists of:
- primitive $n$-th roots of unity $\zeta_I(n) \in F^\times$ for all $n > 0$ satisfying $\zeta_I(nm)^m = \zeta_I(n)$;
- maps $\operatorname{ev}_I(n) : L_D \to Q_n(D_0, F)$ for all $n > 0$ satisfying additivity $\operatorname{QkAdd}(\operatorname{ev}_I(n, a), \operatorname{ev}_I(n, b), \operatorname{ev}_I(n, a + b))$ and $\mathcal O_E$-linearity $\operatorname{QkAct}(\mathrm{oa}, x, \operatorname{ev}_I(n, a), \operatorname{ev}_I(n, xa))$;
- kernel: $\operatorname{ev}_I(n, a) \sim \operatorname{ev}_I(n, b) \iff \exists e \in L_D,\ a = b + ne$;
- surjectivity up to equivalence at every level $n > 0$;
- tower compatibility: for all $n, m > 0$ and $a \in L_D$, there exists a $Q_n$-point $q$ with $y_q = y_{\operatorname{ev}_I(nm, a)}$, $g_q = m \cdot g_{\operatorname{ev}_I(nm, a)}$, and $q \sim \operatorname{ev}_I(n, a)$;
- Weil-pairing compatibility: the $Q_n$-Weil pairing of $\operatorname{ev}_I(n, a)$ and $\operatorname{ev}_I(n, b)$ equals $\zeta_I(n)^{B_D(a, b)}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn -->
**Definition 18 (Arc data).** Let $D$ be a datum for $H$, let $\ell$ be a level for $H$ (with level integers $M_\ell, A_\ell$, modulus $M'_\ell = \operatorname{lcm}(M_\ell, A_\ell)$, and ideal $\mathfrak m_\ell$), let $c$ be a coefficient datum for $\ell$ with field $F_c$, let $O$ be a commutative ring with $\beta : O \to F_c$, let $O'$ be a domain, and let $b : O \to O'$ be a ring homomorphism. *Arc data* $a$ for this configuration consist of:
- degeneration pre-data $D_0$ over $O'$, with a nontrivial $\mathcal O_E$-module structure on $X_0$, an $\mathcal O_E$-action $\mathrm{oa}$ for $\star_H$, even $\psi$-sections, bimultiplicative $\tau$-sections, the condition that $\psi_y$ is a unit on all of $\operatorname{Spec} O'$ for every $y \in X_0$, and the twisted trace-form condition for $(D_0, \mathrm{oa}, w_H)$;
- a symmetric positive-definite $\mathbb Z$-bilinear form $\mathrm{be}$ on $X_0$ that is adjoint for $\mathcal O_E$ with respect to $c_H$ and satisfies $2 M'_\ell \mid \mathrm{be}(y, z)$ for all $y, z \in X_0$;
- maps $\eta : L_D \to Q_{M_\ell}(D_0, \operatorname{Frac} O')$ and $\eta_A : L_D \to Q_{A_\ell}(D_0, \operatorname{Frac} O')$;
- a geometric compatibility condition: for every algebraically closed field $F$ over $\operatorname{Frac} O'$, every $r, z \in O$ whose images in $\mathbb C$ (via $\beta$ and $F_c \subseteq \mathbb C$) are $r_{H,\mathbb C}$ and $\zeta_{A_\ell} = e^{2\pi i / A_\ell}$, and every ring homomorphism $f : O' \to F$ equal to the composite $O' \to \operatorname{Frac} O' \to F$:
  1. for every ring homomorphism $\tau : \mathcal O_E \to F$, there exists $n \in \mathbb N$ such that $\tau$ has infinitesimal multiplicity $n$ on the abelian scheme $A_{D_0}$ at $\operatorname{Spec}(f)$ and
  \[
  n + \operatorname{rank}_{\mathcal O_E}(X_0) = \begin{cases} p_D & \text{if } \tau(r_H) = f(b(r)), \\ q_D & \text{otherwise;} \end{cases}
  \]
  2. there exists a Tate-module isomorphism $I = (\zeta_I, \operatorname{ev}_I)$ for $(D, D_0, \mathrm{oa}, F)$ (Definition 17) such that $\zeta_I(A_\ell) = f(b(z))$, every extension $q$ of $\eta_A(v)$ to $F$ satisfies $q \sim \operatorname{ev}_I(A_\ell, v)$ for all $v \in L_D$, and every extension $q$ of $\eta(v)$ to $F$ satisfies $q \sim \operatorname{ev}_I(M_\ell, v)$ for all $v \in c_H(\mathfrak m_\ell) L_D$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRel -->
**Definition 19 (Generic relation of generators).** Let $F$ be a field, let $B, B_0$ be schemes, let $M$ and $M_0$ be line-bundle data on $B$ and $B_0$, let $\varphi : B \to B_0$, and let $w : M \to \varphi^* M_0$ be a line-bundle isomorphism. Let $K$ be a finite index set, let $\mathrm{pt}_k : \operatorname{Spec} F \to B$ and $\mathrm{pt}_{0,k} : \operatorname{Spec} F \to B_0$ be points, let $\varepsilon : K \to \mathbb Z$, and let $t, t_0$ be generating sections of $\operatorname{LC}(M; \mathrm{pt}, \varepsilon)$ and $\operatorname{LC}(M_0; \mathrm{pt}_0, \varepsilon)$. For $x \in F$, the *generic relation* $\operatorname{GenRel}(w, t, t_0, x)$ holds if:
- $\varphi \circ \mathrm{pt}_k = \mathrm{pt}_{0,k}$ for every $k \in K$;
- for all index families $j : K \to I(M)$ and $j_0 : K \to I(M_0)$ such that each $\mathrm{pt}_k$ factors through the $(j_{0,k}, j_k)$-open of $(\varphi^* M_0) \div M$,
\[
\operatorname{eval}_F(\operatorname{id}_{\operatorname{Spec} F}, t_j)
= x \cdot \Bigl(\prod_{k \in K} \operatorname{eval}_F(\mathrm{pt}_k, w_{j_{0,k}, j_k})^{-\varepsilon(k)}\Bigr) \cdot \operatorname{eval}_F(\operatorname{id}_{\operatorname{Spec} F}, (t_0)_{j_0}).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.HasArcData -->
**Definition 20 (Existence of arc data for a model).** Let $Y$ be a model over $(X_{\mathrm{mod}}, c, \beta)$ with underlying scheme $X_Y$, SAB datum $t_Y$, open locus $X_c$ with canonical morphism $j_Y : X_c \to X_Y$, restriction $Y_{\mathrm{oF}}$ over $X_c$ with SAB morphism $\varphi_Y : G_{Y,\mathrm{oF}} \to G_Y$ and level sections $\eta_{Y,\mathrm{oF}}, \eta_{A,Y,\mathrm{oF}}$. Let $O'$ be a domain, $b : O \to O'$, $a$ arc data for $(D, \ell, \beta, O', b)$ (with degeneration pre-data $D_0$, abelian scheme $A_0$, line bundle $L_0$, character lattice $X_0$, bilinear form $\mathrm{be}$), $R$ a commutative domain, $I \subseteq R$ an ideal, $f : O' \to R$, $u \in R$, and $\chi : \operatorname{Spec} R \to X_Y$. We say that $Y$ *has arc data* along $(a, I, f, u, \chi)$ if there exist:
- an SAB datum $t$ over $\operatorname{Spec} R$ and an SAB morphism $m : t \to t_Y$ over $\chi$ (with underlying morphism $\varphi_m : G_t \to G_Y$);
- PEL-uniformised data $P$ for $(I, t)$ (with degeneration pre-data $D_P^{\mathrm{pre}}$, abelian scheme $A_{D,P}$, line bundle $L_{D,P}$, character lattice $X_P$, and generic abelian scheme $A_P$);
- a morphism $\varphi : A_{D,P} \to A_0$ satisfying $\varphi \circ e_{A_{D,P}} = e_{A_0} \circ \operatorname{Spec}(f)$, a generating line-bundle isomorphism $w : L_{D,P} \to \varphi^* L_0$, and an $\mathcal O_E$-linear isomorphism $e : X_0 \xrightarrow{\sim} X_P$;
such that:
1. $\varphi$ is a group pullback of $A_0$ along $\operatorname{Spec}(f)$;
2. $e_{A_{D,P}}^* w$ carries the rigidification of $D_P^{\mathrm{pre}}$ to the pullback of the rigidification of $D_0$ along $\varphi$ and $\operatorname{Spec}(f)$;
3. for every $x \in \mathcal O_E$, $\varphi \circ \mathrm{act}_{D_P}(x) = \mathrm{act}_{D_0}(x) \circ \varphi$;
4. for every $y \in X_0$, $\varphi \circ c_{D_P}(e(y)) = c_{D_0}(y) \circ \operatorname{Spec}(f)$;
5. for every algebraically closed field $F$ over both $\operatorname{Frac} R$ and $\operatorname{Frac} O'$ such that $O' \to \operatorname{Frac} O' \to F$ agrees with $O' \xrightarrow{f} R \to \operatorname{Frac} R \to F$, and for $u_F \in F$ the image of $u$:
   - for every $y \in X_0$, $\operatorname{GenRel}\bigl(w,\, j_{F,K}^* \psi_{D_P}(e(y)),\, j_{F,K}^* \psi_{D_0}(y),\, u_F^{\mathrm{be}(y,y)/2}\bigr)$ holds;
   - for every point $y_F : \operatorname{Spec} F \to X_c$ with $j_Y \circ y_F = \chi \circ j_K(R) \circ j_{F,K}$, every $k \in \mathbb N$, every $Q_k$-point $p_0$ of $D_0$ over $\operatorname{Frac} O'$ and section $\sigma$ of $G_{Y,\mathrm{oF}}$ over $X_c$ where either $(k = A_\ell,\ p_0 = \eta_A(v),\ \sigma = \eta_{A,Y,\mathrm{oF}}(v))$ for some $v \in L_D$, or $(k = M_\ell,\ p_0 = \eta(v),\ \sigma = \eta_{Y,\mathrm{oF}}(v))$ for some $v \in c_H(\mathfrak m_\ell) L_D$, and for every $Q_k$-point $q_0$ of $D_0$ over $F$, every $Q_k$-point $q$ of $D_P^{\mathrm{pre}}$ over $F$, and every $F$-point $x : \operatorname{Spec} F \to A_P$ satisfying
   \[
   \operatorname{QkExt}(\operatorname{Frac} O' \to F, p_0, q_0), \qquad y_q = e(y_{q_0}), \qquad
   \forall z \in X_0,\ \operatorname{GenRel}\bigl(w,\, s_q(e(z)),\, s_{q_0}(z),\, u_F^{\mathrm{be}(y_{q_0}, z)/k}\bigr),
   \]
   and
   \[
   \varphi_m \circ \operatorname{pr}_1 \circ u_{\mathrm{gen}}^{-1} \circ x = \varphi_Y \circ \sigma \circ y_F,
   \]
   the realisation condition $\operatorname{ToA}_P(F, k, q, x)$ holds.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N4 -->
**Definition 21 (Local model clause $N_4$).** Let $Y$ be a model over $(X_{\mathrm{mod}}, c, \beta)$ with underlying scheme $X_Y$, structure morphism $s_Y : X_Y \to \operatorname{Spec} O$, abelian locus $U_{\mathrm{ab}}(G_Y)$, and canonical morphism $j_Y : X_c \to X_Y$. Clause $N_4$ holds if, for every characteristic-zero domain $O'$, every ring homomorphism $b : O \to O'$, every element $\varpi \in O'$, and every arc datum $a$ for $(D, \ell, \beta, O', b)$, whenever either ($O'$ is a field and $\varpi = 1$) or ($O'$ is a discrete valuation ring with irreducible $\varpi$ that is $(\varpi)$-adically complete), there exists a unique morphism $\chi : \operatorname{Spec} O'[[t]] \to X_Y$ characterized by the following four conditions on $\chi' : \operatorname{Spec} O'[[t]] \to X_Y$:
- $s_Y \circ \chi' = \operatorname{Spec}(b) \circ \operatorname{Spec}(C_{O'})$, where $C_{O'} : O' \to O'[[t]]$ is the constant-series inclusion;
- for every prime ideal $\mathfrak p \in \operatorname{Spec} O'[[t]]$, $\chi'(\mathfrak p) \in U_{\mathrm{ab}}(G_Y) \iff t \notin \mathfrak p$;
- for every prime ideal $\mathfrak p \in \operatorname{Spec} O'[[t]]$, if $\varpi t \notin \mathfrak p$, then $\chi'(\mathfrak p)$ lies in the image of $j_Y$;
- $Y$ has arc data along $(a, (t), C_{O'}, t, \chi')$.

Moreover, if $\varpi$ is irreducible and $y' : \operatorname{Spec} O' \to X_Y$ is a morphism and $\operatorname{ev} : O'[[t]] \to O'$ is a ring homomorphism satisfying $s_Y \circ y' = \operatorname{Spec}(b)$, $\operatorname{im}(y' \circ j_K(O')) \subseteq \operatorname{im}(j_Y)$, $Y$ has arc data along $(a, (\varpi), \operatorname{id}_{O'}, \varpi, y')$, $\operatorname{ev}(C_{O'}(x)) = x$ for all $x \in O'$, and $\operatorname{ev}(t) = \varpi$, then $\chi \circ \operatorname{Spec}(\operatorname{ev}) = y'$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PartI -->
**Definition 22 (Part I assembly).** Let $N_0$ be the auxiliary Siegel-family existence clause: for all integers $h \ge 1$, primes $p$, and odd primes $n \ne p$, there exists $j \in \mathbb N$ such that $n^j \ge 3$ and there exists a Siegel family of genus $h$ over $\operatorname{Spec}\bigl(\mathbb Z_{(p)}[\zeta_{n^j}]\bigr)$ of level $n^j$ (a smooth quasi-compact scheme of relative dimension $h(h+1)/2$ over $\operatorname{Spec}\bigl(\mathbb Z_{(p)}[\zeta_{n^j}]\bigr)$ equipped with universal principally polarized abelian-scheme data of level $n^j$, point conditions, and unramifiedness).

The *Part I proposition* asserts that $N_0$ holds and that for every CM number field $E$, every host datum $H$ for $E$, every datum $D$ for $H$ with $p_D + q_D \ge 1$, and every family of moduli objects $(X_{\mathrm{mod},\ell})_{\ell}$ indexed by levels $\ell$ of $H$, there exists a family $Y$ assigning to each prime $p$ and each valuation subring $W \subseteq \mathbb C$ in which $p$ is a nonunit a local system of models indexed by pairs $(\ell, c)$ with $\ell$ good at $p$ and $c$ a coefficient datum for $\ell$, such that:
- for every $(p, W)$, the local system satisfies the level-transition and Siegel-comparison clause $N_2$ (each model satisfies the level-structure conditions at $p$, with compatible level-transition morphisms and Siegel comparison data for an odd prime power $n^j \ge 3$ coprime to $p$ and to $M_\ell$ for every level $\ell$);
- every model in every local system satisfies the split-fibre condition (Definition 14), clause $N_3$ (Definition 16), and clause $N_4$ (Definition 21);
- the entire family $Y$ satisfies the global descent and domination clause $N_6$ (whenever the level multiplier satisfies $A_\ell = 1$ and the level $\ell$ is good at every prime, for every coefficient datum $c$ for $\ell$ there exists a common descending model over $\operatorname{Spec}\mathcal O_{F_c}$ that dominates each local model for $(\ell, c)$ along every ring homomorphism $b : \mathcal O_{F_c} \to V_c(W)$ compatible with the inclusions into $F_c$, where $V_c(W) = W \cap F_c$).
