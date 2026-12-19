---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/OneArcSt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module records seven formal propositions in the theory of toroidal compactifications and PEL-type moduli. The main themes are: composition and cancellation laws for cubical structures pulled back along cubical morphisms of commutative group schemes; composition and cancellation laws for morphisms of semiabelian data; an abelian-locus criterion from a single proper fibre; properness of projective morphisms over an affine base; and a one-arc extension statement for formal arcs into models. All seven declarations are statement-only propositions; no proofs are supplied in this module.

Throughout, composition of morphisms is written in standard order: $g \circ f$ means apply $f$ first, then $g$. For a ring homomorphism $f: R \to R'$, let $\operatorname{Spec} f: \operatorname{Spec} R' \to \operatorname{Spec} R$ be the induced morphism of affine schemes. A *cubical morphism* $m: G' \to G$ between commutative group schemes $G' \to B'$ and $G \to B$ consists of a morphism of underlying schemes $F_m: G' \to G$, a morphism of triple products $F_{3,m}: G'^3 \to G^3$, and a base morphism $e_m: B' \to B$, compatible with the identity sections and partial sums in the group law. A *rigidified line bundle* $L$ on $G$ consists of line-bundle data on $G$ together with a generator of its pullback along the identity section $e_G: B \to G$. A *cubical structure* $c$ on a rigidified line bundle $L$ is a generator of the associated theta line bundle on $G^3$ satisfying the face, symmetry, and cocycle identities. Given cubical structures $c'$ on $L'$ (over $G'$) and $c$ on $L$ (over $G$), we say that a cubical morphism $m: G' \to G$ is *compatible with cubical pullbacks* for $(c', c)$ (or *pulls back $c$ to $c'$*) if there exists a generator isomorphism $w: L' \xrightarrow{\sim} F_m^* L$ whose induced isomorphism on rigidifications sends the rigidification generator of $L'$ to the pullback of that of $L$ along $e_m$, and whose induced isomorphism on theta line bundles sends $c'$ to the pullback of $c$ along $F_{3,m}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PullCubCompSt -->
**Proposition 1 (Composition of pullback cubical structures).**
Let $B, B', B''$ be schemes, and let $G \to B$, $G' \to B'$, $G'' \to B''$ be commutative group schemes. Let
$$
m: G' \to G, \qquad m': G'' \to G', \qquad n: G'' \to G
$$
be cubical morphisms. Let $L, L', L''$ be rigidified line bundles on $G, G', G''$, and let $c, c', c''$ be cubical structures on them. Suppose the underlying morphisms satisfy
$$
F_n = F_m \circ F_{m'}, \qquad F_{3,n} = F_{3,m} \circ F_{3,m'}, \qquad e_n = e_m \circ e_{m'}.
$$
If $m$ pulls back $c$ to $c'$ and $m'$ pulls back $c'$ to $c''$, then $n$ pulls back $c$ to $c''$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.PullCubCancelSt -->
**Proposition 2 (Cancellation of pullback cubical structures).**
In the setting of Proposition 1, assume
$$
F_n = F_m \circ F_{m'}, \qquad F_{3,n} = F_{3,m} \circ F_{3,m'}, \qquad e_n = e_m \circ e_{m'}.
$$
If $m$ pulls back $c$ to $c'$ and $n$ pulls back $c$ to $c''$, then $m'$ pulls back $c'$ to $c''$.

For the next two propositions, fix a CM number field $E$ with ring of integers $\mathcal O_E$. A *host datum* $H$ for $E$ consists of an odd prime $d \equiv 7 \pmod{16}$, an element $r \in \mathcal O_E$ with $r^2 = -d$, an element $w_0 \in \mathcal O_E$ with $2w_0 = 1 + r$, the complex-conjugation automorphism of $\mathcal O_E$, unramifiedness of $\mathcal O_E$ over the ring of integers of the maximal real subfield, and a complex square root $r_0 \in \mathbb C$ of $-d$. A *semiabelian group scheme* is a commutative, smooth, separated, quasi-compact, geometrically connected group scheme whose geometric fibres are extensions of abelian varieties by tori. A *semiabelian datum* $t$ over a scheme $B$ consists of a semiabelian group scheme $G_t \to B$, an action of $\mathcal O_E$ on $G_t$, a rigidified line bundle on $G_t$ equipped with a symmetric cubical structure, Rosati-adjunction isomorphisms for the $\mathcal O_E$-action, and a primitivity isomorphism. A *morphism of semiabelian data* $m: t' \to t$ over a base morphism $f: B' \to B$ is a Cartesian cubical morphism $G_{t'} \to G_t$ over $f$ compatible with the $\mathcal O_E$-actions and cubical structures; its underlying total-space morphism is denoted by $\varphi_m: G_{t'} \to G_t$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCompSt -->
**Proposition 3 (Composition of morphisms of semiabelian data).**
Let $E$ be a CM number field and $H$ a host datum for $E$. Let $B, B', B''$ be schemes, let $t, t', t''$ be semiabelian data over $B, B', B''$, let $f: B' \to B$ and $g: B'' \to B'$ be morphisms, and let $m: t' \to t$ over $f$ and $m': t'' \to t'$ over $g$ be morphisms of semiabelian data. Then there exists a morphism of semiabelian data
$$
n: t'' \to t
$$
over $f \circ g$ such that
$$
\varphi_n = \varphi_m \circ \varphi_{m'}.
$$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCancelSt -->
**Proposition 4 (Cancellation of morphisms of semiabelian data).**
Let $E$ be a CM number field and $H$ a host datum for $E$. Let $B, B', B''$ be schemes, let $t, t', t''$ be semiabelian data over $B, B', B''$, and let $f: B' \to B$ and $g: B'' \to B'$ be morphisms. Let $m: t' \to t$ over $f$ and $n: t'' \to t$ over $f \circ g$ be morphisms of semiabelian data. Then there exists a morphism of semiabelian data
$$
m': t'' \to t'
$$
over $g$ such that
$$
\varphi_n = \varphi_m \circ \varphi_{m'}.
$$

For a group scheme $G \to B$, the *abelian locus* $\operatorname{Ab}(G) \subseteq B$ is the set of points $b \in B$ such that for every algebraically closed field $\Omega$ and every morphism $u: \operatorname{Spec} \Omega \to B$ whose image contains $b$, the base change $G \times_B \operatorname{Spec} \Omega \to \operatorname{Spec} \Omega$ is proper.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.AbLocusOneSt -->
**Proposition 5 (A proper fibre detects the abelian locus).**
Let $B$ be a scheme and $G \to B$ a semiabelian group scheme. Let $K$ be a field (not necessarily algebraically closed) and $t: \operatorname{Spec} K \to B$ a morphism. If the base change
$$
G \times_B \operatorname{Spec} K \longrightarrow \operatorname{Spec} K
$$
is proper, then the image of $t$ is contained in $\operatorname{Ab}(G)$.

For a commutative ring $R$, let $\mathbf P^N_R$ be projective $N$-space over $R$, with structural morphism $\pi^N_R: \mathbf P^N_R \to \operatorname{Spec} R$. A morphism $f: X \to \operatorname{Spec} R$ is *projective* if there exist an integer $N$ and a closed immersion $i: X \to \mathbf P^N_R$ such that $f = \pi^N_R \circ i$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ProjProperSt -->
**Proposition 6 (Projective morphisms over affine bases are proper).**
Let $R$ be a commutative ring, $X$ a scheme, and $f: X \to \operatorname{Spec} R$ a morphism. If $f$ is projective, then $f$ is proper.

We now prepare the one-arc statement. Fix a CM number field $E$ and a host datum $H$ for $E$. A *datum* $D$ for $H$ consists of a finite projective $\mathcal O_E$-module $V_D$, a unimodular alternating $\mathbb Z$-bilinear form $B_D$ on $V_D$ adjoint for the $\mathcal O_E$-action, integers $p, q$ with $\operatorname{rank}_{\mathcal O_E} V_D = p + q$, and an admissible positive complex structure $J$ on $V_D \otimes_{\mathbb Z} \mathbb R$. A *level* $\ell$ for $H$ consists of an odd integer $M \ge 3$, an ideal $\mathfrak b_\ell \subset \mathcal O_E$ generated by its intersection with $\mathbb Z[w_0]$ and satisfying
$$
\mathfrak b_\ell \cdot \overline{\mathfrak b_\ell} = (M), \qquad \mathfrak b_\ell + \overline{\mathfrak b_\ell} = \mathcal O_E,
$$
and a positive integer $A$. Put $\zeta_n = \exp(2\pi i / n)$ and $K_\ell = \mathbb Q(r_0, \zeta_A)$. A *coefficient object* $c$ for $\ell$ supplies a finite extension $F_c / \mathbb Q$ inside $\mathbb C$ containing all conjugates of $E$, $\zeta_M$, and $K_\ell$. A *moduli object* $\mathcal M$ for $(D, \ell)$ supplies a quasi-projective smooth scheme $X_{\mathcal M} \to \operatorname{Spec} K_\ell$ of relative dimension $\dim D$ with a universal PEL object, representability on reduced schemes, and unramifiedness; write
$$
\mathcal X_c = X_{\mathcal M} \times_{\operatorname{Spec} K_\ell} \operatorname{Spec} F_c
$$
with second projection $p_{F_c}: \mathcal X_c \to \operatorname{Spec} F_c$. An *arc datum* $a$ over a field $k$ with coefficient homomorphism $b_F: F_c \to k$ consists of a degeneration pre-datum over $k$, an $\mathcal O_E$-action, nontriviality, evenness, $\tau$-bimultiplicativity, a generator condition, a trace-form twist, a symmetric positive-definite integer bilinear form divisible by $2M'$ where $M' = \operatorname{lcm}(M, A)$, and maps $\eta, \eta_A$ from $V_D$ to level-$M$ and level-$A$ quotient points satisfying the required geometric compatibility. For a ring homomorphism $\beta: O \to F_c$, the restriction $a|_\beta$ is the arc datum over $k$ (with base homomorphism $\beta: O \to F_c$ and ring homomorphism $b_F \circ \beta: O \to k$) having the same underlying degeneration over $k$ and bilinear form.

A *model* $Y$ over a commutative ring $O$ with $\beta: O \to F_c$ consists of a normal projective flat scheme $X_Y$ with structural morphism $s_Y: X_Y \to \operatorname{Spec} O$, a dense open immersion $j_{Y,Q}: \mathcal X_c \to X_Y \times_{\operatorname{Spec} O} \operatorname{Spec} F_c$ (whose composite with the first projection is $j_Y: \mathcal X_c \to X_Y$), a semiabelian datum $t_Y$ on $X_Y$ (with group scheme $G_Y \to X_Y$), a moduli object $o_{Y,F}$ over $\mathcal X_c$ (with group scheme $G_{Y,F}$ and structural morphism $p_Y: G_{Y,F} \to \mathcal X_c$), comparison morphisms $m_{Y,0}$ (to the universal object, with total-space map $\mu_Y$) and $m_Y$ (to $t_Y$, with total-space map $\nu_Y$), and the condition that the preimage of $\operatorname{Ab}(G_Y)$ under the first projection $X_Y \times_{\operatorname{Spec} O} \operatorname{Spec} F_c \to X_Y$ equals the image of $j_{Y,Q}$. For models $Y_g$ over $O_0$ and $Y$ over $O$ and a ring homomorphism $b: O_0 \to O$, we say $Y_g$ *dominates* $Y$ over $b$ if the base change of $X_{Y_g}$ along $\operatorname{Spec} b$ maps to $X_Y$ compatibly with the open immersions and semiabelian comparison morphisms. An *arc witness* $W$ for a model $Y$, restricted arc $a|_\beta$, ideal $I$, constant-series inclusion $C: k \to k[[z]]$, formal parameter $z$, and morphism $\chi: \operatorname{Spec} k[[z]] \to X_Y$ consists of a semiabelian datum $t_W$ over $\operatorname{Spec} k[[z]]$ (with group scheme $G_{t_W}$ and structural morphism $\pi_{t_W}$), a morphism of semiabelian data $m_W: t_W \to t_Y$ over $\chi$ (with total-space map $\varphi_{m_W}$), a PEL uniformization $P_W$, an abelian-scheme morphism $\varphi_W$, a line-bundle isomorphism $w_W$, an $\mathcal O_E$-linear lattice isomorphism $e_W$, and the associated compatibility conditions. For a domain $R$, let $j_R: \operatorname{Spec} \operatorname{Frac}(R) \to \operatorname{Spec} R$ be the localization morphism.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.OneArcSt -->
**Proposition 7 (One-arc extension).**
Let $E$ be a CM number field, $H$ a host datum for $E$, $D$ a datum for $H$, $\ell$ a level for $H$, $\mathcal M$ a moduli object for $(D, \ell)$, and $c$ a coefficient object for $\ell$ with field $F_c$. Let $k$ be a field, $b_F: F_c \to k$ a ring homomorphism, and $a$ an arc datum over $k$ along $b_F$. Let $O_0, O, O'$ be commutative rings with ring homomorphisms
$$
\beta_0: O_0 \to F_c, \qquad \beta: O \to F_c, \qquad \beta': O' \to F_c, \qquad b: O_0 \to O, \qquad b': O_0 \to O'
$$
satisfying $\beta \circ b = \beta_0$ and $\beta' \circ b' = \beta_0$, such that $\operatorname{Spec} \beta'$ is a monomorphism. Let $Y_g, Y, Y'$ be models over $\beta_0, \beta, \beta'$, respectively, and assume that $Y_g$ dominates $Y$ over $b$ and dominates $Y'$ over $b'$.

Set $R = k[[z]]$, let $I = (z) \subset R$, and let $C: k \to R$ be the constant-series inclusion. Let $\chi: \operatorname{Spec} R \to X_Y$ be a morphism, $W$ an arc witness for $(Y, a|_\beta, I, C, z, \chi)$, and $y: \operatorname{Spec} \operatorname{Frac}(R) \to \mathcal X_c$ a morphism satisfying
$$
s_Y \circ \chi = \operatorname{Spec}(b_F \circ \beta) \circ \operatorname{Spec} C,
\qquad
j_Y \circ y = \chi \circ j_R,
\qquad
p_{F_c} \circ y = \operatorname{Spec} b_F \circ \operatorname{Spec} C \circ j_R.
$$
Then there exist a morphism $\chi': \operatorname{Spec} R \to X_{Y'}$ and an arc witness $W'$ for $(Y', a|_{\beta'}, I, C, z, \chi')$ such that:
1. $s_{Y'} \circ \chi' = \operatorname{Spec}(b_F \circ \beta') \circ \operatorname{Spec} C$ and $j_{Y'} \circ y = \chi' \circ j_R$;
2. for every point $p \in \operatorname{Spec} R$,
$$
\chi'(p) \in \operatorname{Ab}(G_{Y'}) \quad\Longleftrightarrow\quad \chi(p) \in \operatorname{Ab}(G_Y);
$$
3. $t_{W'} = t_W$ as semiabelian data, and under this identification the components $(P_{W'}, \varphi_{W'}, w_{W'}, e_{W'})$ coincide respectively with $(P_W, \varphi_W, w_W, e_W)$;
4. for every scheme $T$, every morphism $g: T \to G_{t_W}$, every morphism $g': T \to G_{t_{W'}}$ identified with $g$ under $t_{W'} = t_W$, every $g_1: T \to G_{Y,F}$, every $g_2: T \to G_{Y',F}$, and every $\tau: T \to \operatorname{Spec} \operatorname{Frac}(R)$, if
$$
\pi_{t_W} \circ g = j_R \circ \tau,
\qquad
p_Y \circ g_1 = y \circ \tau,
\qquad
\varphi_{m_W} \circ g = \nu_Y \circ g_1,
\qquad
\mu_Y \circ g_1 = \mu_{Y'} \circ g_2,
\qquad
p_Y \circ g_1 = p_{Y'} \circ g_2,
$$
then
$$
\varphi_{m_{W'}} \circ g' = \nu_{Y'} \circ g_2.
$$
