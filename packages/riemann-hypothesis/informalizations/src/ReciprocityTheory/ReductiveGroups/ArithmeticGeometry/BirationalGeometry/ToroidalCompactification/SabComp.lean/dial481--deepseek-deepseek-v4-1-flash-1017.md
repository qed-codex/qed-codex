---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/SabComp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies group objects over schemes and the pullback, cubical, and semiabelian data used in a toroidal-compactification construction. The central results are: multiplication of points of a group object is compatible with equality of their base and underlying morphisms; group-pullback squares compose and cancel; partial sums over singleton index sets reduce to the corresponding point; morphisms into a triple fiber product are detected by the three projections; cube maps are compatible with the three projections; and two global pull-cubical composition and cancellation principles imply the corresponding composition and cancellation principles for semiabelian (SAB) data. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

## Group objects and multiplication

For a scheme $S$, an $S$-scheme is a scheme equipped with a structural morphism to $S$. A group object $A$ over $S$ is an $S$-scheme equipped with multiplication $A \times_S A \to A$, identity section $e_A : S \to A$, and inversion, satisfying the group axioms in the category of $S$-schemes. A $T$-point of $A$, for an $S$-scheme $T$, is an $S$-morphism $T \to A$; such points form a group, which is commutative when $A$ is commutative. For an $S$-morphism $x : T \to A$, write $\overline{x}$ for its underlying morphism of schemes.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.mul_left_congr -->
**Theorem 1 (Multiplication respects equality of base and underlying morphisms).** Let $S$ and $X$ be schemes, let $A$ be a group object over $S$, and let $\alpha, \beta : X \to S$ be base morphisms with $\alpha = \beta$. Let $x, y$ be points of $A$ over $\alpha$, and let $x', y'$ be points of $A$ over $\beta$. If the underlying scheme morphisms satisfy $\overline{x} = \overline{x'}$ and $\overline{y} = \overline{y'}$, then the underlying scheme morphism of the product $xy$ equals that of $x'y'$.

*Proof.* Since $\alpha = \beta$, the two $S$-scheme structures on $X$ coincide. Once the $S$-scheme structure is fixed, an $S$-morphism is determined by its underlying scheme morphism; hence $x = x'$ and $y = y'$. Substitution reduces the claim to reflexivity. $\square$

## Group pullbacks and pushforward

Let $f : S' \to S$ be a morphism of schemes, let $A'$ be a group object over $S'$, let $A$ be a group object over $S$, and let $\varphi : A' \to A$ be a scheme morphism compatible with the structural morphisms, meaning
\[
A_{\mathrm{hom}} \circ \varphi = f \circ A'_{\mathrm{hom}}.
\]
We say that $A'$ is a **group pullback** of $A$ along $f$ via $\varphi$ if the square determined by $\varphi$, $A'_{\mathrm{hom}}$, $A_{\mathrm{hom}}$, and $f$ is cartesian and, moreover, $\varphi$ preserves multiplication of points: for every $S'$-scheme $T$, points $x, y : T \to A'$, and points $x_0, y_0 : T \to A$ (with $T$ regarded as an $S$-scheme via $f \circ T_{\mathrm{hom}}$) whose underlying scheme morphisms are $\varphi \circ \overline{x}$ and $\varphi \circ \overline{y}$, one has
\[
\overline{x_0 y_0} = \varphi \circ \overline{xy}.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.pushPt -->
**Definition 2 (Pushforward of a point along a compatible morphism).** Let $S'$ and $S$ be schemes, let $A'$ be an $S'$-scheme, let $A$ be an $S$-scheme, let $f : S' \to S$, and let $\varphi : A' \to A$ satisfy
\[
A_{\mathrm{hom}} \circ \varphi = f \circ A'_{\mathrm{hom}}.
\]
For an $S'$-scheme $T$ and a point $x : T \to A'$, the *pushforward* $\operatorname{push}_{f,\varphi}(x) : T \to A$ is the $S$-morphism (where $T$ is viewed as an $S$-scheme via $f \circ T_{\mathrm{hom}}$) whose underlying scheme morphism is $\varphi \circ \overline{x}$. The compatibility equation $A_{\mathrm{hom}} \circ \varphi = f \circ A'_{\mathrm{hom}}$ ensures that $\varphi \circ \overline{x}$ is indeed a morphism over $S$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.comp -->
**Theorem 3 (Composition of group pullbacks).** Let $S, S', S''$ be schemes, and let $A, A', A''$ be group objects over $S, S', S''$, respectively. Let $f : S' \to S$ and $g : S'' \to S'$, and let
\[
\varphi : A' \to A, \qquad \varphi' : A'' \to A'
\]
be compatible morphisms. If $A'$ is a group pullback of $A$ along $f$ via $\varphi$, and $A''$ is a group pullback of $A'$ along $g$ via $\varphi'$, then $A''$ is a group pullback of $A$ along $f \circ g : S'' \to S$ via $\varphi \circ \varphi'$.

*Proof.* The underlying cartesian squares paste horizontally, so the square for $\varphi \circ \varphi'$ is cartesian. For multiplication preservation, take an $S''$-scheme $T$ and points $x, y : T \to A''$. Push $x, y$ forward to $A'$ via $\varphi'$, and then to $A$ via $\varphi$. Multiplication preservation of $\varphi'$ compares $\varphi' \circ \overline{xy}$ with the product of the pushed-forward points in $A'$; multiplication preservation of $\varphi$ then compares that product after applying $\varphi$ with the product of the further-pushed points in $A$. The associativity equality $(f \circ g) \circ T_{\mathrm{hom}} = f \circ (g \circ T_{\mathrm{hom}})$ of base morphisms is handled by Theorem 1. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.cancel -->
**Theorem 4 (Cancellation of group pullbacks).** Let $S, S', S''$ be schemes, and let $A, A', A''$ be group objects over $S, S', S''$, respectively. Let $f : S' \to S$ and $g : S'' \to S'$, and let
\[
\varphi : A' \to A, \qquad \varphi' : A'' \to A'
\]
be scheme morphisms. Assume that $A'$ is a group pullback of $A$ along $f$ via $\varphi$, that $A''$ is a group pullback of $A$ along $f \circ g$ via $\varphi \circ \varphi'$, and that $\varphi'$ is compatible with $g$, i.e.
\[
A'_{\mathrm{hom}} \circ \varphi' = g \circ A''_{\mathrm{hom}}.
\]
Then $A''$ is a group pullback of $A'$ along $g$ via $\varphi'$.

*Proof.* The cartesian square for $A'' \to A$ is the horizontal composite of the square for $A'' \to A'$ and the cartesian square for $A' \to A$; cancellation of cartesian squares shows that the square for $A'' \to A'$ is cartesian.

For multiplication preservation, take an $S''$-scheme $T$, points $x, y : T \to A''$, and points $x_0, y_0 : T \to A'$ over $g \circ T_{\mathrm{hom}}$ with $\overline{x_0} = \varphi' \circ \overline{x}$ and $\overline{y_0} = \varphi' \circ \overline{y}$. We must show $\overline{x_0 y_0} = \varphi' \circ \overline{xy}$ as scheme morphisms $T \to A'$. Since the square for $A' \to A$ along $f$ is cartesian, two morphisms $T \to A'$ are equal if and only if they agree after composing with $\varphi : A' \to A$ and after composing with $A'_{\mathrm{hom}} : A' \to S'$.
- After composing with $\varphi$: by multiplication preservation of $A' \to A$, $\varphi \circ \overline{x_0 y_0}$ equals the underlying morphism of the product of the $\varphi$-pushforwards of $x_0$ and $y_0$ in $A$. By Theorem 1, this equals the product of the $(\varphi \circ \varphi')$-pushforwards of $x$ and $y$ in $A$. By multiplication preservation of $A'' \to A$, that product equals $(\varphi \circ \varphi') \circ \overline{xy} = \varphi \circ (\varphi' \circ \overline{xy})$.
- After composing with $A'_{\mathrm{hom}}$: both $A'_{\mathrm{hom}} \circ \overline{x_0 y_0}$ and $A'_{\mathrm{hom}} \circ \varphi' \circ \overline{xy} = g \circ A''_{\mathrm{hom}} \circ \overline{xy}$ equal $g \circ T_{\mathrm{hom}}$.

By the universal property (joint monicity) of the cartesian square for $A' \to A$, it follows that $\overline{x_0 y_0} = \varphi' \circ \overline{xy}$. $\square$

## Partial sums and triple products

For a commutative group object $A$ over $S$, an $S$-scheme $T$, a natural number $n$, a family of points $x_i : T \to A$ indexed by $i \in \{0, \dots, n-1\}$, and a subset $I \subseteq \{0, \dots, n-1\}$, let $\Sigma_A(x; I)$ denote the iterated product of the points $x_i$ for $i \in I$, with the empty product equal to the identity point. Equivalently, it is obtained by folding the group operation over the filtered list of indices in $I$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_single -->
**Theorem 5 (Singleton partial sum).** Let $S$ be a scheme, let $A$ be a commutative group object over $S$, let $T$ be an $S$-scheme, let $x = (x_0, x_1, x_2)$ be a triple of $T$-points of $A$, and let $i \in \{0, 1, 2\}$. Then
\[
\Sigma_A(x; \{i\}) = x_i.
\]

*Proof.* Filtering $[0, 1, 2]$ to the singleton $\{i\}$ yields the one-element list $[i]$. Folding the group operation over $[i]$ multiplies $x_i$ by the identity point, giving $x_i$. $\square$

For an $S$-scheme $A$, let
\[
A^3 = A \times_S (A \times_S A)
\]
be the triple fiber product, with projections $p_0, p_1, p_2 : A^3 \to A$: $p_0$ is the first projection, $p_1$ is the first projection of the second factor, and $p_2$ is the second projection of the second factor.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.hom_ext_triple -->
**Theorem 6 (Triple-projection extensionality).** Let $S$ be a scheme, let $A$ be an $S$-scheme, let $X$ be a scheme, and let $a, b : X \to A^3$ be morphisms of schemes. If
\[
p_i \circ a = p_i \circ b
\]
for each $i = 0, 1, 2$, then $a = b$.

*Proof.* From $p_0 \circ a = p_0 \circ b$ and compatibility of $p_0$ with the structural morphisms to $S$, it follows that $a$ and $b$ induce the same structural morphism $X \to S$. Thus both may be viewed as $S$-morphisms $X \to A^3$. Applying the universal property of the fiber product twice (first to $A \times_S (A \times_S A)$ and then to $A \times_S A$) yields $a = b$. $\square$

## Cube maps and cubical pullbacks

Let $A'$ be a commutative group object over $S'$ and let $A$ be a commutative group object over $S$. A **cube map** $m : A' \to A$ consists of scheme morphisms
\[
F : A' \to A, \qquad F_3 : (A')^3 \to A^3, \qquad e : S' \to S
\]
such that $F \circ e_{A'} = e_A \circ e$ and, for every subset $I \subseteq \{0, 1, 2\}$,
\[
F \circ \Sigma_{A'}(p'; I) = \Sigma_A(p; I) \circ F_3,
\]
where $p'$ and $p$ are the projection triples on $(A')^3$ and $A^3$, respectively.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.cubeMap_comp_proj_three -->
**Theorem 7 (Projection compatibility of a cube map).** Let $S'$ and $S$ be schemes, let $A'$ be a commutative group object over $S'$, let $A$ be a commutative group object over $S$, and let $m : A' \to A$ be a cube map with components $(F, F_3, e)$. For every $i \in \{0, 1, 2\}$,
\[
p_i \circ F_3 = F \circ p'_i,
\]
where $p'_i$ and $p_i$ are the projections on $(A')^3$ and $A^3$, respectively.

*Proof.* Apply the partial-sum compatibility of $m$ to the singleton $I = \{i\}$ and simplify both sides using Theorem 5. $\square$

A **rigid line-bundle datum** on a group object $A$ consists of a line-bundle datum on the underlying scheme together with a chosen generating section of its pullback along the identity section. A **cubical structure** on such a datum consists of a generating theta section on $A^3$ satisfying the face, symmetry, and cocycle compatibilities. For a cube map $m : A' \to A$ and cubical structures $c'$ on $A'$ and $c$ on $A$, we say that $m$ is **pull-cubical from $c'$ to $c$** if the rigidification and theta data of $c$ pull back to those of $c'$ under $m$, witnessed by a generating section of the relevant quotient line-bundle datum.

The **global pull-cubical composition condition** asserts that for every chain of schemes $S, S', S''$, commutative group objects $A, A', A''$, cube maps $m : A' \to A$, $m' : A'' \to A'$, and $n : A'' \to A$, rigid line-bundle data $L, L', L''$, and cubical structures $c, c', c''$, if
\[
F_n = F_m \circ F_{m'}, \qquad F_{3,n} = F_{3,m} \circ F_{3,m'}, \qquad e_n = e_m \circ e_{m'},
\]
and if $m$ is pull-cubical from $c'$ to $c$ and $m'$ is pull-cubical from $c''$ to $c'$, then $n$ is pull-cubical from $c''$ to $c$.

The **global pull-cubical cancellation condition** asserts that in the same setting, if
\[
F_n = F_m \circ F_{m'}, \qquad F_{3,n} = F_{3,m} \circ F_{3,m'}, \qquad e_n = e_m \circ e_{m'},
\]
and if $m$ is pull-cubical from $c'$ to $c$ and $n$ is pull-cubical from $c''$ to $c$, then $m'$ is pull-cubical from $c''$ to $c'$.

Fix a CM number field $E$. A **host datum** $H$ for $E$ records the arithmetic data of the toroidal-compactification setup: a prime integer $d \equiv 7 \pmod{16}$, an element $\rho \in \mathcal O_E$ with $\rho^2 = -d$, an element $w_0 \in \mathcal O_E$ with $2w_0 = 1 + \rho$, an automorphism of $\mathcal O_E$ inducing complex conjugation on $E$, unramifiedness of $\mathcal O_{E^+} \subseteq \mathcal O_E$, and a complex square root of $-d$.

An **SAB datum** $\mathcal T$ over a scheme $S$ consists of a commutative semiabelian group object $A$ over $S$, an action of $\mathcal O_E$ on $A$, a symmetric rigid line-bundle datum with a cubical structure, the adjointness isomorphisms comparing the cubical line bundles built from the action by $a \in \mathcal O_E$ and by its conjugate, and a primitivity isomorphism relating the rigid line bundle to the cubical line bundle built from the identity and the action by $w_0$.

A **morphism of SAB data** $\mu : \mathcal T' \to \mathcal T$ over a base morphism $f : S' \to S$ consists of a cube map between the underlying group objects, a group-pullback square for its underlying scheme morphism along $f$, equality of its base component with $f$, compatibility with the $\mathcal O_E$-action, and the pull-cubical condition for the cubical structures. Write $\varphi_\mu$ for the underlying scheme morphism $F_\mu$ of $\mu$.

The **SAB composition statement** asserts that for every CM number field $E$, host datum $H$, schemes $S, S', S''$, SAB data $\mathcal T, \mathcal T', \mathcal T''$ over $S, S', S''$, base morphisms $f : S' \to S$ and $g : S'' \to S'$, and SAB morphisms $\mu : \mathcal T' \to \mathcal T$ over $f$ and $\mu' : \mathcal T'' \to \mathcal T'$ over $g$, there exists an SAB morphism $\nu : \mathcal T'' \to \mathcal T$ over $f \circ g$ such that $\varphi_\nu = \varphi_\mu \circ \varphi_{\mu'}$.

The **SAB cancellation statement** asserts that in the same setting, given an SAB morphism $\mu : \mathcal T' \to \mathcal T$ over $f$ and an SAB morphism $\nu : \mathcal T'' \to \mathcal T$ over $f \circ g$, there exists an SAB morphism $\mu' : \mathcal T'' \to \mathcal T'$ over $g$ such that $\varphi_\nu = \varphi_\mu \circ \varphi_{\mu'}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabComp -->
**Theorem 8 (Composition of SAB maps from composition of cubical pullbacks).** The global pull-cubical composition condition implies the SAB composition statement.

*Proof.* Let $E, H, S, S', S''$, SAB data $\mathcal T, \mathcal T', \mathcal T''$, and SAB morphisms $\mu : \mathcal T' \to \mathcal T$ over $f$ and $\mu' : \mathcal T'' \to \mathcal T'$ over $g$ be given. Construct a cube map for the composite by setting
\[
F_\nu = F_\mu \circ F_{\mu'}, \qquad F_{3,\nu} = F_{3,\mu} \circ F_{3,\mu'}, \qquad e_\nu = e_\mu \circ e_{\mu'}.
\]
The identity-section compatibility and partial-sum compatibility follow by applying the corresponding compatibilities of $\mu'$ and then $\mu$, using associativity of composition. The group-pullback condition for the composite is Theorem 3 applied to the group-pullback squares of $\mu'$ and $\mu$. The base component is $e_\nu = f \circ g$. The $\mathcal O_E$-action compatibility follows by composing the action compatibilities of $\mu'$ and $\mu$. Finally, the global pull-cubical composition condition applied to $\mu$, $\mu'$, and the constructed cube map gives the pull-cubical condition. Thus the composite is an SAB morphism $\nu : \mathcal T'' \to \mathcal T$ over $f \circ g$ with $\varphi_\nu = \varphi_\mu \circ \varphi_{\mu'}$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabCancel -->
**Theorem 9 (Cancellation of SAB maps from cancellation of cubical pullbacks).** The global pull-cubical cancellation condition implies the SAB cancellation statement.

*Proof.* Let $E, H, S, S', S''$, SAB data $\mathcal T, \mathcal T', \mathcal T''$, and SAB morphisms $\mu : \mathcal T' \to \mathcal T$ over $f$ and $\nu : \mathcal T'' \to \mathcal T$ over $f \circ g$ be given. Let $P$ be the cartesian square of the underlying scheme morphism $F_\mu : \mathcal T' \to \mathcal T$ along $f$. Since $F_\nu : \mathcal T'' \to \mathcal T$ lies over $f \circ g$, the universal property of $P$ produces a scheme morphism $F' : \mathcal T'' \to \mathcal T'$ over $g$ such that
\[
F_\mu \circ F' = F_\nu.
\]

To construct the triple-product component, for each $i \in \{0, 1, 2\}$ compose the $i$-th projection $p''_i$ of $(\mathcal T'')^3$ with $F'$ to obtain an $S'$-morphism $(\mathcal T'')^3 \to \mathcal T'$ (viewing $(\mathcal T'')^3$ over $S'$ via $g$). By the universal property of the triple fiber product $(\mathcal T')^3$, these assemble into a morphism $F'_3 : (\mathcal T'')^3 \to (\mathcal T')^3$ satisfying
\[
p'_i \circ F'_3 = F' \circ p''_i \qquad (i = 0, 1, 2).
\]
Using Theorem 7 for $\mu$ and $\nu$ together with Theorem 6 gives
\[
F_{3,\mu} \circ F'_3 = F_{3,\nu}.
\]

Define a cube map from $\mathcal T''$ to $\mathcal T'$ with components $(F', F'_3, g)$. Identity-section compatibility and partial-sum compatibility are both verified via the universal property of the cartesian square $P$: after composing with $F_\mu$ they follow from the corresponding compatibilities of $\mu$ and $\nu$, and after composing with the structural morphism to $S'$ they follow from the defining structural equations of $F'$ and $F'_3$.

The group-pullback condition for $F'$ along $g$ follows from Theorem 4 applied to the group-pullback squares of $\mu$ and $\nu$. The base component is $g$. Action compatibility is again checked via the universal property of $P$, using the action compatibilities of $\mu$ and $\nu$ after composing with $F_\mu$, and the structural compatibility of $F'$ after composing with the structural morphism to $S'$. Finally, the global pull-cubical cancellation condition applied to $\mu$, the constructed cube map, and $\nu$ gives the pull-cubical condition. This produces an SAB morphism $\mu' : \mathcal T'' \to \mathcal T'$ over $g$ with $\varphi_\nu = \varphi_\mu \circ \varphi_{\mu'}$. $\square$
