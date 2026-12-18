---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/Splits.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes naturality properties of units of structure sheaves on schemes, proves functoriality for monoid-algebra lifts, and uses these to show that admitting a GT datum for a split extension is invariant under group-scheme isomorphism. The main theorem is a splitting theorem for valuation points: under global cube-pullback, unramified-extension, and GT-base-change hypotheses, together with the assumption that a model has split fibres, every valuation point splits. The proof reduces a valuation point to a point of the model, replaces its residue field by a finite separable extension supplied by split fibres, lifts that extension to a finite unramified extension of the complete discrete valuation ring, pulls back the SAB and cubical data, base-changes the GT datum, and transports the GT property across the canonical isomorphism of iterated pullbacks. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

For a scheme $X$ and an open subset $U \subseteq X$, write $\Gamma(X, U)$ for the ring of sections of the structure sheaf over $U$, and $\Gamma(X, U)^\times$ for its group of units. For a morphism $\varphi : Y \to X$ and an open subset $V \subseteq X$, write $\varphi^{-1} V$ for the preimage open subset and
\[
\operatorname{pull}_{\varphi, V} : \Gamma(X, V)^\times \to \Gamma(Y, \varphi^{-1} V)^\times
\]
for the induced pullback of units. For open subsets $W \subseteq V$, write $\operatorname{res}_{W \subseteq V}$ for the restriction map on units. For a point $y \in Y$, write
\[
\operatorname{gm}_{\varphi, y, V} : \Gamma(X, V)^\times \to \mathcal O_{Y, y}^\times
\]
for the map obtained by pulling a unit back to $\varphi^{-1} V$ and taking its germ at $y$ (with fallback value $1$ when $\varphi(y) \notin V$; every statement below assumes the membership condition so the fallback is not invoked).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullU_res₂ -->
**Lemma 1 (Pullback of a restricted unit).** Let $X, Y$ be schemes, let $f : X \to Y$ be a morphism, let $V \subseteq U$ be open subsets of $Y$, and let $u \in \Gamma(Y, U)^\times$. Then
\[
\operatorname{pull}_{f, V}\bigl(\operatorname{res}_{V \subseteq U} u\bigr)
=
\operatorname{res}_{f^{-1} V \subseteq f^{-1} U}\bigl(\operatorname{pull}_{f, U} u\bigr).
\]

*Proof.* This is the naturality of the structure-sheaf pullback along $f$ with respect to the inclusion $V \subseteq U$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_id_pull -->
**Lemma 2 (Germ after pullback and identity).** Let $f : Y \to X$ be a morphism of schemes, let $y \in Y$, let $U \subseteq X$ be open, and assume $f(y) \in U$. For every $a \in \Gamma(X, U)^\times$,
\[
\operatorname{gm}_{\operatorname{id}_Y, y, f^{-1} U}\bigl(\operatorname{pull}_{f, U} a\bigr)
=
\operatorname{gm}_{f, y, U}(a).
\]

*Proof.* Pulling back along $f$ and then taking the germ along $\operatorname{id}_Y$ equals taking the germ along $f \circ \operatorname{id}_Y = f$. The hypothesis $f(y) \in U$ ensures that the nontrivial branch of the germ map is used. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₁ -->
**Lemma 3 (Restriction before identity-germ).** Let $a : Z \to X$ be a morphism of schemes, let $z \in Z$, let $U \subseteq X$ be open, and let $V \subseteq Z$ be open with $V \subseteq a^{-1} U$ and $z \in V$. For every $u \in \Gamma(X, U)^\times$,
\[
\operatorname{gm}_{\operatorname{id}_Z, z, V}\Bigl(\operatorname{res}_{V \subseteq a^{-1} U}\bigl(\operatorname{pull}_{a, U} u\bigr)\Bigr)
=
\operatorname{gm}_{a, z, U}(u).
\]

*Proof.* Combine compatibility of germs with restriction to $V \ni z$ and Lemma 2. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_rp₂ -->
**Lemma 4 (Germ of a double pullback).** Let $b : Z \to Y$ and $a : Y \to X$ be morphisms of schemes. Let $z \in Z$, let $U \subseteq X$ be open, and let $V \subseteq Z$ be open with $V \subseteq b^{-1}(a^{-1} U)$ and $z \in V$. For every $u \in \Gamma(X, U)^\times$,
\[
\operatorname{gm}_{\operatorname{id}_Z, z, V}\Bigl(\operatorname{res}_{V \subseteq b^{-1}(a^{-1} U)}\bigl(\operatorname{pull}_{b, a^{-1} U}(\operatorname{pull}_{a, U} u)\bigr)\Bigr)
=
\operatorname{gm}_{a \circ b, z, U}(u).
\]

*Proof.* Apply restriction compatibility of germs, Lemma 2, and compatibility of germs with pullback along the composite $a \circ b$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.transL -->
**Lemma 5 (Pullback preserves a transition relation).** Let $a : Z \to Y$ and $q : Y \to B$ be morphisms of schemes. Let $U, U' \subseteq B$ be open, let $g \in \Gamma(B, U \cap U')^\times$, let $u \in \Gamma(Y, q^{-1} U)^\times$, and let $u' \in \Gamma(Y, q^{-1} U')^\times$. Assume
\[
\operatorname{res}_{q^{-1}(U \cap U') \subseteq q^{-1} U'} u'
=
\operatorname{pull}_{q, U \cap U'}(g)\,\operatorname{res}_{q^{-1}(U \cap U') \subseteq q^{-1} U} u.
\]
Then
\[
\operatorname{res}_{a^{-1} q^{-1}(U \cap U') \subseteq a^{-1} q^{-1} U'}\bigl(\operatorname{pull}_{a, q^{-1} U'} u'\bigr)
=
\operatorname{pull}_{a, q^{-1}(U \cap U')}\bigl(\operatorname{pull}_{q, U \cap U'} g\bigr)\,
\operatorname{res}_{a^{-1} q^{-1}(U \cap U') \subseteq a^{-1} q^{-1} U}\bigl(\operatorname{pull}_{a, q^{-1} U} u\bigr).
\]

*Proof.* Apply $\operatorname{pull}_a$ to the assumed identity, use multiplicativity of pullback, and apply Lemma 1 to move restrictions past pullbacks. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.equivL -->
**Lemma 6 (Stability of a local equation under a commutative square).** Let $T, Y, Z, P_1, P_2$ be schemes, and let
\[
\alpha_1, \sigma_1 : P_1 \to Y, \qquad \phi_1 : P_1 \to T, \qquad \beta : P_2 \to P_1,
\]
\[
a : Z \to Y, \qquad \alpha_2, \sigma_2 : P_2 \to Z, \qquad \phi_2 : P_2 \to T
\]
be morphisms satisfying
\[
a \circ \alpha_2 = \alpha_1 \circ \beta, \qquad a \circ \sigma_2 = \sigma_1 \circ \beta, \qquad \phi_2 = \phi_1 \circ \beta.
\]
Let $W \subseteq Y$ be open, let $u \in \Gamma(Y, W)^\times$, and let $c \in \Gamma(T, T)^\times$. Assume $\sigma_1^{-1} W \subseteq \alpha_1^{-1} W$, $\sigma_1^{-1} W \subseteq \phi_1^{-1} T$, and
\[
\operatorname{res}_{\sigma_1^{-1} W \subseteq \alpha_1^{-1} W}\bigl(\operatorname{pull}_{\alpha_1, W} u\bigr)
=
\operatorname{res}_{\sigma_1^{-1} W \subseteq \phi_1^{-1} T}\bigl(\operatorname{pull}_{\phi_1, T} c\bigr)\,\operatorname{pull}_{\sigma_1, W} u.
\]
Then, whenever $\sigma_2^{-1}(a^{-1} W) \subseteq \alpha_2^{-1}(a^{-1} W)$ and $\sigma_2^{-1}(a^{-1} W) \subseteq \phi_2^{-1} T$, one has
\[
\operatorname{res}_{\sigma_2^{-1}(a^{-1} W) \subseteq \alpha_2^{-1}(a^{-1} W)}\Bigl(\operatorname{pull}_{\alpha_2, a^{-1} W}\bigl(\operatorname{pull}_{a, W} u\bigr)\Bigr)
=
\operatorname{res}_{\sigma_2^{-1}(a^{-1} W) \subseteq \phi_2^{-1} T}\bigl(\operatorname{pull}_{\phi_2, T} c\bigr)\,\operatorname{pull}_{\sigma_2, a^{-1} W}\bigl(\operatorname{pull}_{a, W} u\bigr).
\]

*Proof.* Pull the assumed equation back along $\beta$, use Lemma 1 to commute restrictions with pullbacks, and rewrite using functoriality of pullback and the three commutativity hypotheses. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.normL -->
**Lemma 7 (Preservation of a unit-norm relation).** Let $S, Y, Z$ be schemes, and let $e_1 : S \to Y$, $e_2 : S \to Z$, and $a : Z \to Y$ be morphisms with $a \circ e_2 = e_1$. Let $W \subseteq Y$ and $V \subseteq S$ be open, let $u \in \Gamma(Y, W)^\times$, and let $r \in \Gamma(S, V)^\times$. Assume
\[
\operatorname{res}_{e_1^{-1} W \cap V \subseteq e_1^{-1} W}\bigl(\operatorname{pull}_{e_1, W} u\bigr)\,
\operatorname{res}_{e_1^{-1} W \cap V \subseteq V} r
= 1.
\]
Then
\[
\operatorname{res}_{e_2^{-1}(a^{-1} W) \cap V \subseteq e_2^{-1}(a^{-1} W)}\bigl(\operatorname{pull}_{e_2, a^{-1} W}(\operatorname{pull}_{a, W} u)\bigr)\,
\operatorname{res}_{e_2^{-1}(a^{-1} W) \cap V \subseteq V} r
= 1.
\]

*Proof.* Since $a \circ e_2 = e_1$, the preimage open subsets coincide and pullback along $e_1$ factors as pullback along $a$ followed by pullback along $e_2$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp₀ -->
**Lemma 8 (Composition of coefficient and monoid-algebra lifts).** Let $A, B, C$ be commutative rings and let $X$ be an additive abelian group. Write $A[X]$ for the group algebra of $X$ over $A$ (with multiplicative group structure on the basis indexed by $X$). Let $f : A \to B$ and $\rho : B \to C$ be ring homomorphisms, and let $g : X \to B$ be a homomorphism from the multiplicative group underlying $X$ into the multiplicative monoid of $B$. Write $\operatorname{Lift}(f, g) : A[X] \to B$ for the ring homomorphism extending $f$ on coefficients and $g$ on group elements. Then
\[
\operatorname{Lift}(\rho \circ f, \rho \circ g) = \rho \circ \operatorname{Lift}(f, g).
\]

*Proof.* Both sides are ring homomorphisms out of $A[X]$ that agree on $A$ and on the group basis $X$, hence are equal. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.liftNC_comp -->
**Lemma 9 (Composition of monoid-algebra lifts along a lattice basis).** Let $A, B, C$ be commutative rings and let $X$ be an additive abelian group with a $\mathbb Z$-basis $(b_i)_{i \in I}$. Let $f : A \to B$ and $\rho : B \to C$ be ring homomorphisms. Let $v_i \in B^\times$ and $v'_i \in C^\times$ satisfy $v'_i = \rho(v_i)$ for every $i \in I$. Let $g : X \to B$ be the multiplicative homomorphism extending $b_i \mapsto v_i$ by $\mathbb Z$-linearity, and let $g' : X \to C$ be the analogous homomorphism extending $b_i \mapsto v'_i$. Then
\[
\operatorname{Lift}(\rho \circ f, g') = \rho \circ \operatorname{Lift}(f, g).
\]

*Proof.* By Lemma 8 it suffices to check $g' = \rho \circ g$. The corresponding $\mathbb Z$-linear maps from $X$ into the multiplicative group $C^\times$ (viewed additively) agree on the basis $(b_i)_{i \in I}$ because $v'_i = \rho(v_i)$, so they agree on all of $X$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGt_of_iso -->
**Lemma 10 (Invariance of the GT property under group-scheme isomorphism).** Let $S$ be a scheme, let $\mathcal E$ be a split extension over $S$, and let $G_1, G_2$ be group schemes over $S$. Suppose $e : G_1 \xrightarrow{\sim} G_2$ is an isomorphism of group schemes over $S$. If $G_1$ admits a GT datum for $\mathcal E$, then $G_2$ admits a GT datum for $\mathcal E$.

Here a *split extension* $\mathcal E$ over $S$ consists of an abelian scheme $B$ over $S$, a finitely generated free abelian group $X$, and a family of rigid line-bundle data $O : X \to \operatorname{RigLB}(B)$ satisfying additivity ($O(x + y) \simeq O(x) \otimes O(y)$), triviality at $0$, and primitivity. A *GT datum* for $\mathcal E$ on a group scheme $G$ over $S$ consists of a flat, affine, surjective group quotient $q : G \to B$ and a group homomorphism $i : \mathbb T_X(S) \to G$ identifying the split torus with the kernel of $q$, together with local coordinate units over a chart cover of $B$ inducing coordinate-ring bijections and satisfying the transition, torus-equivariance, and unit-section normalization relations.

*Proof.* Given a GT datum on $G_1$ with quotient $q_1 : G_1 \to B$, torus embedding $i_1 : \mathbb T_X(S) \to G_1$, and local coordinate units, define $q_2 = q_1 \circ e^{-1}$ and $i_2 = e \circ i_1$, and pull back the coordinate units along $e^{-1}$. Flatness, surjectivity, and affineness of $q_2$ follow because $e^{-1}$ is an isomorphism, and the kernel cartesian square transports along $e$. The coordinate-ring bijectivity on each chart follows from Lemma 9 applied to a $\mathbb Z$-basis of $X$ together with the bijectivity of $e^{-1}$ on section rings and Lemma 1. The transition, equivariance, and unit-normalization relations transport via Lemmas 5, 6, and 7, using that $e$ is a group-scheme isomorphism to preserve the multiplication and identity section. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.splitsAt -->
**Theorem 11 (Splitting of valuation points).** Let $E$ be a CM number field and let $H$ be a host datum for $E$. Let $D$ be a datum over $H$, $\ell$ a level over $H$, $X_{\mathrm{mod}}$ a moduli object for $(D, \ell)$, and $c$ a coefficient datum for $\ell$ with coefficient field $F_c$. Let $O$ be a commutative ring, $\beta : O \to F_c$ a ring homomorphism, and $Y$ a model over $(X_{\mathrm{mod}}, c, \beta)$, with underlying scheme $X_Y$ and SAB datum $t_Y$ (with group scheme $G_Y$ over $X_Y$).

Assume the following four hypotheses:
- $h_C$ (*global cube-pullback*): for every morphism of commutative group schemes and every rigid line-bundle datum with cubical structure, there exist a pulled-back rigid line-bundle datum and cubical structure, preserving symmetry;
- $h_U$ (*global unramified-extension*): for every complete discrete valuation ring $R$ and every finite separable extension of its residue field $\kappa(R)$, there exists a finite unramified extension $W/R$ of complete discrete valuation rings inducing the prescribed residue-field extension;
- $h_B$ (*global GT-base-change*): for every base change $S' \to S$, every split extension over $S$, and every group scheme over $S$ admitting a GT datum for it, the base-changed group scheme over $S'$ admits a GT datum for some split extension over $S'$;
- $h_S$ (*split fibres of $Y$*): for every point $x \in X_Y$, there exist a finite separable extension $k_x / \kappa(x)$ and a split extension over $\operatorname{Spec} k_x$ such that the pullback of $G_Y$ to $\operatorname{Spec} k_x$ admits a GT datum.

Let $P$ be a valuation point of $Y$. Thus $P$ consists of a complete discrete valuation ring $R$ with fraction field $K$ of characteristic zero, compatible homomorphisms $O \to R$ and $F_c \to K$, a $K$-point of $X_c$, an $R$-point $y_t : \operatorname{Spec} R \to X_Y$, an SAB datum over $\operatorname{Spec} R$, and an SAB morphism to $t_Y$ over $y_t$.

Then $P$ *splits*: there exist a finite unramified extension $W/R$ of complete discrete valuation rings, an SAB datum $t$ over $\operatorname{Spec} W$, an SAB morphism $m : t \to t_Y$ over $\xi = y_t \circ \operatorname{Spec}(R \to W) : \operatorname{Spec} W \to X_Y$, and a split extension $S'$ over $\operatorname{Spec} \kappa(W)$ such that the pullback of the group scheme $G_t$ along the residue morphism $\operatorname{Spec} \kappa(W) \to \operatorname{Spec} W$ admits a GT datum for $S'$.

*Proof.* Set
\[
f_0 = y_t \circ \operatorname{Spec}(\mathrm{res}_R) : \operatorname{Spec} \kappa(R) \longrightarrow X_Y,
\]
where $\mathrm{res}_R : R \to \kappa(R)$ is the residue map, and let $x \in X_Y$ be the image of the unique point of $\operatorname{Spec} \kappa(R)$ under $f_0$. By $h_S$, choose a finite separable extension $k / \kappa(x)$ and a split extension $S_k$ over $\operatorname{Spec} k$ such that $b^* G_Y$ admits a GT datum for $S_k$, where $b : \operatorname{Spec} k \to \operatorname{Spec} \kappa(x) \to X_Y$ is the canonical morphism.

Fix an algebraic closure $\Omega$ of $\kappa(R)$. The morphism $f_0$ induces a field homomorphism $\varphi_0 : \kappa(x) \to \kappa(R)$. Choose a $\kappa(x)$-embedding $\sigma : k \to \Omega$, and let $k' \subseteq \Omega$ be the subfield generated over $\kappa(R)$ by the images under $\sigma$ of a $\kappa(x)$-basis of $k$. Since $k / \kappa(x)$ is finite separable, $k' / \kappa(R)$ is also finite separable.

Apply $h_U$ to the complete discrete valuation ring $R$ and the finite separable extension $k' / \kappa(R)$ to obtain a finite unramified extension $W/R$ of complete discrete valuation rings together with a residue-field isomorphism $e : \kappa(W) \xrightarrow{\sim} k'$ compatible with the residue maps. Set
\[
\xi = y_t \circ \operatorname{Spec}(R \to W) : \operatorname{Spec} W \longrightarrow X_Y,
\]
and define $g = e^{-1} \circ \sigma : k \to \kappa(W)$. Compatibility of $\sigma$, $e$, and the residue maps yields the key identity
\[
b \circ \operatorname{Spec}(g) = \xi \circ \operatorname{Spec}(\mathrm{res}_W) : \operatorname{Spec} \kappa(W) \longrightarrow X_Y.
\]

Pulling back $t_Y$ along $\xi$ via $h_C$ produces an SAB datum $t$ over $\operatorname{Spec} W$ with underlying group scheme $G_t = \xi^* G_Y$, together with an SAB morphism $m : t \to t_Y$ over $\xi$.

Next, apply $h_B$ to $\operatorname{Spec}(g) : \operatorname{Spec} \kappa(W) \to \operatorname{Spec} k$ and the GT datum for $S_k$ on $b^* G_Y$ to obtain a split extension $S'$ over $\operatorname{Spec} \kappa(W)$ and a GT datum for $S'$ on $\operatorname{Spec}(g)^* (b^* G_Y)$. Using Lemma 10 to transport the GT property along the canonical group-scheme isomorphisms of iterated pullbacks,
\[
\operatorname{Spec}(g)^* (b^* G_Y)
\cong (b \circ \operatorname{Spec}(g))^* G_Y
= (\xi \circ \operatorname{Spec}(\mathrm{res}_W))^* G_Y
\cong \operatorname{Spec}(\mathrm{res}_W)^* (\xi^* G_Y)
= \operatorname{Spec}(\mathrm{res}_W)^* G_t,
\]
we conclude that $\operatorname{Spec}(\mathrm{res}_W)^* G_t$ admits a GT datum for $S'$. Together with $(W, t, m, S')$, this proves that $P$ splits. $\square$
