---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/TwoWeightEqOneAddRoot.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is purely definitional: it contains no theorems or proofs. It sets up the data used in the toroidal compactification of a CM Shimura variety in the case where the host element $w_H$ satisfies $2w_H = 1 + r_H$. The central definitions are a CM host datum, a polarized $\mathcal O_E$-module datum with prescribed Hodge traces, level data, semiabelian group data with a rigid cubical line bundle, infinitesimal eigenvector and determinant conditions, base-ring data, Tate-isomorphism data, and compactified objects together with their morphisms. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

We use the following conventions and terminology.
- For a commutative ring $R$, $\operatorname{Spec} R$ denotes its affine scheme, with $\Gamma(\operatorname{Spec} R, \mathcal O) \cong R$ canonically; for a ring homomorphism $f : R \to R'$, $\operatorname{Spec}(f) : \operatorname{Spec} R' \to \operatorname{Spec} R$ denotes the induced scheme morphism.
- A *group scheme* over a base scheme $S$ is a group object in the category of schemes over $S$. An *action* of a commutative ring $O$ on a group scheme $G$ assigns to each $o \in O$ a group endomorphism $[o]$ of $G$ such that $[1] = \operatorname{id}_G$, $[o + o'] = [o][o']$ in the group law of $G$, and $[oo'] = [o'] \circ [o]$ (first $[o]$, then $[o']$).
- A *line-bundle datum* on a scheme $Y$ is a Čech datum consisting of an index set $I$, an open cover $\{U_i\}_{i \in I}$, and transition units $g_{ij} \in \mathcal O_Y(U_i \cap U_j)^\times$ satisfying $g_{ii} = 1$, $g_{ij} g_{ji} = 1$, and the cocycle relation $g_{ij} g_{jk} = g_{ik}$ on triple overlaps. A *generating section* of a line-bundle datum is a family of local units $s_i \in \mathcal O_Y(U_i)^\times$ satisfying $s_i = g_{ij} s_j$ on overlaps. Two line-bundle data $L, M$ are *isomorphic* ($L \simeq M$) if their quotient $M \div L$ admits a generating section. A *cubical line bundle* $\Theta_G(x_1, \dots, x_n; L)$ attached to morphisms $x_1, \dots, x_n : T \to G$ is the alternating tensor product of pullbacks of $L$ along all partial sums of the $x_i$.
- A *torus extension* of a group scheme $G$ over a field $K$ consists of a finitely generated free abelian group $X$, an abelian scheme $B$ over $\operatorname{Spec} K$, a flat, surjective, quasi-compact group homomorphism $q : G \to B$, and a group homomorphism $i : \mathbb T_X(\operatorname{Spec} K) \to G$ realizing the split torus as the kernel of $q$ (via a cartesian square). A group scheme $G \to S$ is *semiabelian* if it is commutative, smooth, separated, quasi-compact, geometrically connected, and every geometric fibre of $G$ admits a torus extension.
- A morphism $\varphi : G' \to G$ over $f : S' \to S$ is a *group pullback* if the resulting square is cartesian and $\varphi$ preserves multiplication of points. A cube map $m : G' \to G$ is *pull-cubical* from a cubical structure $c'$ on $G'$ to a cubical structure $c$ on $G$ if $m$ pulls back the rigidification and theta data of $c$ to those of $c'$ via a generating section of the quotient line-bundle datum.
- For an abelian scheme $A \to S$ and a line-bundle datum $L$ on $A$: $L$ is *relatively ample* if over every affine open $U \subseteq S$ there exist $N \ge 1$ and global sections $s_0, \dots, s_M$ of $L^{\otimes N}|_{A_U}$ whose nonvanishing loci cover $A_U$, are affine, and have coordinate rings generated over $\mathcal O_S(U)$ by the ratios $s_j / s_i$; $L$ has *trivial kernel* (principal polarization) if for every affine $S$-scheme $T$ and $T$-point $x : T \to A$, whenever the translation difference $t_x^* L \otimes L^{-1}$ is Zariski-locally trivial on $T$, $x$ equals the identity section; and the *Weil-pairing relation* $\operatorname{Weil}(A, L, k, x, y, c)$ holds for $k \in \mathbb Z$, $T$-points $x, y : T \to A$, and a global unit $c \in \Gamma(T, \mathcal O_T)^\times$ if Zariski-locally on $T$ both $x$ and $y$ lift to the theta group of $(A, L^{\otimes k})$ and the theta-group commutator of any such lifts equals $c$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host -->
**Definition 1 (CM host datum).** Let $E$ be a CM number field with ring of integers $\mathcal O_E$ and maximal real subfield $E^+$. A *host datum* $H$ for $E$ consists of a prime $d_H$ with $d_H \equiv 7 \pmod{16}$, elements $r_H, w_H \in \mathcal O_E$ such that
\[
r_H^2 = -d_H, \qquad 2w_H = 1 + r_H,
\]
a ring automorphism $\sigma_H$ of $\mathcal O_E$ whose induced map on $E$ is complex conjugation, the condition that $\mathcal O_E$ is unramified over $\mathcal O_{E^+}$, and a complex number $r_{H,\mathbb C} \in \mathbb C$ with
\[
r_{H,\mathbb C}^2 = -d_H.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum -->
**Definition 2 (Polarized CM module datum).** Fix a host datum $H$ for $E$. A *datum* $D$ for $H$ consists of a finitely generated projective $\mathcal O_E$-module $L_D$, a $\mathbb Z$-bilinear alternating form
\[
B_D : L_D \times L_D \to \mathbb Z
\]
such that $x \mapsto B_D(x, -)$ is a bijection $L_D \xrightarrow{\sim} \operatorname{Hom}_{\mathbb Z}(L_D, \mathbb Z)$, natural numbers $p_D, q_D$, and the existence of an $\mathbb R$-linear endomorphism $J_D$ of $V_D = \mathbb R \otimes_{\mathbb Z} L_D$, subject to the following conditions:
\[
\operatorname{rank}_{\mathcal O_E}(L_D) = p_D + q_D,
\]
and for all $c \in \mathcal O_E$ and $x, y \in L_D$,
\[
B_D(cx, y) = B_D(x, \sigma_H(c) y).
\]
Extending $B_D$ $\mathbb R$-bilinearly to $V_D$, the endomorphism $J_D$ satisfies
\[
J_D^2 = -1, \qquad B_D(J_D x, J_D y) = B_D(x, y),
\]
and $B_D(J_D x, x) > 0$ for every nonzero $x \in V_D$. Finally, for every $c \in \mathcal O_E$, every $\mathbb R$-linear endomorphism $U : V_D \to V_D$ satisfying $U(1 \otimes x) = 1 \otimes (cx)$, and every $t \in \mathbb C$ of the form
\[
t = \sum_{\substack{\tau : E \hookrightarrow \mathbb C \\ \tau(r_H) = r_{H,\mathbb C}}}
\bigl(p_D \tau(c) + q_D \overline{\tau(c)}\bigr),
\]
one has
\[
J_D U = U J_D, \qquad \operatorname{tr}(U) = 2\Re(t), \qquad \operatorname{tr}(J_D U) = -2\Im(t).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level -->
**Definition 3 (Level data).** Fix a host datum $H$. A *level* $\ell$ consists of a natural number $M_\ell$, an ideal $\mathfrak m_\ell \subset \mathcal O_E$, and a natural number $A_\ell$, such that $M_\ell \ge 3$, $M_\ell$ is odd, $A_\ell > 0$,
\[
\mathfrak m_\ell = \operatorname{span}_{\mathcal O_E}\{a \in \mathfrak m_\ell : a \in \mathbb Z[w_H]\},
\]
\[
\mathfrak m_\ell \, \sigma_H(\mathfrak m_\ell) = (M_\ell), \qquad \mathfrak m_\ell + \sigma_H(\mathfrak m_\ell) = \mathcal O_E.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.M' -->
**Definition 4 (Level modulus).** For a level $\ell$, the *level modulus* is $M'_\ell = \operatorname{lcm}(M_\ell, A_\ell)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.Dvd -->
**Definition 5 (Divisibility of levels).** For levels $\ell$ and $\ell_2$ of the same host datum, write $\ell \preceq \ell_2$ when
\[
M_\ell \mid M_{\ell_2}, \qquad \mathfrak m_{\ell_2} \subseteq \mathfrak m_\ell, \qquad A_\ell \mid A_{\ell_2}.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Level.GoodAt -->
**Definition 6 (Goodness at a natural number).** Let $\ell$ be a level and let $p \in \mathbb N$. The level $\ell$ is *good at $p$* when
\[
3 \le \frac{M_\ell}{p^{v_p(M_\ell)}},
\]
where $v_p(M_\ell)$ is the $p$-adic valuation (exponent of $p$ in the factorization) of $M_\ell$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SAB -->
**Definition 7 (Semiabelian scheme with rigid cubical line bundle).** Fix a host datum $H$ and a base scheme $S$. A *semiabelian (SAB) datum* $T$ over $S$ consists of a commutative semiabelian group scheme $G \to S$; an action $\mathrm{act}$ of $\mathcal O_E$ on $G$ (writing $[a] = \mathrm{act}(a)$); a rigid line-bundle datum $P = (L, r)$ on $G$ (a line-bundle datum $L$ together with a generating section $r$ of $e_G^* L$); a cubical structure $C$ on $(G, P)$; and a symmetry condition on $P$. In addition, for every $a \in \mathcal O_E$ there is a line-bundle isomorphism
\[
\Theta_G\bigl([a] \circ \operatorname{pr}_1,\, \operatorname{pr}_2;\, L\bigr)
\;\simeq\;
\Theta_G\bigl(\operatorname{pr}_1,\, [\sigma_H(a)] \circ \operatorname{pr}_2;\, L\bigr),
\]
where $\operatorname{pr}_1, \operatorname{pr}_2 : G \times_S G \to G$ are the two projections, together with a primitivity isomorphism
\[
L \;\simeq\; \Theta_G\bigl(\operatorname{id}_G,\, [w_H];\, L\bigr).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABMap -->
**Definition 8 (Maps of semiabelian data).** Let $T'$ be a semiabelian datum over $S'$ (with group scheme $G'$ and $\mathcal O_E$-action $[a]'$), let $T$ be a semiabelian datum over $S$ (with group scheme $G$ and $\mathcal O_E$-action $[a]$), and let $f : S' \to S$ be a morphism. A *morphism of semiabelian data* (SAB morphism) from $T'$ to $T$ over $f$ consists of a cube map between $G'$ and $G$ with underlying morphism $F : G' \to G$ such that:
- $F$ is a group pullback of $G$ along $f$;
- the base morphism of the cube map equals $f$;
- for every $a \in \mathcal O_E$, $F \circ [a]' = [a] \circ F$;
- the cube map is pull-cubical from the cubical structure of $T'$ to that of $T$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABMap.φ -->
**Definition 9 (Underlying morphism of a map of semiabelian data).** For an SAB morphism from $T'$ to $T$ over $f$, its *underlying morphism* is the scheme morphism $F : G' \to G$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.unitOn -->
**Definition 10 (Global unit on an affine scheme).** Let $R$ be a commutative ring and let $u \in R^\times$. Under the canonical isomorphism $\Gamma(\operatorname{Spec} R, \mathcal O) \cong R$, the element $u$ determines a global unit $\tilde u \in \Gamma(\operatorname{Spec} R, \mathcal O)^\times$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsPt -->
**Definition 11 (First-order infinitesimal point).** Let $k$ be a field and let $t : \operatorname{Spec} k \to S$ be a morphism. Write $k[\varepsilon]/(\varepsilon^2)$ for the ring of dual numbers over $k$. The *first-order infinitesimal point* over $t$ is the $S$-scheme
\[
\mathcal E_t = \operatorname{Spec}\bigl(k[\varepsilon]/(\varepsilon^2)\bigr) \longrightarrow S
\]
whose structure morphism is the composite $t \circ \operatorname{Spec}(k \hookrightarrow k[\varepsilon]/(\varepsilon^2))$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsScale -->
**Definition 12 (Scaling the nilpotent coordinate).** For $c \in k$, the *scaling endomorphism* $\mu_c : k[\varepsilon]/(\varepsilon^2) \to k[\varepsilon]/(\varepsilon^2)$ is the $k$-algebra endomorphism fixing $k$ and sending $\varepsilon \mapsto c\varepsilon$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieEigen -->
**Definition 13 (Infinitesimal eigenvector).** Let $O$ be a commutative ring, let $G$ be a group scheme over $S$ with an action $\mathrm{act}$ of $O$, let $t : \operatorname{Spec} k \to S$ be a field-valued point, let $\tau : O \to k$ be a ring homomorphism, and let $v : \mathcal E_t \to G$ be an $S$-morphism. We say that $v$ is an *infinitesimal eigenvector* for $\tau$ if its reduction modulo $\varepsilon$ is the identity section over $t$,
\[
v \circ \operatorname{red}_k = 1_t,
\]
where $\operatorname{red}_k : \operatorname{Spec} k \to \mathcal E_t$ is induced by $k[\varepsilon]/(\varepsilon^2) \to k$ ($\varepsilon \mapsto 0$), and for every $a \in O$,
\[
\mathrm{act}(a) \circ v = v \circ \operatorname{Spec}\bigl(\mu_{\tau(a)}\bigr).
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.LieMult -->
**Definition 14 (Multiplicity of an infinitesimal character).** In the setting of Definition 13, let $n \in \mathbb N$. The character $\tau$ has *multiplicity $n$* in the infinitesimal fibre if there exist infinitesimal eigenvectors $v_1, \dots, v_n : \mathcal E_t \to G$ for $\tau$ such that every infinitesimal eigenvector $w : \mathcal E_t \to G$ for $\tau$ admits a unique tuple $(c_1, \dots, c_n) \in k^n$ for which there exist $S$-morphisms $u_1, \dots, u_n : \mathcal E_t \to G$ whose underlying scheme morphisms satisfy
\[
u_i = v_i \circ \operatorname{Spec}(\mu_{c_i}) \qquad (i = 1, \dots, n)
\]
and whose group product is $w = u_1 \cdots u_n$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.DetCond -->
**Definition 15 (Determinant condition).** Let $D$ be a datum for $H$, let $G$ be a group scheme over $S$ with an action $\mathrm{act}$ of $\mathcal O_E$, let $t : \operatorname{Spec} k \to S$, and let $\rho \in k$. The *determinant condition* holds when, for every ring homomorphism $\tau : \mathcal O_E \to k$, the multiplicity of $\tau$ in the infinitesimal fibre is $p_D$ if $\tau(r_H) = \rho$, and is $q_D$ if $\tau(r_H) \ne \rho$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Base -->
**Definition 16 (Base ring data for a level).** Let $\ell$ be a level and let $B$ be a commutative ring. *Base data* $b = (\rho_b, \zeta_b)$ on $B$ consist of the condition that every positive integer is a unit in $B$, an element $\rho_b \in B$ with $\rho_b^2 = -d_H$ in $B$, and an element $\zeta_b \in B$ which is a primitive $A_\ell$-th root of unity.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIso -->
**Definition 17 (Tate module isomorphism data).** Let $D$ be a datum for $H$, let $k$ be a field, let $Q$ be a group with an action $\mathrm{act}_Q : \mathcal O_E \to Q \to Q$, and let $e$ be a family of relations $e(n, q, q', c)$ for $n \in \mathbb N$, $q, q' \in Q$, and $c \in k^\times$. *Tate-isomorphism data* $I = (\zeta_I, \operatorname{ev}_I)$ consist of:
- elements $\zeta_I(n) \in k^\times$ that are primitive $n$-th roots of unity for every $n > 0$, satisfying $\zeta_I(nm)^m = \zeta_I(n)$ for all $n, m > 0$;
- maps $\operatorname{ev}_I(n) : L_D \to Q$ such that
\[
\operatorname{ev}_I(n, a + b) = \operatorname{ev}_I(n, a) \operatorname{ev}_I(n, b), \qquad
\operatorname{ev}_I(n, ca) = \mathrm{act}_Q(c)\bigl(\operatorname{ev}_I(n, a)\bigr)
\]
for all $c \in \mathcal O_E$ and $a, b \in L_D$;
- kernel and surjectivity on $n$-torsion for all $n > 0$:
\[
\operatorname{ev}_I(n, a) = 1 \iff \exists b \in L_D,\ a = nb, \qquad
x^n = 1 \iff \exists a \in L_D,\ x = \operatorname{ev}_I(n, a);
\]
- tower compatibility $\operatorname{ev}_I(nm, a)^m = \operatorname{ev}_I(n, a)$ for all $n, m > 0$;
- pairing compatibility $e\bigl(n, \operatorname{ev}_I(n, a), \operatorname{ev}_I(n, b), \zeta_I(n)^{B_D(a, b)}\bigr)$ for all $n > 0$ and $a, b \in L_D$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Obj -->
**Definition 18 (Compactified object).** Fix a host datum $H$, a datum $D$ for $H$, a level $\ell$ for $H$, a commutative ring $B$, base data $b = (\rho_b, \zeta_b)$ on $B$, and a structure morphism $s : S \to \operatorname{Spec} B$. A *compactified object* $Y$ over $s$ consists of:
1. An SAB datum $T$ over $S$, with underlying group scheme $G \to S$ and line-bundle datum $L$, such that $G \to S$ is proper and $L$ is relatively ample with trivial kernel.
2. Group homomorphisms $\eta, \eta_A : L_D \to G(S)$ into the group of $S$-sections of $G$ such that $\eta(a) = 1$ for all $a \in \mathfrak m_\ell L_D$ and $\eta_A(A_\ell a) = 1$ for all $a \in L_D$.
3. For every algebraically closed field $k$, every geometric point $x : \operatorname{Spec} k \to S$, and every ring homomorphism $\beta : B \to k$ satisfying $s \circ x = \operatorname{Spec}(\beta)$:
   - the determinant condition holds for $(D, \mathrm{act}_T, x, \beta(\rho_b))$;
   - there exist Tate-isomorphism data $I = (\zeta_I, \operatorname{ev}_I)$ for the group $Q = G_x(k)$ of $S$-morphisms $\operatorname{Spec} k \to G$ over $x$, equipped with the $\mathcal O_E$-action $g \mapsto [a] \circ g$ and the Weil-pairing relation $e_Q(n, g, g', c) = \operatorname{Weil}(G, L, n, g, g', \tilde c)$, such that
   \[
   \zeta_I(A_\ell) = \beta(\zeta_b),
   \]
   \[
   \eta_A(a) \circ u_x = \operatorname{ev}_I(A_\ell, a) \qquad (\forall a \in L_D),
   \]
   \[
   \eta(a) \circ u_x = \operatorname{ev}_I(M_\ell, a) \qquad (\forall a \in \sigma_H(\mathfrak m_\ell) L_D),
   \]
   where $u_x : \operatorname{Spec} k \to S$ is the structure morphism $x$ viewed as the unique $S$-morphism to the terminal $S$-scheme.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ObjMap -->
**Definition 19 (Morphisms of compactified objects).** Let $Y'$ be a compactified object over $s' : S' \to \operatorname{Spec} B'$ (with base data $b'$), let $Y$ be a compactified object over $s : S \to \operatorname{Spec} B$ (with base data $b$), and let $f : S' \to S$ be a morphism. A *morphism of compactified objects* from $Y'$ to $Y$ over $f$ extends an SAB morphism from $T'$ to $T$ over $f$ (with underlying morphism $F : G' \to G$) and satisfies the section compatibilities
\[
F \circ \eta_{Y'}(a) = \eta_Y(a) \circ f, \qquad F \circ \eta_{A,Y'}(a) = \eta_{A,Y}(a) \circ f
\]
for every $a \in L_D$.
