---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsHolPeriods.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the period-theoretic and analytic vocabulary used in a toroidal compactification construction for CM Shimura data. The central formal objects are CM type functions, complex periods with a Hermitian polarization, holomorphic families of periods, first-order jets, theta frames, and a uniform family assembling period maps into a moduli scheme. The module proves no theorem; its final item is the statement-only proposition $N1c$, which asserts the existence of such a uniform family under a CM-type condition and a root-fixing condition.

Throughout, composition of morphisms is written in standard order: $g \circ f$ means apply $f$ first, then $g$. Let $E$ be a CM number field, $\mathcal O_E$ its ring of integers, and $E^+$ its maximal real subfield. For a commutative ring $R$, write $\operatorname{Spec} R$ for its prime spectrum, and for a ring homomorphism $\alpha: R \to S$ write $\operatorname{Spec} \alpha: \operatorname{Spec} S \to \operatorname{Spec} R$ for the induced morphism of affine schemes. A *host* $H$ for $E$ consists of an odd prime $d_H \equiv 7 \pmod{16}$, an element $r_H \in \mathcal O_E$ with $r_H^2 = -d_H$, an element $w_H \in \mathcal O_E$ with $2w_H = 1 + r_H$, the conjugation $\bar H$ on $\mathcal O_E$ induced by complex conjugation on $E$, the unramifiedness of $\mathcal O_E$ over $\mathcal O_{E^+}$, and a complex square root $r_0 \in \mathbb C$ with $r_0^2 = -d_H$.

An *$H$-datum* $D$ consists of a finite projective $\mathcal O_E$-module $V_D$, a unimodular alternating integer bilinear form $B_D: V_D \times V_D \to \mathbb Z$ satisfying
$$
B_D(a \cdot x, y) = B_D(x, \bar H(a) \cdot y)
$$
for all $a \in \mathcal O_E$ and $x, y \in V_D$, integers $p_D, q_D \in \mathbb N$ with $\operatorname{rank}_{\mathcal O_E} V_D = p_D + q_D$, and a positive complex structure. The positive complex structure is an $\mathbb R$-linear endomorphism $J_D$ of $V_{D,\mathbb R} = \mathbb R \otimes_{\mathbb Z} V_D$ such that $J_D^2 = -1$, such that the real base change $B_{D,\mathbb R}$ of $B_D$ satisfies
$$
B_{D,\mathbb R}(J_D x, J_D y) = B_{D,\mathbb R}(x, y),
\qquad
B_{D,\mathbb R}(J_D x, x) > 0
$$
for all $x, y$ and all nonzero $x$, and such that for every $a \in \mathcal O_E$, every $\mathbb R$-linear endomorphism $T_D$ of $V_{D,\mathbb R}$, and every $\lambda_D \in \mathbb C$, if $T_D(1 \otimes x) = 1 \otimes (a \cdot x)$ for all $x \in V_D$ and
$$
\lambda_D = \sum_{\substack{\tau: E \to \mathbb C \\ \tau(r_H) = r_0}} \bigl(p_D\,\tau(a) + q_D\,\overline{\tau(a)}\bigr),
$$
then
$$
J_D \circ T_D = T_D \circ J_D,
\qquad
\operatorname{trace}(T_D) = 2\operatorname{Re}\lambda_D,
\qquad
\operatorname{trace}(J_D \circ T_D) = -2\operatorname{Im}\lambda_D.
$$

An *$H$-level* $\ell$ consists of an odd integer $M_\ell \ge 3$, an ideal $\mathfrak b_\ell \subset \mathcal O_E$ generated over $\mathcal O_E$ by $\mathfrak b_\ell \cap \mathbb Z[w_H]$ and satisfying
$$
\mathfrak b_\ell \cdot \bar H(\mathfrak b_\ell) = (M_\ell),
\qquad
\mathfrak b_\ell + \bar H(\mathfrak b_\ell) = \mathcal O_E,
$$
and a positive integer $A_\ell$. We set $M'_\ell = \operatorname{lcm}(M_\ell, A_\ell)$. Let $\zeta_n = e^{2\pi i / n}$ and let
$$
K_\ell = \mathbb Q(r_0, \zeta_{A_\ell}) \subset \mathbb C.
$$
The distinguished base element $\rho_\ell \in K_\ell$ is the element whose underlying complex number is $r_0$.

For a scheme $X$, a *line-bundle datum* $\mathcal L$ on $X$ consists of an index set $I$, an open cover $\{U_i\}_{i \in I}$ of $X$, and transition units $g_{ii'} \in \Gamma(U_i \cap U_{i'}, \mathcal O_X^\times)$ satisfying the cocycle condition. A *generator* of $\mathcal L$ is a compatible family of units $s_i \in \Gamma(U_i, \mathcal O_X^\times)$, and a *section* of $\mathcal L$ is a family $f_i \in \Gamma(U_i, \mathcal O_X)$ satisfying $f_i|_{U_i \cap U_{i'}} = g_{ii'} f_{i'}|_{U_i \cap U_{i'}}$. A *rigidified line bundle* $\mathcal R$ on a group scheme $G \to S$ consists of a line-bundle datum $\mathcal L_{\mathcal R}$ on $G$ together with a generator $\mathrm{rig}_{\mathcal R}$ of the pullback $e_G^* \mathcal L_{\mathcal R}$ along the identity section $e_G: S \to G$.

For a commutative ring $O$ and a group scheme $G \to S$, an *$O$-action* assigns to each $a \in O$ a group-scheme endomorphism $\operatorname{act}(a): G \to G$ over $S$ such that $\operatorname{act}(1) = \operatorname{id}_G$, $\operatorname{act}(ab) = \operatorname{act}(a) \circ \operatorname{act}(b)$, and $\operatorname{act}(a+b) = \operatorname{act}(a) \cdot \operatorname{act}(b)$ in the group law on endomorphisms of $G$.

A *semiabelian scheme datum* $t$ over a base scheme $S$ consists of a commutative semiabelian group scheme $G_t \to S$, an $\mathcal O_E$-action $\operatorname{act}_t$ on $G_t$, a rigidified line bundle $\mathcal R_t$ on $G_t$ (with underlying line-bundle datum $\mathcal L_t$) equipped with a symmetric cubical structure, Rosati-adjunction isomorphisms comparing the cubical biextension line bundle twisted by $\operatorname{act}_t(a)$ in the first factor with the one twisted by $\operatorname{act}_t(\bar H(a))$ in the second factor for all $a \in \mathcal O_E$, and a primitivity isomorphism comparing $\mathcal L_t$ with the pullback of the cubical biextension along $(\operatorname{id}, \operatorname{act}_t(w_H))$.

Given a base scheme $S$, a commutative ring $R$, a base datum $b$ over $R$ (selecting elements $\rho_b, \zeta_b \in R$ corresponding to $r_0$ and $\zeta_{A_\ell}$), and a structural morphism $s: S \to \operatorname{Spec} R$, a *PEL moduli object* over $(S, s)$ consists of a semiabelian scheme datum $t$ over $S$ whose group scheme $G_t \to S$ is proper, whose line bundle $\mathcal L_t$ is relatively ample and has trivial kernel (principal polarization), together with additive level-structure sections $\eta_{t,a}: S \to G_t$ (for $a \in V_D$, vanishing on $\mathfrak b_\ell V_D$) and $\eta'_{t,a}: S \to G_t$ (for $a \in V_D$, killed by $A_\ell$) satisfying the geometric determinant and symplectic level-structure conditions at every geometric point $x: \operatorname{Spec} k \to S$ covering $\beta: R \to k$ (i.e., $s \circ x = \operatorname{Spec} \beta$): specifically, the determinant condition holds for $\operatorname{act}_t$ at $x$ with root $\beta(\rho_b)$, and there is a symplectic level-structure trivialization $I$ at $x$ with root of unity $\beta(\zeta_b)$ such that $\eta'_{t,a} \circ x = \operatorname{ev}_I(A_\ell, a)$ for all $a \in V_D$ and $\eta_{t,a} \circ x = \operatorname{ev}_I(M_\ell, a)$ for all $a \in \bar H(\mathfrak b_\ell) V_D$.

A *moduli object* $\mathcal M_o$ over $K_\ell$ consists of a quasi-projective smooth $K_\ell$-scheme $s_o: X_o \to \operatorname{Spec} K_\ell$ of relative dimension $\dim D = ([E:\mathbb Q]/2)\,p_D\,q_D$, equipped with a universal PEL moduli object $\mathcal U_o$ over $(X_o, s_o)$ (with group scheme $G_o$, rigidified line bundle $\mathcal R_o$, underlying line bundle $\mathcal L_o$, and level sections $\eta_{o,a}, \eta'_{o,a}$), satisfying representability on reduced $K_\ell$-schemes (for every reduced scheme $S'$ with $s': S' \to \operatorname{Spec} K_\ell$ and every PEL moduli object $o$ over $S'$, there is a unique morphism $f: S' \to X_o$ with $s_o \circ f = s'$ and a comparison morphism $o \to \mathcal U_o$ over $f$) and unramifiedness on dual-number points $\operatorname{Spec} k[\varepsilon] \to X_o$.

For a complex point $x: \operatorname{Spec} \mathbb C \to X$, an open subset $U \subseteq X$, and a section $f \in \Gamma(X, U)$, we write $\operatorname{val}_{\mathbb C}(x, U, f) \in \mathbb C$ for the value of $f$ at $x$ when $x$ lands in $U$, and $0$ otherwise. Let $\mathbb C[\varepsilon] = \mathbb C[\varepsilon]/(\varepsilon^2)$. For a point $x: \operatorname{Spec} k \to S$, its *first-order thickening* over $S$ is the scheme $\operatorname{Spec} k[\varepsilon]$ regarded over $S$ via the composite $x \circ \operatorname{Spec}(k \hookrightarrow k[\varepsilon])$.

For a complex $g \times g$ matrix $Q$, define the Hermitian form
$$
\langle u, v \rangle_Q = \sum_{i=1}^g u_i\, (Q \overline v)_i.
$$
For $a, b: \{1,\dots,g\} \amalg \{1,\dots,g\} \to \mathbb Z$, define the standard symplectic form
$$
\omega_{\mathrm{std}}(a, b) = \sum_{i=1}^g \bigl(a_{i,+} b_{i,-} - a_{i,-} b_{i,+}\bigr).
$$
For a $g \times g$ complex matrix $\tau$ and vectors $c_1, c_2, z \in \mathbb C^g$, define the classical theta function
$$
\Theta_{\tau, c_1, c_2}(z) = \sum_{n \in \mathbb Z^g} \exp\!\left(\pi i\, (n + c_1)^{\mathsf T} \tau (n + c_1) + 2\pi i\, (n + c_1)^{\mathsf T} (z + c_2)\right).
$$

For a group scheme $A \to S$ with line-bundle datum $\mathcal L$, a positive integer $k$, points $x, y: T \to A$, and a global unit $c$ on $T$, the *Weil pairing relation* with value $c$ means that locally on $T$ the points $x$ and $y$ lift to elements of the level-$k$ theta group of $(A, \mathcal L)$ and the commutator of any pair of lifts equals the restriction of $c$. Each $c \in \mathbb C^\times$ defines a corresponding global unit on $\operatorname{Spec} \mathbb C$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTypeFn -->
**Definition 1 (CM type function).** Let $H$ be a host over $E$, let $p, q \in \mathbb N$, and let $\varphi = (\varphi_1,\dots,\varphi_g)$ be a finite list of embeddings $E \hookrightarrow \mathbb C$. Then $\varphi$ is a *$(p, q)$-type function* for $H$ if for every embedding $\tau: E \hookrightarrow \mathbb C$, the number of indices $i \in \{1,\dots,g\}$ with $\varphi_i = \tau$ equals $p$ when $\tau(r_H) = r_0$, and equals $q$ when $\tau(r_H) \ne r_0$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsPeriod -->
**Definition 2 (Period).** Let $D$ be an $H$-datum, let $\varphi = (\varphi_1,\dots,\varphi_g)$ be a finite list of embeddings $E \hookrightarrow \mathbb C$, and let $\varpi: V_D \to \mathbb C^g$ be an additive map. Then $\varpi$ is a *period* for $D$ and $\varphi$ if:
1. for every $a \in \mathcal O_E$, every $x \in V_D$, and every $i$, one has $\varpi(a \cdot x)_i = \varphi_i(a)\,\varpi(x)_i$;
2. $\varpi$ is injective;
3. the image of $\varpi$ is discrete in $\mathbb C^g$;
4. the real span of the image of $\varpi$ is all of $\mathbb C^g$;
5. there exists a Hermitian $g \times g$ matrix $Q$ such that $\operatorname{Re}\langle z, z \rangle_Q > 0$ for every nonzero $z \in \mathbb C^g$, and such that for all $x, y \in V_D$,
$$
\operatorname{Im}\langle \varpi(x), \varpi(y) \rangle_Q = B_D(x, y).
$$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolTo -->
**Definition 3 (Holomorphic map on a subset).** Let $V$ be a complex normed vector space, let $X$ be a scheme, let $B \subseteq V$, and let $y: V \to \operatorname{Hom}(\operatorname{Spec} \mathbb C, X)$ be a family of complex points of $X$. The family $y$ is *holomorphic on* $B$ if for every open set $U \subseteq X$ and every section $f \in \Gamma(X, U)$, the set
$$
B_U = \{b \in B : y(b) \text{ lands in } U\}
$$
is open in $V$, and the function $b \mapsto \operatorname{val}_{\mathbb C}(y(b), U, f)$ is complex differentiable on $B_U$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolPeriods -->
**Definition 4 (Holomorphic periods).** Let $D$ be an $H$-datum, let $\varphi = (\varphi_1,\dots,\varphi_g)$ be a finite list of embeddings $E \hookrightarrow \mathbb C$, let $B \subseteq \mathbb C^m$, and let $\varpi: \mathbb C^m \to \operatorname{Hom}(V_D, \mathbb C^g)$ be a family of additive maps. Then $\varpi$ is a *holomorphic family of periods* on $B$ if:
1. for every $b \in B$, the map $\varpi(b)$ is a period for $D$ and $\varphi$;
2. for every $x \in V_D$, the function $b \mapsto \varpi(b)(x)$ is complex differentiable on $B$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsDerivAt0 -->
**Definition 5 (Derivative at zero).** Let $g \in \mathbb N$, let $X$ be a scheme, let $e: \mathbb C^g \to \operatorname{Hom}(\operatorname{Spec} \mathbb C, X)$ be a family of complex points, let $w \in \mathbb C^g$, and let $v: \operatorname{Spec} \mathbb C[\varepsilon] \to X$ be a first-order jet. Then $v$ has *derivative $w$ at $0$ along $e$* if:
1. $v \circ \operatorname{Spec}(\varepsilon \mapsto 0) = e(0)$;
2. for every open set $U \subseteq X$ and every section $f \in \Gamma(X, U)$ such that $v$ lands in $U$, the $\varepsilon$-coefficient of the pullback $v^\#(f) \in \mathbb C[\varepsilon]$ equals the directional derivative at $0$ along $w$ of the function $z \mapsto \operatorname{val}_{\mathbb C}(e(z), U, f)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrame -->
**Definition 6 (Theta frame).** Let $g, m \in \mathbb N$, let $G \to S$ be a group scheme over a scheme $S$, and let $\mathcal R$ be a rigidified line bundle on $G$ with underlying line-bundle datum $\mathcal L$, index set $I$, open cover $\{U_i\}_{i \in I}$, transition units $g_{ii'}$, and rigidification generator $\{\mathrm{rig}_i\}_{i \in I}$ on $e_G^* \mathcal L$. Let $B \subseteq \mathbb C^m$, let $y: \mathbb C^m \to \operatorname{Hom}(\operatorname{Spec} \mathbb C, S)$ be a family of base points, let $e: \mathbb C^m \times \mathbb C^g \to \operatorname{Hom}(\operatorname{Spec} \mathbb C, G)$ be a family of points of $G$, and let $\Theta_{\mathrm{fr}}: \mathbb C^m \times \mathbb C^g \to \mathbb C$. Then $\Theta_{\mathrm{fr}}$ is a *theta frame* for these data if there exist functions $\Phi_i: \mathbb C^m \times \mathbb C^g \to \mathbb C$ ($i \in I$) such that:
1. each $\Phi_i$ is complex differentiable on $\{(b, z) \in B \times \mathbb C^g : e(b, z) \text{ lands in } U_i\}$;
2. $\Phi_i(b, z) \ne 0$ whenever $b \in B$ and $e(b, z)$ lands in $U_i$;
3. if $b \in B$ and $e(b, z)$ lands in $U_i \cap U_{i'}$, then
$$
\Phi_i(b, z) = \operatorname{val}_{\mathbb C}\!\bigl(e(b, z), U_i \cap U_{i'}, g_{ii'}\bigr)\,\Phi_{i'}(b, z);
$$
4. if $b \in B$ and $e(b, 0)$ lands in $U_i$, then
$$
\Phi_i(b, 0) = \operatorname{val}_{\mathbb C}\!\bigl(y(b), e_G^{-1}(U_i), \mathrm{rig}_i\bigr);
$$
5. for every $b \in B$ there exists a section $\sigma_b$ of $\pi_{1,b}^* \mathcal L$ on the fibre $G \times_{S, y(b)} \operatorname{Spec} \mathbb C$ (with projections $\pi_{1,b}$ to $G$ and $\pi_{2,b}$ to $\operatorname{Spec} \mathbb C$) such that for every $i \in I$, every $z \in \mathbb C^g$ with $e(b, z)$ landing in $U_i$, and every lift $x: \operatorname{Spec} \mathbb C \to G \times_{S, y(b)} \operatorname{Spec} \mathbb C$ satisfying $\pi_{1,b} \circ x = e(b, z)$ and $\pi_{2,b} \circ x = \operatorname{id}_{\operatorname{Spec} \mathbb C}$,
$$
\operatorname{val}_{\mathbb C}\!\bigl(x, \pi_{1,b}^{-1}(U_i), \sigma_{b,i}\bigr) = \Theta_{\mathrm{fr}}(b, z)\,\Phi_i(b, z).
$$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.FamilyUnif -->
**Definition 7 (Uniform family).** Let $D$ be an $H$-datum, let $\ell$ be an $H$-level, let $\mathcal M_o$ be a moduli object over $K_\ell$ (with scheme $X_o$, structural morphism $s_o$, universal object $\mathcal U_o$, group scheme $G_o$, rigidified line bundle $\mathcal R_o$, underlying line bundle $\mathcal L_o$, and level sections $\eta_{o,a}, \eta'_{o,a}$), let $\sigma: K_\ell \to \mathbb C$ be a ring homomorphism, let $g \in \mathbb N$, and let $\varphi = (\varphi_1,\dots,\varphi_g)$ be a finite list of embeddings $E \hookrightarrow \mathbb C$. A *uniform family* for $(D, \ell, \mathcal M_o, \sigma, g, \varphi)$ consists of the following data and properties:

1. A positive integer $n$ and $H$-datums $D_1,\dots,D_n$, each with $(p_{D_i}, q_{D_i}) = (p_D, q_D)$.
2. For each $i$, an $\mathcal O_E$-linear map $t_i: V_D \to V_{D_i}$ such that for every $a \in V_D$,
$$
t_i(a) \in M'_\ell V_{D_i} \quad\Longleftrightarrow\quad a \in M'_\ell V_D,
$$
and $V_{D_i} = t_i(V_D) + M'_\ell V_{D_i}$.
3. For each $i$ and each additive map $\varpi_i: V_{D_i} \to \mathbb C^g$, a complex point $u_i(\varpi_i): \operatorname{Spec} \mathbb C \to X_o$.
4. For each $i$, each additive map $\varpi_i: V_{D_i} \to \mathbb C^g$, and each $z \in \mathbb C^g$, a point $\operatorname{ex}_i(\varpi_i)(z): \operatorname{Spec} \mathbb C \to G_o$ lying over $u_i(\varpi_i)$.
5. Whenever $\varpi_i$ is a period for $D_i$ and $\varphi$, one has $s_o \circ u_i(\varpi_i) = \operatorname{Spec} \sigma$.
6. Whenever $\varpi_i$ is a period, $\operatorname{ex}_i(\varpi_i)(z + w) = \operatorname{ex}_i(\varpi_i)(z)\,\operatorname{ex}_i(\varpi_i)(w)$ in the group of points of $G_o$ over $u_i(\varpi_i)$.
7. Whenever $\varpi_i$ is a period, $\operatorname{ex}_i(\varpi_i)$ is surjective onto the points of $G_o$ over $u_i(\varpi_i)$.
8. Whenever $\varpi_i$ is a period, $\operatorname{ex}_i(\varpi_i)(z) = 1$ if and only if $z \in \varpi_i(V_{D_i})$.
9. Whenever $\varpi_i$ is a period, for every $a \in \mathcal O_E$ and $z \in \mathbb C^g$, setting $z'_k = \varphi_k(a) z_k$,
$$
\operatorname{ex}_i(\varpi_i)(z') = \operatorname{act}(a) \circ \operatorname{ex}_i(\varpi_i)(z).
$$
10. Whenever $\varpi_i$ is a period, for every positive integer $k$, every $a, b \in V_{D_i}$, and $c = \exp\!\bigl(-2\pi i\, B_{D_i}(a, b)/k\bigr) \in \mathbb C^\times$, the points $\operatorname{ex}_i(\varpi_i)(k^{-1}\varpi_i(a))$ and $\operatorname{ex}_i(\varpi_i)(k^{-1}\varpi_i(b))$ satisfy the level-$k$ Weil pairing relation for $(G_o, \mathcal L_o)$ with value $c$.
11. Whenever $\varpi_i$ is a period, for every $a \in \bar H(\mathfrak b_\ell) V_D$, letting $\tau_{u_i(\varpi_i)}$ denote the unique morphism from $\operatorname{Spec} \mathbb C$ (over $u_i(\varpi_i)$) to the terminal object $X_o$ in the over-category of $X_o$,
$$
\eta_{o,a} \circ \tau_{u_i(\varpi_i)} = \operatorname{ex}_i(\varpi_i)\bigl(M_\ell^{-1}\varpi_i(t_i(a))\bigr).
$$
12. Whenever $\varpi_i$ is a period, for every $a \in V_D$,
$$
\eta'_{o,a} \circ \tau_{u_i(\varpi_i)} = \operatorname{ex}_i(\varpi_i)\bigl(A_\ell^{-1}\varpi_i(t_i(a))\bigr).
$$
13. Every complex point $y: \operatorname{Spec} \mathbb C \to X_o$ with $s_o \circ y = \operatorname{Spec} \sigma$ has the form $y = u_i(\varpi_i)$ for some $i$ and some period $\varpi_i$ for $D_i$ and $\varphi$.
14. If $u_i(\varpi_i) = u_j(\varpi_j)$ for periods $\varpi_i$ and $\varpi_j$, then $i = j$.
15. For a fixed $i$ and periods $\varpi_i, \varpi'_i$ for $D_i$, one has $u_i(\varpi_i) = u_i(\varpi'_i)$ if and only if there exist an $\mathcal O_E$-linear automorphism $\gamma_i: V_{D_i} \xrightarrow{\sim} V_{D_i}$ and a $\mathbb C$-linear automorphism $h_i: \mathbb C^g \xrightarrow{\sim} \mathbb C^g$ such that:
    - $B_{D_i}(\gamma_i a, \gamma_i b) = B_{D_i}(a, b)$ for all $a, b \in V_{D_i}$;
    - $\gamma_i(a) - a \in M_\ell V_{D_i}$ for all $a \in \bar H(\mathfrak b_\ell) V_{D_i}$;
    - $\gamma_i(a) - a \in A_\ell V_{D_i}$ for all $a \in V_{D_i}$;
    - $\varpi'_i(\gamma_i a) = h_i(\varpi_i(a))$ for all $a \in V_{D_i}$.
16. For every $i$, every $m \in \mathbb N$, every open set $B \subseteq \mathbb C^m$, and every holomorphic family of periods $\mathbf P_i: B \to \operatorname{Hom}(V_{D_i}, \mathbb C^g)$, the map $b \mapsto u_i(\mathbf P_i(b))$ is holomorphic on $B$ and $(b, z) \mapsto \operatorname{ex}_i(\mathbf P_i(b))(z)$ is holomorphic on $B \times \mathbb C^g$.
17. For every $i$ and every period $\varpi_i$ for $D_i$, each $w \in \mathbb C^g$ determines a unique first-order jet $v$ at $\operatorname{ex}_i(\varpi_i)(0)$ over the first-order thickening of $u_i(\varpi_i)$ having derivative $w$ at $0$ along $z \mapsto \operatorname{ex}_i(\varpi_i)(z)$, and conversely every first-order jet reducing modulo $\varepsilon$ to $\operatorname{ex}_i(\varpi_i)(0)$ arises from a unique $w \in \mathbb C^g$.
18. For every $i$, every $m \in \mathbb N$, every open preconnected set $B \subseteq \mathbb C^m$, every holomorphic family of periods $\mathbf P_i$ on $B$, every $\mathbb Z$-linear isomorphism $\mathrm{bas}: \mathbb Z^g \oplus \mathbb Z^g \xrightarrow{\sim} V_{D_i}$, every sign $\delta \in \{\pm 1\}$, and every pair of matrix-valued functions $h, \tau: B \to M_g(\mathbb C)$ such that $B_{D_i}(\mathrm{bas}(a), \mathrm{bas}(b)) = \delta\,\omega_{\mathrm{std}}(a, b)$, $\operatorname{Im}\tau(b)$ is positive definite for all $b \in B$, and
$$
h(b)\mathbf P_i(b)(\mathrm{bas}(e_k^+)) = e_k,
\qquad
h(b)\mathbf P_i(b)(\mathrm{bas}(e_k^-)) = \tau(b) e_k
$$
for all $b \in B$ and $k \in \{1,\dots,g\}$, there exist half-integer vectors $c_1, c_2 \in \{0, 1/2\}^g$ such that $(b, z) \mapsto \Theta_{\tau(b), c_1, c_2}(h(b) z)$ is a theta frame for $B$, $b \mapsto u_i(\mathbf P_i(b))$, $(b, z) \mapsto \operatorname{ex}_i(\mathbf P_i(b))(z)$, and $\mathcal R_o$.
19. For every $m \in \mathbb N$, every open set $B \subseteq \mathbb C^m$, every holomorphic family $y: B \to \operatorname{Hom}(\operatorname{Spec} \mathbb C, X_o)$ satisfying $s_o \circ y(b) = \operatorname{Spec} \sigma$ for all $b \in B$, and every $b_0 \in B$, there exist an open subset $B' \subseteq B$ containing $b_0$, an index $i$, and a holomorphic family of periods $\mathbf P_i$ for $D_i$ on $B'$ such that $u_i(\mathbf P_i(b)) = y(b)$ for all $b \in B'$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.N1c -->
**Definition 8 (The $N1c$ proposition).** The statement-only proposition $N1c$ asserts the following. For every CM number field $E$, every host $H$ over $E$, every $H$-datum $D$, every $H$-level $\ell$, every moduli object $\mathcal M_o$ over $K_\ell$, every ring homomorphism $\sigma: K_\ell \to \mathbb C$, every $g \in \mathbb N$, and every list $\varphi = (\varphi_1,\dots,\varphi_g)$ of embeddings $E \hookrightarrow \mathbb C$, if
$$
1 \le p_D + q_D,
\qquad
\sigma(\rho_\ell) = r_0,
\qquad
\varphi \text{ is a } (p_D, q_D)\text{-type function for } H,
$$
then there exists a uniform family as in Definition 7 for $(D, \ell, \mathcal M_o, \sigma, g, \varphi)$.
