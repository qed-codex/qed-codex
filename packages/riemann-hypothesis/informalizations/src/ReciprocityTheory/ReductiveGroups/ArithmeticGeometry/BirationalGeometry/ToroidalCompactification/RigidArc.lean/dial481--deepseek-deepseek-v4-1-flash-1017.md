---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/RigidArc.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines the restriction of an arc datum along a ring homomorphism, formulates the agreement relation between two arc witnesses via an isomorphism of their underlying semiabelian group schemes over a formal power series base, and states the rigid-arc proposition. The final declaration, Definition 3, is a statement-only proposition with no proof supplied in this module. Throughout, morphism composition is written in standard order: $g \circ f$ means first $f$, then $g$.

Let $E$ be a CM number field with ring of integers $\mathcal O_E$. Fix a host datum $H$ (with chosen complex square root $\alpha_H \in \mathbb C$ of its discriminant integer), a datum $D$ over $H$, a level $\ell$ (with level integer $A_\ell$), a moduli object $X_{\mathrm{mod}}$ for $(D,\ell)$, and a coefficient object $c$ with coefficient field $F_c$. Set
\[
K_A(\ell) = \mathbb Q(\alpha_H, \zeta_{A_\ell}), \qquad \zeta_n = e^{2\pi i/n}.
\]
The coefficient object provides a field inclusion $K_A(\ell) \subseteq F_c$. Let $X_{\mathrm{o}}$ be the underlying moduli scheme of $X_{\mathrm{mod}}$ with structure morphism $s_{\mathrm{o}} : X_{\mathrm{o}} \to \operatorname{Spec} K_A(\ell)$, and let
\[
X_c = X_{\mathrm{o}} \times_{\operatorname{Spec} K_A(\ell)} \operatorname{Spec} F_c
\]
be its base change along $\operatorname{Spec} F_c \to \operatorname{Spec} K_A(\ell)$, with second projection $\pi_c : X_c \to \operatorname{Spec} F_c$. For a model $Y$ over a commutative ring $O$ with ring map $\beta : O \to F_c$, let $X_Y$ denote its underlying scheme, and let $j_Y : X_c \to X_Y$ be the composite of the open immersion $X_c \hookrightarrow X_Y \times_{\operatorname{Spec} O} \operatorname{Spec} F_c$ with the first projection to $X_Y$.

For a commutative ring $R$, write $\operatorname{Spec} R$ for its spectrum, and let $j_K(R) : \operatorname{Spec}(\operatorname{Frac} R) \to \operatorname{Spec} R$ be the morphism induced by localization. For a group scheme $G$ over $\operatorname{Spec} R$, let $e_G : \operatorname{Spec} R \to G$ denote its identity section. For an ideal $I \subset R$ and $n \ge 0$, let $G^{(n)}$ be the $n$-th infinitesimal thickening of $G$, i.e. its base change along $\operatorname{Spec}(R/I^{n+1}) \to \operatorname{Spec} R$, and let $\mathrm{fst}_{G,n} : G^{(n)} \to G$ be the canonical projection. For a morphism $f : \operatorname{Spec} A \to X$, an open subset $U \subseteq X$, and a section $s \in \Gamma(U, \mathcal O_X)$, write $\operatorname{eval}_A(f, U, s) \in A$ for the pullback of $s$ along $f$ when $f$ factors through $U$, and $0$ otherwise.

For a line-bundle datum $M$ on a scheme $S$, write $I(M)$ for its index set, $\{U_M(j)\}_{j \in I(M)}$ for its open cover, and $\operatorname{Sec}(M)$ for its family of local unit sections; a section $s \in \operatorname{Sec}(M)$ is a *generating section* if it satisfies the transition relations of $M$. For a morphism $f : S' \to S$, let $f^* M$ be the pullback line-bundle datum along $f$. For two line-bundle data $M$ and $M_0$ on the same scheme, let $M_0 \div M$ denote their quotient line-bundle datum (indexed by $I(M_0) \times I(M)$, with open cover $U_{M_0}(j_0) \cap U_M(j)$). A *line-bundle isomorphism* $w : M \to M_0$ is a section $w \in \operatorname{Sec}(M_0 \div M)$ that is a generating section; we write $w_{j_0,j}$ for its unit section on $U_{M_0}(j_0) \cap U_M(j)$. Given a finite family of morphisms $\mathrm{pt} = (\mathrm{pt}_k)_{k \in K}$ from a scheme $T$ to the base of $M$ and integer exponents $\varepsilon = (\varepsilon_k)_{k \in K}$, let $\operatorname{LC}(M; \mathrm{pt}, \varepsilon)$ denote the tensor-product line-bundle datum $\bigotimes_{k \in K} (\mathrm{pt}_k^* M)^{\otimes \varepsilon_k}$ on $T$. For a morphism $v : T' \to T$ and a section $g \in \operatorname{Sec}(\operatorname{LC}(M; \mathrm{pt}, \varepsilon))$, write $v^* g$ for the pulled-back section on $T'$. An isomorphism $w : M \to M_0$ sends a section $a \in \operatorname{Sec}(M)$ to a section $b \in \operatorname{Sec}(M_0)$ (written $w_* a = b$) if for every $(j_0, j) \in I(M_0) \times I(M)$, the restriction of $b$ at $j_0$ equals $w_{j_0,j}$ times the restriction of $a$ at $j$ on $U_{M_0}(j_0) \cap U_M(j)$. Given a morphism $\phi$ between bases, a line-bundle isomorphism $w : M \to \phi^* M_0$, a section $t \in \operatorname{Sec}(\operatorname{LC}(M; \mathrm{pt}, \varepsilon))$, and a section $t_0 \in \operatorname{Sec}(\operatorname{LC}(M_0; \mathrm{pt}_0, \varepsilon_0))$ over $\operatorname{Spec} A$, the *local coordinate relation* $\operatorname{CoordRel}(w, t, t_0)$ holds when $\phi \circ \mathrm{pt}_k = \mathrm{pt}_{0,k}$ for every $k$ and, for all index families $j, j_0$ such that every $\mathrm{pt}_k$ factors through the $(j_{0,k}, j_k)$-open of $(\phi^* M_0) \div M$, the evaluated section of $t$ at $j$ equals the product over $k$ of $\operatorname{eval}_A(\mathrm{pt}_k, w_{j_{0,k}, j_k})^{-\varepsilon_k}$ times the evaluated section of $t_0$ at $j_0$. Put $\varepsilon_{\mathrm{inv}} = (-1, 1, 1, -1) \in \mathbb Z^4$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn.restrict -->
**Definition 1 (Restriction of an arc datum).** Let $k$ be a commutative domain, let $b_F : F_c \to k$ be a ring homomorphism, and let $a$ be an arc datum over $k$ relative to the identity homomorphism $\operatorname{id}_{F_c} : F_c \to F_c$. For any commutative ring $O$ and ring homomorphism $\beta : O \to F_c$, the restriction $a|_\beta$ is the arc datum over $k$ relative to $b_F \circ \beta$. It is obtained from $a$ by keeping all components unchanged except the geometric compatibility component, which is replaced by
\[
\mathrm{geom}_{a|_\beta}(F, r, z, f) = \mathrm{geom}_a(F, \beta(r), \beta(z), f)
\]
for every field $F$, every $r, z \in O$, and every ring homomorphism $f : k \to F$ satisfying the same hypotheses as in the original arc datum. In particular, the coefficient map of $a|_\beta$ is $b_F \circ \beta : O \to k$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcWit.Agree -->
**Definition 2 (Agreement of arc witnesses).** Let $k$ be a field, let $b_F : F_c \to k$ be a ring homomorphism, and let $a$ be an arc datum over $k$ relative to $\operatorname{id}_{F_c}$. Let $O, O'$ be commutative rings and let $\beta : O \to F_c$, $\beta' : O' \to F_c$ be ring homomorphisms. Let $Y$ be a model over $O$ (for $\beta$) and $Y'$ a model over $O'$ (for $\beta'$). Let
\[
\chi : \operatorname{Spec} k[[z]] \to X_Y, \qquad \chi' : \operatorname{Spec} k[[z]] \to X_{Y'}
\]
be morphisms, where $z$ is the formal power series indeterminate and $C_k : k \to k[[z]]$ is the constant-series inclusion. Let $W$ be an arc witness for $(Y, a|_\beta, (z), C_k, z, \chi)$, and let $W'$ be an arc witness for $(Y', a|_{\beta'}, (z), C_k, z, \chi')$. Let $G_W$ and $G_{W'}$ be the semiabelian group schemes over $\operatorname{Spec} k[[z]]$ attached to $W$ and $W'$, and let $\psi : G_W \xrightarrow{\sim} G_{W'}$ be an isomorphism of schemes over $\operatorname{Spec} k[[z]]$.

Write $G_{Y,t}$, $G_{Y',t}$ for the semiabelian group schemes of the models $Y, Y'$; $G_{Y,\mathrm{oF}}$, $G_{Y',\mathrm{oF}}$ for their restrictions over the open locus $X_c$; and $G_{\mathrm{univ}}$ for the universal semiabelian group scheme over $X_{\mathrm{o}}$. Denote the accompanying group-scheme morphisms and structure maps by
\[
\mu_W : G_W \to G_{Y,t}, \qquad \mu_Y : G_{Y,\mathrm{oF}} \to G_{Y,t}, \qquad \mu_{Y'} : G_{Y',\mathrm{oF}} \to G_{Y',t},
\]
\[
\mu_{Y,0} : G_{Y,\mathrm{oF}} \to G_{\mathrm{univ}}, \qquad \mu_{Y',0} : G_{Y',\mathrm{oF}} \to G_{\mathrm{univ}},
\]
\[
h_{Y,\mathrm{oF}} : G_{Y,\mathrm{oF}} \to X_c, \qquad h_{Y',\mathrm{oF}} : G_{Y',\mathrm{oF}} \to X_c.
\]
For $x \in \mathcal O_E$, write $\mathrm{act}_W(x) : G_W \to G_W$ and $\mathrm{act}_{W'}(x) : G_{W'} \to G_{W'}$ for the $\mathcal O_E$-action endomorphisms of $W$ and $W'$.

From the arc datum $a$, write $D_0$ for its degeneration datum, $X_0$ for its character lattice, $A_0$ for the underlying abelian scheme of $D_0$, and $L_0$ for its line-bundle datum. From $W$, write $D_W$ for its degeneration predatum, $X_W$ for its character lattice, $A_W$ for the underlying abelian scheme of $D_W$, $L_W^{\mathrm{deg}}$ for the line-bundle datum on $A_W$, $L_W^{\mathrm{unif}}$ for the uniformization line-bundle datum on $G_W$, and $\mathrm{rig}_W$ for its rigidification along the identity section $e_W : \operatorname{Spec} k[[z]] \to G_W$. Write $\phi_W : A_W \to A_0$ for the comparison morphism on abelian schemes, $w_W : L_W^{\mathrm{deg}} \to \phi_W^* L_0$ for the accompanying line-bundle isomorphism, and $\lambda_W : X_0 \xrightarrow{\sim} X_W$ for the $\mathcal O_E$-linear lattice isomorphism. For each $n \ge 0$, write
\[
p_{W,n} : G_W^{(n)} \to A_W, \qquad w_{W,n} : \mathrm{fst}_{W,n}^* L_W^{\mathrm{unif}} \to p_{W,n}^* L_W^{\mathrm{deg}}
\]
for the $n$-th thickening projection and line-bundle comparison isomorphism of $W$, and for $y \in X_W$ write $\tau_{W,n}(y)$ for the associated $4$-point tensor-product section on $G_W^{(n)}$ with exponent vector $\varepsilon_{\mathrm{inv}}$. Let $\psi_n : G_W^{(n)} \to G_{W'}^{(n)}$ be the morphism induced by $\psi$ on $n$-th thickenings. Define the analogous data for $W'$.

We say that $W$ and $W'$ *agree via* $\psi$ if the following four conditions hold.

1. The morphism $\psi$ is a morphism of group schemes (preserves the group law).

2. For every $x \in \mathcal O_E$,
\[
\psi \circ \mathrm{act}_W(x) = \mathrm{act}_{W'}(x) \circ \psi.
\]

3. For every scheme $T$ and every triple of morphisms
\[
g : T \to G_W, \qquad g_1 : T \to G_{Y,\mathrm{oF}}, \qquad g_2 : T \to G_{Y',\mathrm{oF}},
\]
if
\[
\mu_W \circ g = \mu_Y \circ g_1, \qquad \mu_{Y,0} \circ g_1 = \mu_{Y',0} \circ g_2, \qquad h_{Y,\mathrm{oF}} \circ g_1 = h_{Y',\mathrm{oF}} \circ g_2,
\]
then
\[
\mu_{W'} \circ \psi \circ g = \mu_{Y'} \circ g_2.
\]

4. The isomorphism $\psi$ intertwines the identity sections, i.e.
\[
\psi \circ e_W = e_{W'},
\]
and there exists a line-bundle isomorphism $w_L : L_W^{\mathrm{unif}} \to \psi^* L_{W'}^{\mathrm{unif}}$ (that is, a generating section of $(\psi^* L_{W'}^{\mathrm{unif}}) \div L_W^{\mathrm{unif}}$) such that:

   (a) The pullback $e_W^* w_L : e_W^* L_W^{\mathrm{unif}} \to e_W^* (\psi^* L_{W'}^{\mathrm{unif}})$ carries the rigidification $\mathrm{rig}_W$ to the rigidification $\mathrm{rig}_{W'}$ transported via the identity $\psi \circ e_W = e_{W'}$.

   (b) For every $n \ge 0$, the following two thickening compatibilities hold:

       (i) On abelian schemes,
       \[
       \phi_W \circ p_{W,n} = \phi_{W'} \circ p_{W',n} \circ \psi_n.
       \]

       (ii) For every commutative local ring $A$ and every morphism $v : \operatorname{Spec} A \to G_W^{(n)}$:

       - For every $x \in X_0$, every $4$-tuple of points $\mathrm{pt}_0 = (\mathrm{pt}_{0,1}, \dots, \mathrm{pt}_{0,4})$ with $\mathrm{pt}_{0,r} : \operatorname{Spec} A \to A_0$, and every generating section $t_0 \in \operatorname{Sec}(\operatorname{LC}(L_0; \mathrm{pt}_0, \varepsilon_{\mathrm{inv}}))$, if
       \[
       \operatorname{CoordRel}\bigl(w_W,\ v^* \tau_{W,n}(\lambda_W(x)),\ t_0\bigr),
       \]
       then
       \[
       \operatorname{CoordRel}\bigl(w_{W'},\ (\psi_n \circ v)^* \tau_{W',n}(\lambda_{W'}(x)),\ t_0\bigr).
       \]

       - For all indices
   \[
   j_0 \in I(L_0), \quad j_M \in I(L_W^{\mathrm{deg}}), \quad j'_M \in I(L_{W'}^{\mathrm{deg}}), \quad j_L \in I(L_W^{\mathrm{unif}}), \quad j'_L \in I(L_{W'}^{\mathrm{unif}}),
   \]
   if the three morphisms factor through the corresponding quotient opens,
   \[
   \operatorname{im}(p_{W,n} \circ v) \subseteq U^{\div}_{0,W}(j_0, j_M),
   \]
   \[
   \operatorname{im}(p_{W',n} \circ \psi_n \circ v) \subseteq U^{\div}_{0,W'}(j_0, j'_M),
   \]
   \[
   \operatorname{im}(\mathrm{fst}_{W,n} \circ v) \subseteq U^{\div}_{W',W}(j'_L, j_L),
   \]
   where $U^{\div}_{0,W}(j_0, j_M)$ is the $(j_0, j_M)$-open of $(\phi_W^* L_0) \div L_W^{\mathrm{deg}}$ in $A_W$, $U^{\div}_{0,W'}(j_0, j'_M)$ is the $(j_0, j'_M)$-open of $(\phi_{W'}^* L_0) \div L_{W'}^{\mathrm{deg}}$ in $A_{W'}$, and $U^{\div}_{W',W}(j'_L, j_L)$ is the $(j'_L, j_L)$-open of $(\psi^* L_{W'}^{\mathrm{unif}}) \div L_W^{\mathrm{unif}}$ in $G_W$, then
   \[
   \begin{aligned}
   &\operatorname{eval}_A\bigl(p_{W,n} \circ v,\, (w_W)_{j_0,j_M}\bigr)\,
   \operatorname{eval}_A\bigl(v,\, (w_{W,n})_{j_M,j_L}\bigr) \\
   ={}&
   \operatorname{eval}_A\bigl(p_{W',n} \circ \psi_n \circ v,\, (w_{W'})_{j_0,j'_M}\bigr)\,
   \operatorname{eval}_A\bigl(\psi_n \circ v,\, (w_{W',n})_{j'_M,j'_L}\bigr) \\
   &\qquad\cdot
   \operatorname{eval}_A\bigl(\mathrm{fst}_{W,n} \circ v,\, (w_L)_{j'_L,j_L}\bigr),
   \end{aligned}
   \]
   where $(w_W)_{j_0,j_M}$, $(w_{W,n})_{j_M,j_L}$, $(w_{W'})_{j_0,j'_M}$, $(w_{W',n})_{j'_M,j'_L}$, and $(w_L)_{j'_L,j_L}$ denote the local unit sections of the corresponding line-bundle isomorphisms at the indicated index pairs.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.RigidArc -->
**Definition 3 (Rigid-arc property).** The *rigid-arc property* is the following statement-only proposition (no proof is supplied in this module). For every CM number field $E$, every host datum $H$, every datum $D$, every level $\ell$, every moduli object $X_{\mathrm{mod}}$, every coefficient object $c$, every field $k$, every ring homomorphism $b_F : F_c \to k$, every arc datum $a$ over $k$ relative to $\operatorname{id}_{F_c}$, every pair of commutative rings $O, O'$, every pair of ring homomorphisms
\[
\beta : O \to F_c, \qquad \beta' : O' \to F_c,
\]
every model $Y$ over $O$ and $Y'$ over $O'$, every pair of morphisms
\[
\chi : \operatorname{Spec} k[[z]] \to X_Y, \qquad \chi' : \operatorname{Spec} k[[z]] \to X_{Y'},
\]
and every pair of arc witnesses
\[
W \text{ for } (Y, a|_\beta, (z), C_k, z, \chi), \qquad W' \text{ for } (Y', a|_{\beta'}, (z), C_k, z, \chi'),
\]
the following holds. For all morphisms
\[
y, y' : \operatorname{Spec}\bigl(\operatorname{Frac}(k[[z]])\bigr) \longrightarrow X_c,
\]
if
\[
j_Y \circ y = \chi \circ j_K(k[[z]]), \qquad j_{Y'} \circ y' = \chi' \circ j_K(k[[z]]),
\]
and
\[
\pi_c \circ y = \operatorname{Spec}(b_F) \circ \operatorname{Spec}(C_k) \circ j_K(k[[z]]), \qquad
\pi_c \circ y' = \operatorname{Spec}(b_F) \circ \operatorname{Spec}(C_k) \circ j_K(k[[z]]),
\]
then $y = y'$ and there exists an isomorphism $\psi : G_W \xrightarrow{\sim} G_{W'}$ of the underlying schemes over $\operatorname{Spec} k[[z]]$ such that $W$ and $W'$ agree via $\psi$.
