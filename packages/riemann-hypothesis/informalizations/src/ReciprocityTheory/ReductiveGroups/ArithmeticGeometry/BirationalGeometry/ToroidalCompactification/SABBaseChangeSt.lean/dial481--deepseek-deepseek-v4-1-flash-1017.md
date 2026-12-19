---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/SABBaseChangeSt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the base-change formalism for semiabelian group schemes, torus extensions, and rigid cubical line-bundle data used in the SAB (semiabelian) construction. The central results are: transporting a torus extension along a group-scheme isomorphism; comparing iterated base change with base change along a composite morphism; proving that semiabelian group schemes are stable under base change; pulling back ring actions; and formulating the stable-base-change proposition for SAB data. The final declaration (Definition 8) is a statement-only proposition with no proof supplied in this module. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

A group scheme over a base scheme $S$ means a group object in the category of schemes over $S$. For a morphism $f : S' \to S$ and a scheme $G$ over $S$, write $f^* G = G \times_S S'$ for the base change of $G$ along $f$. When $G$ is a group scheme over $S$, write $G^{\mathrm{mon}}$ for $G$ viewed as a monoid object over $S$.

For an abelian group $X$, the split torus $\mathbb T_X(S)$ over $S$ is the base change to $S$ of $\operatorname{Spec} \mathbb Z[X]$. A *torus extension* of a group scheme $G$ over a field $K$ is a tuple $\mathcal T = (X_{\mathcal T}, B_{\mathcal T}, q_{\mathcal T}, i_{\mathcal T})$ consisting of a finitely generated free abelian group $X_{\mathcal T}$, an abelian scheme $B_{\mathcal T}$ over $\operatorname{Spec} K$, a flat, surjective, quasi-compact group homomorphism $q_{\mathcal T} : G \to B_{\mathcal T}$, and a group homomorphism $i_{\mathcal T} : \mathbb T_{X_{\mathcal T}}(\operatorname{Spec} K) \to G$ such that the square expressing $i_{\mathcal T}$ as the kernel of $q_{\mathcal T}$ is cartesian.

A group scheme $G$ over $S$ is *semiabelian* if it is commutative, smooth, separated, quasi-compact, geometrically connected, and for every algebraically closed field $\Omega$ and every geometric point $x : \operatorname{Spec} \Omega \to S$, the base change $x^* G$ admits a torus extension over $\operatorname{Spec} \Omega$.

A *line-bundle datum* on a scheme $Y$ consists of an index set $I$, open subsets $U_i \subseteq Y$, and transition units $g_{ij} \in \mathcal O_Y(U_i \cap U_j)^\times$; it is a valid line bundle when the $U_i$ cover $Y$ ($\bigcup_{i \in I} U_i = Y$), $g_{ii} = 1$, and the $g_{ij}$ satisfy the cocycle condition. A *generating section* of a line-bundle datum $L$ is a family of local units $s_i \in \mathcal O_Y(U_i)^\times$ satisfying $s_i = g_{ij} s_j$ on overlaps. For line-bundle data $L, M$ on $Y$, their quotient $M \div L$ has index set $I_M \times I_L$, opens $U^M_i \cap U^L_j$, and transition units $g^M_{ii'} (g^L_{jj'})^{-1}$. We say that $L$ and $M$ are *isomorphic* (written $L \simeq M$) if $M \div L$ admits a generating section.

For a group scheme $G$ over $S$ with identity section $e_G : S \to G$, a *rigid line-bundle datum* on $G$ is a pair $P = (L_P, r_P)$ consisting of a valid line bundle $L_P$ on $G$ and a generating section $r_P$ of the pullback $e_G^* L_P$. A *cubical structure* on $(G, P)$ is a generating section of the theorem-of-the-cube bundle on $G^3$ satisfying the face, symmetry, and cocycle compatibilities. A rigid line-bundle datum $P$ is *symmetric* if $[-1]^* L_P \simeq L_P$ compatibly with the rigidification $r_P$.

For a group scheme $G$ over $S$, a line-bundle datum $L$ on $G$, and morphisms $x_1, \dots, x_n : T \to G$ over $S$, define the alternating tensor-product bundle
\[
\operatorname{cubeLB}_G(x_1, \dots, x_n; L)
=
\sum_{I \subseteq \{1, \dots, n\}} (-1)^{n - |I|} \left(\sum_{i \in I} x_i\right)^* L,
\]
where the inner sum is taken in the group law of $G$ (with the empty sum equal to $e_G$) and the outer sum denotes the corresponding alternating tensor product of line-bundle data.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.isIso_inv_left -->
**Theorem 1 (Underlying inverse of an isomorphism in the over-category).**  
Let $K$ be a field, let $G_1$ and $G_2$ be schemes over $\operatorname{Spec} K$, and let $e : G_1 \xrightarrow{\sim} G_2$ be an isomorphism over $\operatorname{Spec} K$. Then the underlying scheme morphism of the inverse $e^{-1}$ is an isomorphism.

Indeed, the forgetful functor from schemes over $\operatorname{Spec} K$ to schemes preserves isomorphisms. Since $e^{-1}$ is an isomorphism over $\operatorname{Spec} K$, its underlying scheme morphism is an isomorphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.torusExtOfIso -->
**Definition 2 (Transport of a torus extension along an isomorphism).**  
Let $K$ be a field, let $G_1$ and $G_2$ be group schemes over $\operatorname{Spec} K$, and let $e : G_1 \xrightarrow{\sim} G_2$ be an isomorphism over $\operatorname{Spec} K$ whose forward morphism preserves multiplication. Let $\mathcal T = (X_{\mathcal T}, B_{\mathcal T}, q_{\mathcal T}, i_{\mathcal T})$ be a torus extension of $G_1$. Then there is a torus extension $e_* \mathcal T$ of $G_2$ with the same finitely generated free abelian group $X_{\mathcal T}$, the same abelian scheme $B_{\mathcal T}$, quotient morphism
\[
q_{e_*\mathcal T} = q_{\mathcal T} \circ e^{-1},
\]
and embedding
\[
i_{e_*\mathcal T} = e \circ i_{\mathcal T}.
\]

The morphism $q_{e_*\mathcal T}$ is flat, surjective, and quasi-compact because $q_{\mathcal T}$ has these properties and the underlying morphism of $e^{-1}$ is an isomorphism by Theorem 1. The morphism $i_{e_*\mathcal T}$ is a group homomorphism, and it identifies $\mathbb T_{X_{\mathcal T}}(\operatorname{Spec} K)$ with the kernel of $q_{e_*\mathcal T}$: the kernel square for $i_{e_*\mathcal T}$ and $q_{e_*\mathcal T}$ is obtained by transporting the kernel square for $i_{\mathcal T}$ and $q_{\mathcal T}$ along the isomorphism $e$, hence is cartesian.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCompMon -->
**Definition 3 (Comparison isomorphism for monoid objects under iterated base change).**  
Let $p : T \to S'$ and $f : S' \to S$ be morphisms of schemes, and let $G$ be a group scheme over $S$. There is a canonical isomorphism of monoid objects over $T$,
\[
(f \circ p)^* G^{\mathrm{mon}} \cong p^* (f^* G^{\mathrm{mon}}),
\]
where the right-hand side is obtained by first base-changing $G^{\mathrm{mon}}$ along $f$ and then base-changing the result along $p$. This isomorphism is the associativity comparison for iterated base change transported to monoid objects.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pullCompIso -->
**Definition 4 (Comparison isomorphism for base-changed group schemes).**  
With the same data $p : T \to S'$, $f : S' \to S$, and group scheme $G$ over $S$, there is a canonical isomorphism of schemes over $T$,
\[
(f \circ p)^* G \cong p^* (f^* G),
\]
obtained from the monoid-object comparison of Definition 3 by forgetting the monoid structure.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.instIsMonHomOverSchemeHomPullCompIso -->
**Theorem 5 (The comparison isomorphism is a group-scheme morphism).**  
With the same data $p : T \to S'$, $f : S' \to S$, and group scheme $G$ over $S$, the forward morphism of the comparison isomorphism
\[
(f \circ p)^* G \longrightarrow p^* (f^* G)
\]
from Definition 4 preserves multiplication; equivalently, it is a morphism of group schemes over $T$.

This follows because Definition 3 gives an isomorphism of monoid objects, and forgetting the monoid structure yields the underlying isomorphism of Definition 4, whose forward morphism therefore preserves multiplication.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsSemiAbelian.pullback -->
**Theorem 6 (Semiabelian group schemes are stable under base change).**  
Let $f : S' \to S$ be a morphism of schemes, and let $G$ be a group scheme over $S$. If $G$ is semiabelian over $S$, then the base change $f^* G$ is semiabelian over $S'$.

Commutativity, smoothness, separatedness, quasi-compactness, and geometric connectedness are stable under base change, so $f^* G$ satisfies the first five semiabelian conditions. For the geometric-fibre condition, let $\Omega$ be an algebraically closed field and let $x : \operatorname{Spec} \Omega \to S'$ be a geometric point. The composite $f \circ x$ is a geometric point of $S$. Since $G$ is semiabelian, the base change $(f \circ x)^* G$ admits a torus extension $\mathcal T$. By Definition 4 and Theorem 5, there is a group-scheme isomorphism
\[
(f \circ x)^* G \cong x^* (f^* G).
\]
Transporting $\mathcal T$ along this isomorphism by Definition 2 gives a torus extension of $x^* (f^* G)$. Hence every geometric fibre of $f^* G$ admits a torus extension, so $f^* G$ is semiabelian.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.pullback -->
**Definition 7 (Pullback of a ring action).**  
Let $f : S' \to S$ be a morphism of schemes, let $G$ be a commutative group scheme over $S$, let $O$ be a commutative ring, and let $\alpha$ be an action of $O$ on $G$ by group endomorphisms. Thus each $\alpha_a$ ($a \in O$) is a group endomorphism of $G$, $\alpha_1 = \operatorname{id}_G$, $\alpha_{ab} = \alpha_b \circ \alpha_a$ (first apply $\alpha_a$, then $\alpha_b$), and $\alpha_{a+b}$ is the pointwise product $\alpha_a \alpha_b$ in the commutative group law of $G$.

The base change $f^* G$ carries an induced action $f^* \alpha$ of $O$, defined on $a \in O$ by
\[
(f^* \alpha)_a = f^*(\alpha_a),
\]
the base change of the endomorphism $\alpha_a$. This assignment again sends $1$ to the identity, preserves the composition law for products, and preserves the pointwise product law for sums, because the base-change functor preserves identities, composition, and finite products. In particular, $f^* G$ is commutative and the pointwise product of endomorphisms is again a group endomorphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABBaseChangeSt -->
**Definition 8 (The proposition of stable base change for SAB data).**  
The following is a statement-only proposition; no proof is supplied in this module.

Fix a CM number field $E$ with ring of integers $\mathcal O_E$ and maximal real subfield $E^+$. A *host datum* $H$ for $E$ consists of:
- a prime integer $d_H$ with $d_H \equiv 7 \pmod{16}$;
- an element $\rho_H \in \mathcal O_E$ satisfying $\rho_H^2 = -d_H$;
- an element $w_{0,H} \in \mathcal O_E$ satisfying $2 w_{0,H} = 1 + \rho_H$;
- a ring automorphism $\sigma_H : \mathcal O_E \xrightarrow{\sim} \mathcal O_E$ whose underlying map agrees with complex conjugation;
- the condition that the extension $\mathcal O_{E^+} \subseteq \mathcal O_E$ is unramified;
- a complex number $\alpha_H \in \mathbb C$ satisfying $\alpha_H^2 = -d_H$.

An *SAB datum* $t$ over a scheme $S$ consists of:
- a commutative semiabelian group scheme $G_t$ over $S$;
- an action $\alpha_t$ of $\mathcal O_E$ on $G_t$ by group endomorphisms;
- a rigid line-bundle datum $P_t = (L_t, r_t)$ on $G_t$;
- a cubical structure $c_t$ on $(G_t, P_t)$;
- the condition that $P_t$ is symmetric;
- (adjointness) for every $a \in \mathcal O_E$, a line-bundle isomorphism
\[
\operatorname{cubeLB}_{G_t}\bigl(\alpha_t(a) \circ \operatorname{pr}_1,\ \operatorname{pr}_2;\ L_t\bigr)
\;\simeq\;
\operatorname{cubeLB}_{G_t}\bigl(\operatorname{pr}_1,\ \alpha_t(\sigma_H(a)) \circ \operatorname{pr}_2;\ L_t\bigr),
\]
where $\operatorname{pr}_1, \operatorname{pr}_2 : G_t \times_S G_t \to G_t$ are the two projections;
- (primitivity) a line-bundle isomorphism
\[
L_t \;\simeq\; \operatorname{cubeLB}_{G_t}\bigl(\operatorname{id}_{G_t},\ \alpha_t(w_{0,H});\ L_t\bigr).
\]

For SAB data $t'$ over $S'$ and $t$ over $S$, and a morphism $f : S' \to S$, an *SAB morphism* from $t'$ to $t$ over $f$ consists of a cube-compatible morphism of rigidified group schemes $(F, e)$ from $G_{t'}$ to $G_t$ with base map $e = f$ such that:
- the square relating $F : G_{t'} \to G_t$ and $f : S' \to S$ is a group-scheme pullback square;
- $F$ intertwines the $\mathcal O_E$-actions: for every $a \in \mathcal O_E$,
\[
F \circ \alpha_{t'}(a) = \alpha_t(a) \circ F;
\]
- $F$ pulls back the cubical structure $c_t$ to $c_{t'}$.

The *stable-base-change proposition for SAB data* asserts the following. For every CM number field $E$, every host datum $H$ for $E$, all schemes $S, S'$, every morphism $f : S' \to S$, every SAB datum $t$ over $S$, and every rigid line-bundle datum $P' = (L', r')$ on $f^* G_t$, if
\[
L' \;\simeq\; \operatorname{pr}_1^* L_t,
\]
where $\operatorname{pr}_1 : f^* G_t \to G_t$ is the first projection, then there exist:
- a proof that $f^* G_t$ is semiabelian over $S'$;
- an action $\alpha'$ of $\mathcal O_E$ on $f^* G_t$ by group endomorphisms;
- a cubical structure $c'$ on $(f^* G_t, P')$;
- a proof that $P'$ is symmetric;
- for every $a \in \mathcal O_E$, an adjointness isomorphism
\[
\operatorname{cubeLB}_{f^* G_t}\bigl(\alpha'(a) \circ \operatorname{pr}_1',\ \operatorname{pr}_2';\ L'\bigr)
\;\simeq\;
\operatorname{cubeLB}_{f^* G_t}\bigl(\operatorname{pr}_1',\ \alpha'(\sigma_H(a)) \circ \operatorname{pr}_2';\ L'\bigr),
\]
where $\operatorname{pr}_1', \operatorname{pr}_2' : (f^* G_t) \times_{S'} (f^* G_t) \to f^* G_t$ are the two projections;
- a primitivity isomorphism
\[
L' \;\simeq\; \operatorname{cubeLB}_{f^* G_t}\bigl(\operatorname{id}_{f^* G_t},\ \alpha'(w_{0,H});\ L'\bigr);
\]
such that there exists an SAB morphism over $f$ from the resulting SAB datum $t'$ on $f^* G_t$ over $S'$ to the original SAB datum $t$ over $S$.
