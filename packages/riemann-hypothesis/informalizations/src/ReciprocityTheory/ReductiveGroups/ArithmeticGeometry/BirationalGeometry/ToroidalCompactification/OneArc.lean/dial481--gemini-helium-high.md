---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/OneArc.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the *one-arc transfer principle* for formal power-series arcs in integral toroidal models of unitary PEL Shimura varieties, conditionally on four unproved hypotheses: composition of semiabelian maps, cancellation of semiabelian maps, openness/propagation of the abelian locus from a single field-valued point, and properness of projective morphisms over affine schemes. Starting from four elementary scheme-theoretic utilities—functoriality of $\operatorname{Spec}$, valuative existence for proper morphisms, valuative uniqueness for separated morphisms, and pullback invariance of the abelian locus—together with two compatibility lemmas for models and dominance maps, the main theorem transports a formal arc $\chi:\operatorname{Sp}(k[[u]])\to\underline{Y}$ equipped with a PEL uniformisation witness from one model $Y$ to another model $Y'$ dominated by a common model $Y_0$, preserving the generic point, the abelian locus, the semiabelian scheme and its uniformisation data, and the compatibility with the generic-fibre group-scheme morphism.

The four conditions $(\mathrm{SC})$, $(\mathrm{SX})$, $(\mathrm{AL}_1)$, and $(\mathrm{PP})$ stated below are not proved here and are taken as explicit hypotheses by the theorems that need them. We write standard mathematical composition $g\circ f$ for applying $f$ first and then $g$.

## Background and Notation

### Schemes, Spectra, Group Schemes, and the Abelian Locus

For a commutative ring $R$, write $\operatorname{Sp}(R):=\operatorname{Spec}(R)$ for its affine scheme. For a ring homomorphism $\alpha:R\to R'$, write $\operatorname{Sp}(\alpha):=\operatorname{Spec}(\alpha):\operatorname{Sp}(R')\to\operatorname{Sp}(R)$ for the induced morphism of schemes. If $R$ is an integral domain, denote its fraction field by $\operatorname{Frac}(R)$ and the canonical morphism induced by the inclusion $R\hookrightarrow\operatorname{Frac}(R)$ by
\[
j_K(R):\operatorname{Sp}(\operatorname{Frac}(R))\longrightarrow\operatorname{Sp}(R).
\]
For any scheme $S$, denote a morphism of schemes with target $S$ (an object of the slice category $\mathbf{Over}(S)$) by a calligraphic letter such as $\mathcal{G}$, writing $|\mathcal{G}|$ for its total scheme and $p_{\mathcal{G}}:|\mathcal{G}|\to S$ for its structural morphism. Given a fibre product $X_1\times_S X_2$, denote the first and second projections by $\operatorname{pr}_1:X_1\times_S X_2\to X_1$ and $\operatorname{pr}_2:X_1\times_S X_2\to X_2$. For a point $z_0$ of a scheme $S'$, write $\kappa(z_0)$ for the residue field of $S'$ at $z_0$, $\operatorname{can}_{z_0}:\operatorname{Sp}(\kappa(z_0))\to S'$ for the canonical morphism (whose set-theoretic image is $\{z_0\}$), and $\overline{\kappa(z_0)}$ for an algebraic closure of $\kappa(z_0)$.

For a commutative ring $R$ and an integer $N\ge 0$, write $\mathbb{P}^N_R:=\operatorname{Proj}(R[Z_0,\ldots,Z_N])$ for projective $N$-space over $\operatorname{Sp}(R)$, equipped with its structural morphism $\mathbb{P}^N_R\to\operatorname{Sp}(R)$ (factored through $\operatorname{Spec}$ of the degree-$0$ homogeneous part). A morphism $s:X\to\operatorname{Sp}(R)$ is **projective over $\operatorname{Sp}(R)$** if there exist $N\ge 0$ and a closed immersion $\iota_P:X\hookrightarrow\mathbb{P}^N_R$ over $\operatorname{Sp}(R)$. A morphism $s:X\to\operatorname{Sp}(R)$ is **quasi-projective over $\operatorname{Sp}(R)$** if there exist $N\ge 0$ and a quasi-compact immersion $\iota_P:X\hookrightarrow\mathbb{P}^N_R$ over $\operatorname{Sp}(R)$. A scheme $X$ is **normal** if the stalk $\mathcal{O}_{X,z_1}$ is an integrally closed integral domain for every $z_1\in X$.

A commutative group scheme $\mathcal{G}$ over $S$ is an **abelian scheme** if $p_{\mathcal{G}}$ is smooth, proper, and geometrically connected. A group scheme $\mathcal{G}$ over $S$ is **semiabelian** if it is commutative, $p_{\mathcal{G}}$ is smooth, separated, quasi-compact, and geometrically connected, and for every algebraically closed field $\Omega$ and morphism $\operatorname{Sp}(\Omega)\to S$, the fibre $\mathcal{G}\times_S\operatorname{Sp}(\Omega)$ sits in a short exact sequence (with kernel square Cartesian)
\[
1 \longrightarrow T_{\Omega}(\Gamma) \longrightarrow \mathcal{G}\times_S\operatorname{Sp}(\Omega) \longrightarrow \mathcal{B} \longrightarrow 1,
\]
where $\Gamma$ is a finite free abelian group, $T_{\Omega}(\Gamma)$ is the corresponding split torus over $\operatorname{Sp}(\Omega)$, $\mathcal{B}$ is an abelian scheme over $\operatorname{Sp}(\Omega)$, and the quotient morphism is a flat, surjective, quasi-compact homomorphism of group schemes.

For *any* morphism $\mathcal{G}$ over $S$ (not necessarily equipped with a group structure), its **abelian locus** is the subset
\[
\operatorname{ab}(\mathcal{G})
:=
\bigl\{z_0\in S : \text{for every algebraically closed field } K \text{ and } v:\operatorname{Sp}(K)\to S \text{ with } z_0\in\operatorname{im}(v),\;
\operatorname{pr}_2:|\mathcal{G}|\times_S\operatorname{Sp}(K)\to\operatorname{Sp}(K)\text{ is proper}\bigr\}.
\]
For a commutative ring $R_0$ acting on a group scheme $\mathcal{G}$ over $S$ by endomorphisms (a ring-homomorphism action: $\operatorname{act}(1)=\mathrm{id}$, $\operatorname{act}(r_1 r_2)=\operatorname{act}(r_2)\circ\operatorname{act}(r_1)$, and $\operatorname{act}(r_1+r_2)=\operatorname{act}(r_1)\cdot\operatorname{act}(r_2)$ in the group law on $\mathcal{G}$), we call this an **$R_0$-action** on $\mathcal{G}$. A **group-scheme pullback** of $\mathcal{G}$ (over $S$) along $h:S'\to S$ is a group scheme $\mathcal{G}'$ over $S'$ together with a morphism $\Phi:|\mathcal{G}'|\to|\mathcal{G}|$ such that the square $(|\mathcal{G}'|,|\mathcal{G}|,S',S)$ formed by $(\Phi,p_{\mathcal{G}'},p_{\mathcal{G}},h)$ is Cartesian and $\Phi$ preserves multiplication of $T$-valued points over $S'$ (for any $T$ over $S'$ and $x_1,x_2:T\to\mathcal{G}'$, whenever $x_1^0,x_2^0$ over $S$ satisfy $x_i^0=\Phi\circ x_i$ as scheme morphisms, one has $x_1^0\cdot x_2^0=\Phi\circ(x_1\cdot x_2)$).

### Line Bundles, Rigidifications, and Cubical Structures

A **line bundle datum** $L=(\iota_L,\{U_i\}_{i\in\iota_L},\{g_{i,j}\})$ on a scheme $X$ consists of an index set $\iota_L$, an open family $\{U_i\}$, and transition units $g_{i,j}\in\Gamma(X,U_i\cap U_j)^\times$. It is a genuine line bundle if $\bigcup_i U_i=X$, $g_{i,i}|_{U_i}=1$, and $g_{i,j}g_{j,k}=g_{i,k}$ on triple intersections. A **generator** (trivialisation) of $L$ is a family $s_i\in\Gamma(X,U_i)^\times$; it is compatible (`IsGen`) if $s_i|_{U_i\cap U_j}=g_{i,j}\,s_j|_{U_i\cap U_j}$. A **section** of $L$ is a family $s_i\in\Gamma(X,U_i)$ satisfying the same transition rule. Given two line bundle data $M,L$ on $X$, their quotient $M\otimes L^{-1}$ has index set $\iota_M\times\iota_L$, opens $U^M_i\cap U^L_j$, and transition units $g^M_{i,i'}(g^L_{j,j'})^{-1}$; a line bundle **isomorphism** $w:L\xrightarrow{\sim} M$ is a generator of $M\otimes L^{-1}$, and it is a genuine isomorphism (`IsGen`) if it satisfies the transition compatibility. Given a finite family of morphisms $\phi_i:Y\to X$ and integer exponents $\varepsilon_i\in\mathbb{Z}$ ($i\in I$), the linear combination $\bigotimes_{i\in I}\phi_i^* L^{\otimes\varepsilon_i}$ is the line bundle datum on $Y$ with index set $I\to\iota_L$, opens $W(\phi,j):=\bigcap_{i\in I}\phi_i^{-1}(U_{j(i)})$, and transition units $\prod_{i\in I}(\phi_i^* g_{j(i),j'(i)})^{\varepsilon_i}$. The pullback $f^*L$ is the special case $I=\{\ast\}$, $\phi_\ast=f$, $\varepsilon_\ast=1$. Two generators of possibly different linear combinations (with families $(\phi_i)_{i\in I}$ and $(\phi'_{i'})_{i'\in I'}$) **correspond** (`Corr`) if for all index tuples $j:I\to\iota_L$ and $j':I'\to\iota_L$ such that $j$ is coherent ($\phi_{i_1}=\phi_{i_2}\implies j(i_1)=j(i_2)$ for all $i_1,i_2\in I$), $j'$ is coherent ($\phi'_{i'_1}=\phi'_{i'_2}\implies j'(i'_1)=j'(i'_2)$ for all $i'_1,i'_2\in I'$), and $(j,j')$ satisfies cross-tuple coherence ($\phi_i=\phi'_{i'}\implies j(i)=j'(i')$ for all $i\in I$ and $i'\in I'$), the restrictions of the two generators agree on the overlap $W(\phi,j)\cap W(\phi',j')$.

For a commutative group scheme $\mathcal{G}$ over $S$ with identity section $e_{\mathcal{G}}:S\to|\mathcal{G}|$, a **rigidified line bundle** on $\mathcal{G}$ is a line bundle datum $L$ on $|\mathcal{G}|$ that is a genuine line bundle together with a compatible trivialisation $\operatorname{rig}$ of $e_{\mathcal{G}}^*L$. It is **symmetric** if there exists a genuine isomorphism $L\xrightarrow{\sim}[-1]^*L$ sending $\operatorname{rig}$ to the pulled-back rigidification along $e_{\mathcal{G}}$. Given $L$ and the three projections $\pi_1,\pi_2,\pi_3$ from $\mathcal{G}^3=\mathcal{G}\times_S\mathcal{G}\times_S\mathcal{G}$, the **theorem-of-the-cube bundle** $\Theta(L)$ is the linear combination over all subsets $I\subseteq\{1,2,3\}$ of the partial-sum morphisms $\sum_{i\in I}\pi_i$ with exponents $(-1)^{3-|I|}$. More generally, for any object $T$ over $S$ (with structural morphism $p_T:|T|\to S$) and morphisms $f_1,f_2:T\to\mathcal{G}$ over $S$ (with sum $f_1+f_2$ in the group law of $\mathcal{G}$), the **$2$-variable Mumford/biextension bundle** $\Lambda_2(\mathcal{G},L;f_1,f_2)$ on $|T|$ is the linear combination over all subsets $I\subseteq\{1,2\}$ of the underlying morphisms of the partial sums $\sum_{i\in I}f_i$ (with the empty sum equal to $e_{\mathcal{G}}\circ p_T$) with exponents $(-1)^{2-|I|}$, i.e.,
\[
\Lambda_2(\mathcal{G},L;f_1,f_2)
:= (f_1+f_2)^*L \otimes f_1^*L^{-1} \otimes f_2^*L^{-1} \otimes (e_{\mathcal{G}}\circ p_T)^*L.
\]
A **cubical structure** on $(\mathcal{G},L)$ is a compatible trivialisation of $\Theta(L)$ that is trivial on all three coordinate faces (where one factor is $0$), symmetric under swapping the first two or last two factors, and satisfies the standard $4$-variable cocycle identity. A **cube map** from $\mathcal{G}'$ (over $S'$) to $\mathcal{G}$ (over $S$) consists of morphisms $F:|\mathcal{G}'|\to|\mathcal{G}|$, $F_3:|\mathcal{G}'^3|\to|\mathcal{G}^3|$, and $e:S'\to S$ commuting with the identity sections and with all partial sums $\sum_{i\in I}\pi_i$. It is a **cubical pullback** if there is a genuine isomorphism $L'\xrightarrow{\sim} F^*L$ inducing the pulled-back rigidification and pulling back the cubical trivialisation.

### PEL Data, Levels, Moduli, Semiabelian Data, and Models

Fix the following ambient arithmetic data:

- A CM number field $E$ with ring of integers $\mathcal{O}_E$ and maximal real subfield $E^+$ (ring of integers $\mathcal{O}_{E^+}$).
- A **host datum** $H$ for $E$, consisting of a prime $d_H\equiv 7\pmod{16}$, an element $\mathfrak{r}_H\in\mathcal{O}_E$ with $\mathfrak{r}_H^2=-d_H$, an element $w_0\in\mathcal{O}_E$ with $2w_0=1+\mathfrak{r}_H$, a ring automorphism $\operatorname{bar}_H:\mathcal{O}_E\xrightarrow{\sim}\mathcal{O}_E$ inducing complex conjugation on $E$, the assumption that $\mathcal{O}_E$ is unramified over $\mathcal{O}_{E^+}$, and a complex square root $\rho_0\in\mathbb{C}$ with $\rho_0^2=-d_H$. This equips $\mathcal{O}_E$ with a star-ring structure given by $\operatorname{bar}_H$.
- A **PEL datum** $D$ for $H$, consisting of a finitely generated projective $\mathcal{O}_E$-module $\Lambda$, a unimodular alternating $\mathbb{Z}$-bilinear form $\Psi_D:\Lambda\times\Lambda\to\mathbb{Z}$ satisfying $\Psi_D(\alpha\lambda_1,\lambda_2)=\Psi_D(\lambda_1,\operatorname{bar}_H(\alpha)\lambda_2)$ for all $\alpha\in\mathcal{O}_E$, non-negative integers $p_D,q_D$ with $\operatorname{rank}_{\mathcal{O}_E}(\Lambda)=p_D+q_D$, and a real linear operator $J:\mathbb{R}\otimes_{\mathbb{Z}}\Lambda\to\mathbb{R}\otimes_{\mathbb{Z}}\Lambda$ satisfying $J^2=-\mathrm{id}$, preserving the base-changed form $\Psi_{D,\mathbb{R}}$ (i.e., $\Psi_{D,\mathbb{R}}(J(v_1),J(v_2))=\Psi_{D,\mathbb{R}}(v_1,v_2)$ for all $v_1,v_2$), positive definite ($\Psi_{D,\mathbb{R}}(J(v_1),v_1)>0$ for all $v_1\neq 0$), and such that for every $\alpha\in\mathcal{O}_E$, every $\mathbb{R}$-linear endomorphism $A:\mathbb{R}\otimes_{\mathbb{Z}}\Lambda\to\mathbb{R}\otimes_{\mathbb{Z}}\Lambda$ satisfying $A(1\otimes\lambda)=1\otimes(\alpha\lambda)$ for all $\lambda\in\Lambda$, and $\varsigma\in\mathbb{C}$ given by
  \[
  \varsigma = \sum_{\substack{\tau:E\hookrightarrow\mathbb{C}\\ \tau(\mathfrak{r}_H)=\rho_0}}\bigl(p_D\,\tau(\alpha)+q_D\,\overline{\tau(\alpha)}\bigr),
  \]
  one has $J\circ A=A\circ J$, $\operatorname{tr}_{\mathbb{R}}(A)=2\operatorname{Re}(\varsigma)$, and $\operatorname{tr}_{\mathbb{R}}(J\circ A)=-2\operatorname{Im}(\varsigma)$.
- A **level datum** $l$ for $H$, consisting of an odd integer $M\ge 3$, an ideal $\mathfrak{M}_b\subseteq\mathcal{O}_E$ generated by elements of $\mathfrak{M}_b\cap\mathbb{Z}[w_0]$ such that $\mathfrak{M}_b\cdot\operatorname{bar}_H(\mathfrak{M}_b)=(M)$ and $\mathfrak{M}_b+\operatorname{bar}_H(\mathfrak{M}_b)=\mathcal{O}_E$, and an integer $A_l>0$. Set $M':=\operatorname{lcm}(M,A_l)$. For any integer $N\ge 1$, put $\zeta_N:=\exp(2\pi i/N)\in\mathbb{C}$, and define the reflex/level base field $K_A(l):=\mathbb{Q}(\rho_0,\zeta_{A_l})\subseteq\mathbb{C}$.

A **semiabelian PEL datum** $t$ for $H$ over a scheme $S$ consists of a semiabelian group scheme $\mathcal{G}_t$ over $S$, an $\mathcal{O}_E$-action $\operatorname{act}_t$ on $\mathcal{G}_t$, a symmetric rigidified line bundle $L_t$ on $\mathcal{G}_t$ with a cubical structure, an adjointness condition asserting that for every $\alpha\in\mathcal{O}_E$ there exists a genuine line bundle isomorphism on $|\mathcal{G}_t\times_S\mathcal{G}_t|$
\[
\Lambda_2\bigl(\mathcal{G}_t,L_t;\operatorname{act}_t(\alpha)\circ\operatorname{pr}_1,\operatorname{pr}_2\bigr)
\xrightarrow{\;\sim\;}
\Lambda_2\bigl(\mathcal{G}_t,L_t;\operatorname{pr}_1,\operatorname{act}_t(\operatorname{bar}_H(\alpha))\circ\operatorname{pr}_2\bigr),
\]
and a primitivity condition asserting that there exists a genuine line bundle isomorphism on $|\mathcal{G}_t|$
\[
L_t \xrightarrow{\;\sim\;} \Lambda_2\bigl(\mathcal{G}_t,L_t;\mathrm{id}_{\mathcal{G}_t},\operatorname{act}_t(w_0)\bigr)
\]
(whose constant factor is $(e_{\mathcal{G}_t}\circ p_{\mathcal{G}_t})^*L_t$). A **morphism of semiabelian PEL data** $m:t'\to t$ over $h:S'\to S$ consists of a cube map $\operatorname{cm}_m$ from $\mathcal{G}_{t'}$ to $\mathcal{G}_t$ with base map $h$ and underlying scheme morphism $\varphi_m:|\mathcal{G}_{t'}|\to|\mathcal{G}_t|$, such that $(\mathcal{G}_{t'},\mathcal{G}_t,h,\varphi_m)$ is a group-scheme pullback, $\varphi_m$ intertwines the $\mathcal{O}_E$-actions, and $\operatorname{cm}_m$ is a cubical pullback.

A **level-$l$ PEL object** $o$ over a morphism $S\to\operatorname{Sp}(B)$ (for a base ring $B$ with all positive integers invertible, a square root $\rho$ of $-d_H$, and a primitive $A_l$-th root of unity $\zeta$) consists of a proper semiabelian (hence abelian) PEL datum $t_o$ over $S$ whose line bundle is relatively ample and satisfies the kernel-triviality condition for Mumford's theta group (no non-trivial translation leaves the bundle invariant), together with additive level maps $\eta_o,\eta_{A,o}:\Lambda\to\mathcal{G}_o(S)$ with $\eta_o$ vanishing on $\mathfrak{M}_b\Lambda$ and $\eta_{A,o}$ vanishing on $A_l\Lambda$, satisfying the Lie-algebra determinant condition $(p_D,q_D)$ and admitting compatible Tate-style torsion/Weil-pairing isomorphisms on every geometric point $\operatorname{Sp}(K)\to S$ (mapping $\eta_{A,o}$ to level $A_l$ and $\eta_o|_{\operatorname{bar}_H(\mathfrak{M}_b)\Lambda}$ to level $M$). A **morphism of PEL objects** $m_0:o'\to o$ over $h:S'\to S$ is a morphism of semiabelian PEL data $t_{o'}\to t_o$ over $h$ intertwining $\eta$ and $\eta_A$.

A **moduli datum** $X_o$ for $(D,l)$ consists of a scheme $\underline{X_o}$, a quasi-projective smooth morphism $s_{X_o}:\underline{X_o}\to\operatorname{Sp}(K_A(l))$ of relative dimension $(\frac{1}{2}[E:\mathbb{Q}])p_D q_D$, and a universal PEL object $\mathcal{U}_o$ over $s_{X_o}$ representing level-$l$ PEL objects on reduced schemes and unramified on dual-number points. A **coefficient datum** $c$ for $l$ is a finite extension $F_c$ of $\mathbb{Q}$ inside $\mathbb{C}$ containing $K_A(l)$, all images $\tau(E)$ for embeddings $\tau:E\hookrightarrow\mathbb{C}$, and $\zeta_{M'}$; denote the inclusion by $\iota_c:K_A(l)\hookrightarrow F_c$. Put
\[
X_o^{\mathrm{F}}(c):=\underline{X_o}\times_{\operatorname{Sp}(K_A(l))}\operatorname{Sp}(F_c).
\]

Let $O$ be a commutative ring and $\beta:O\to F_c$ a ring homomorphism. A **model** $Y$ of $X_o$ over $(c,\beta)$ consists of:
- a normal scheme $\underline{Y}$ with a projective flat morphism $s_Y:\underline{Y}\to\operatorname{Sp}(O)$;
- a dense open immersion $j_{Q,Y}:X_o^{\mathrm{F}}(c)\hookrightarrow\underline{Y}\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)$ over $\operatorname{Sp}(F_c)$ (i.e., $\operatorname{pr}_2\circ j_{Q,Y}=\operatorname{pr}_2:X_o^{\mathrm{F}}(c)\to\operatorname{Sp}(F_c)$), whose composite with the first projection we write as
\[
j_Y:=\operatorname{pr}_1\circ j_{Q,Y}:X_o^{\mathrm{F}}(c)\longrightarrow\underline{Y};
\]
- a semiabelian PEL datum $t_Y$ over $\underline{Y}$ (with group scheme $\mathcal{G}_Y$);
- a PEL object $o_Y$ over $s_{X_o}\circ\operatorname{pr}_1:X_o^{\mathrm{F}}(c)\to\operatorname{Sp}(K_A(l))$ (with semiabelian datum $t_{o_Y}$, group scheme $\mathcal{G}_{o_Y}$, and level maps $\eta^Y,\eta_A^Y$);
- a morphism of PEL objects $m_{0,Y}:o_Y\to\mathcal{U}_o$ over $\operatorname{pr}_1:X_o^{\mathrm{F}}(c)\to\underline{X_o}$ (with underlying group-scheme morphism $\varphi_{0,Y}:|\mathcal{G}_{o_Y}|\to|\mathcal{G}_{\mathcal{U}_o}|$);
- a morphism of semiabelian PEL data $m_Y:t_{o_Y}\to t_Y$ over $j_Y$ (with underlying group-scheme morphism $\varphi_Y:|\mathcal{G}_{o_Y}|\to|\mathcal{G}_Y|$);
- the generic-locus condition $\operatorname{pr}_1^{-1}(\operatorname{ab}(\mathcal{G}_Y))=\operatorname{im}(j_{Q,Y})$ in $\underline{Y}\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)$.

Given models $Y_0$ over $(c,\beta_0:O_0\to F_c)$ and $Y$ over $(c,\beta:O\to F_c)$ and a ring homomorphism $b:O_0\to O$, write $P_b:=\underline{Y_0}\times_{\operatorname{Sp}(O_0)}\operatorname{Sp}(O)$. We say **$Y_0$ dominates $Y$ along $b$** if there exist a morphism $f:P_b\to\underline{Y}$, a semiabelian PEL datum $t_1$ over $P_b$, and morphisms of semiabelian PEL data $m_1:t_1\to t_{Y_0}$ over $\operatorname{pr}_1:P_b\to\underline{Y_0}$ and $m_2:t_1\to t_Y$ over $f:P_b\to\underline{Y}$ such that:
1. $s_Y\circ f=\operatorname{pr}_2:P_b\to\operatorname{Sp}(O)$;
2. for every morphism $a_F:X_o^{\mathrm{F}}(c)\to P_b$ with $\operatorname{pr}_1\circ a_F=j_{Y_0}$, one has $f\circ a_F=j_Y$;
3. for every scheme $T$ and morphisms $g:T\to|\mathcal{G}_{t_1}|$, $g_1:T\to|\mathcal{G}_{o_{Y_0}}|$, and $g_2:T\to|\mathcal{G}_{o_Y}|$, if $\varphi_{m_1}\circ g=\varphi_{Y_0}\circ g_1$, $\varphi_{0,Y_0}\circ g_1=\varphi_{0,Y}\circ g_2$, and $p_{\mathcal{G}_{o_{Y_0}}}\circ g_1=p_{\mathcal{G}_{o_Y}}\circ g_2$, then $\varphi_{m_2}\circ g=\varphi_Y\circ g_2$.

### Degeneration Data, Arc Inputs, and Arc Witnesses

Over an integral domain $R$, a **degeneration pre-datum** $D_0$ consists of a polarised abelian scheme $P_{D_0}$ over $\operatorname{Sp}(R)$ (with abelian scheme $A_{D_0}$ and relatively ample symmetric rigidified line bundle $L_{D_0}$ satisfying Mumford's kernel-triviality condition and carrying a cubical structure), a finite free abelian group $X_{D_0}$, a homomorphism $c_{D_0}:X_{D_0}\to A_{D_0}(\operatorname{Sp}(R))$, and compatible trivialisations $\psi_{D_0}(\chi)$ of the generic-fibre line bundles $(c_{D_0}(\chi)_K)^*L_{D_0}^{-1}$. A **degeneration datum** over $(R,I)$ (for an ideal $I\subseteq R$) adds evenness of $\psi_{D_0}$, bimultiplicativity of the induced period pairing $\tau_{D_0}$, positivity ($\psi_{D_0}(\chi)$ extends to $I$ for $\chi\ne 0$), and $I$-adic convergence ($\psi_{D_0}(\chi)$ extends to $I^\nu$ for all but finitely many $\chi$, for every $\nu\in\mathbb{N}$).

Given a field $F$ containing $\operatorname{Frac}(R)$, a **torsion point** $q\in\operatorname{QkPt}(D_0,F,N)$ of order $N\in\mathbb{N}$ consists of a character $\lambda\in X_{D_0}$ and a tuple $g_{\mathrm{t}}$ (a point $b_{g_{\mathrm{t}}}\in A_{D_0}(\operatorname{Sp}(F))$ together with trivialisations of certain translated line bundles) such that $N\cdot g_{\mathrm{t}}$ equals the period image $\iota(\lambda)$. For fields $F$ and $F'$ equipped with algebra structures over $\operatorname{Frac}(R)$ and a ring homomorphism $\alpha:F\to F'$ (not assumed to be a $\operatorname{Frac}(R)$-algebra homomorphism), the relation `QkExt` between $q\in\operatorname{QkPt}(D_0,F,N)$ (with tuple $g_{\mathrm{t}}$) and $q'\in\operatorname{QkPt}(D_0,F',N)$ (with tuple $g'_{\mathrm{t}}$) asserts that $q'$ and $q$ have the same character in $X_{D_0}$, that $b_{g'_{\mathrm{t}}}=b_{g_{\mathrm{t}}}\circ\operatorname{Sp}(\alpha)$ as underlying scheme morphisms $\operatorname{Sp}(F')\to|A_{D_0}|$, and that for every character in $X_{D_0}$ the trivialisations of $g'_{\mathrm{t}}$ correspond (`Corr`) to the pullbacks along $\operatorname{Sp}(\alpha)$ of those of $g_{\mathrm{t}}$. A **PEL uniformisation** $P$ of a semiabelian datum $t$ over $(\operatorname{Sp}(R),I)$ consists of a degeneration datum $D_P$ with $\mathcal{O}_E$-action, a polarised abelian scheme $A_P$ over $\operatorname{Sp}(\operatorname{Frac}(R))$ with $\mathcal{O}_E$-action, a Mumford uniformisation $U_P$ giving in particular a group-scheme isomorphism $\operatorname{gen}_P:\mathcal{G}_t\times_{\operatorname{Sp}(R)}\operatorname{Sp}(\operatorname{Frac}(R))\xrightarrow{\sim} A_P$ over $\operatorname{Sp}(\operatorname{Frac}(R))$ (whose pullback projections we denote by $\operatorname{pr}_1^{\mathrm{gen}}$ and $\operatorname{pr}_2^{\mathrm{gen}}$) and compatible line-bundle/extension data on infinitesimal thickenings $\operatorname{Sp}(R/I^{\nu+1})$, with $U_P$'s line bundle matching $L_t$, $\mathcal{O}_E$-linearity, and a trace-form twist compatibility with $w_0$. It yields a predicate $P.\operatorname{ToA}(F,N,q,\xi)$ relating a torsion point $q\in\operatorname{QkPt}(D_P,F,N)$ to a morphism $\xi:\operatorname{Sp}(F)\to|A_P|$ over $\operatorname{Sp}(\operatorname{Frac}(R))$.

An **arc input datum** $a_{\mathrm{in}}$ over $(D,l,\beta:O\to F_c,O',b:O\to O')$ (with $O'$ an integral domain) provides a degeneration pre-datum $D_0$ over $O'$ with $\mathcal{O}_E$-action, non-trivial character lattice, evenness, bimultiplicativity, unitness of $\psi_{D_0}$, twist compatibility with $w_0$, a positive definite $\operatorname{bar}_H$-adjoint symmetric $\mathbb{Z}$-bilinear form $\operatorname{be}:X_{D_0}\times X_{D_0}\to\mathbb{Z}$ divisible by $2M'$, level maps $\eta:\Lambda\to\operatorname{QkPt}(D_0,\operatorname{Frac}(O'),M)$ and $\eta_A:\Lambda\to\operatorname{QkPt}(D_0,\operatorname{Frac}(O'),A_l)$, and a geometric Tate-isomorphism condition over algebraically closed extensions of $\operatorname{Frac}(O')$. When $\beta=\mathrm{id}_{F_c}$ and $b=b_F:F_c\to k$, its **restriction** $a_{\mathrm{in}}|_{\beta}$ along any $\beta:O\to F_c$ is the arc input datum over $(D,l,\beta,k,b_F\circ\beta)$ with the exact same $D_0$, $\mathcal{O}_E$-action, $\operatorname{be}$, $\eta$, and $\eta_A$, and with the geometric condition evaluated at $(\beta(r),\beta(z))$.

For a model $Y$ over $(c,\beta)$, an arc input $a$ over $(D,l,\beta,O',b)$, an integral domain $R$ with ideal $I\subseteq R$, a ring homomorphism $\rho:O'\to R$, an element $u_0\in R$, and a morphism $\chi:\operatorname{Sp}(R)\to\underline{Y}$, an **arc witness** $W$ consists of:
- a semiabelian PEL datum $t_W$ over $\operatorname{Sp}(R)$ and a morphism of semiabelian PEL data $m_W:t_W\to t_Y$ over $\chi$;
- a PEL uniformisation $P_W$ of $t_W$ for the ideal $I$;
- a morphism $\varphi_W:|A_{D_{P_W}}|\to|A_{a.D_0}|$ together with a proof $h_{e,W}$ of the identity $\varphi_W\circ e_{A_{D_{P_W}}}=e_{A_{a.D_0}}\circ\operatorname{Sp}(\rho)$ (and similarly $h_{e,W'}$ for another witness $W'$);
- a line-bundle isomorphism $w_W:L_{D_{P_W}}\xrightarrow{\sim}\varphi_W^* L_{a.D_0}$ and an $\mathcal{O}_E$-linear isomorphism $e_W:X_{a.D_0}\xrightarrow{\sim} X_{D_{P_W}}$;
- a six-part specification (`spec`):
  - `(s1)` $(A_{D_{P_W}},A_{a.D_0},\operatorname{Sp}(\rho),\varphi_W)$ is a group-scheme pullback;
  - `(s2)` $w_W$ is a genuine isomorphism;
  - `(s3)` the induced isomorphism on rigidification bundles maps the rigidification of $D_{P_W}$ to the pullback of the rigidification of $a.D_0$;
  - `(s4)` $\varphi_W$ intertwines the $\mathcal{O}_E$-actions on the abelian parts;
  - `(s5)` $\varphi_W$ carries $c_{D_{P_W}}(e_W(\lambda))$ to $c_{a.D_0}(\lambda)\circ\operatorname{Sp}(\rho)$ for all $\lambda\in X_{a.D_0}$;
  - `(s6)` for every algebraically closed field $F$ equipped with algebra structures over $\operatorname{Frac}(R)$ and $\operatorname{Frac}(O')$ agreeing on $O'$ via $\rho$, and setting $u_F$ to the image of $u_0$ in $F$: (a) for every $\lambda\in X_{a.D_0}$, the base-changed generators $\psi_{D_{P_W}}(e_W(\lambda))$ and $\psi_{a.D_0}(\lambda)$ are related via $w_W$ with scaling factor $u_F^{a.\operatorname{be}(\lambda,\lambda)/2}$ (integer division, exact since $2M'\mid\operatorname{be}$); and (b) for every $y_F:\operatorname{Sp}(F)\to X_o^{\mathrm{F}}(c)$ with $j_Y\circ y_F=\chi\circ j_K(R)\circ j_{FK}(F)$, every $N\in\mathbb{N}$, $p_0\in\operatorname{QkPt}(a.D_0,\operatorname{Frac}(O'),N)$, and section $\sigma$ of $\mathcal{G}_{o_Y}$ over $X_o^{\mathrm{F}}(c)$ such that either
    - $N=A_l$ and there exists $\lambda\in\Lambda$ with $p_0\asymp a.\eta_A(\lambda)$ and $\sigma=\eta_A^Y(\lambda)$, or
    - $N=M$ and there exists $\lambda\in\operatorname{bar}_H(\mathfrak{M}_b)\Lambda$ with $p_0\asymp a.\eta(\lambda)$ and $\sigma=\eta^Y(\lambda)$,
    and for all $q_0\in\operatorname{QkPt}(a.D_0,F,N)$, $q\in\operatorname{QkPt}(D_{P_W},F,N)$, and $\xi:\operatorname{Sp}(F)\to|A_{P_W}|$ over $\operatorname{Sp}(\operatorname{Frac}(R))$ such that $q_0$ extends $p_0$, $q$ has character $e_W(\lambda_{q_0})$, the generators of $q$ and $q_0$ are related via $w_W$ with factors $u_F^{a.\operatorname{be}(\lambda_{q_0},\lambda')/N}$ (integer division in $\mathbb{Z}$), and
    \[
    \varphi_{m_W}\circ\operatorname{pr}_1^{\mathrm{gen}}\circ\operatorname{gen}_{P_W}^{-1}\circ\xi = \varphi_Y\circ\sigma\circ y_F,
    \]
    one has $P_W.\operatorname{ToA}(F,N,q,\xi)$.

Here $\asymp$ denotes heterogeneous equality (`HEq`), used when two terms have propositionally equal types (such as terms depending on $t_W$ and $t_{W'}$ when $t_{W'}=t_W$). For a field $k$, denote the formal power-series ring in an indeterminate $u$ by $k[[u]]$, the constant-series ring homomorphism by $\mathrm{C}_k:k\to k[[u]]$, the ideal $(u)\subseteq k[[u]]$, and the fraction field by $K_u:=\operatorname{Frac}(k[[u]])$. Write $j_K:=j_K(k[[u]]):\operatorname{Sp}(K_u)\to\operatorname{Sp}(k[[u]])$ and $j_{FK}:\operatorname{Sp}(F)\to\operatorname{Sp}(K_u)$ for the morphism induced by an algebra structure $K_u\to F$.

### The Four Assumed Conditions and the Target Statement

The following four hypotheses and the target statement are stated below (the first four are assumed without proof here; the target statement is proved in Theorem 7):

- **Condition $(\mathrm{SC})$ (`SABCompSt`).** For all $E,H,S,S',S''$, semiabelian PEL data $t,t',t''$ over $S,S',S''$, morphisms $h_1:S'\to S$ and $h_2:S''\to S'$, and morphisms of semiabelian PEL data $m:t'\to t$ over $h_1$ and $m':t''\to t'$ over $h_2$, there exists a morphism of semiabelian PEL data $n:t''\to t$ over $h_1\circ h_2$ with $\varphi_n=\varphi_m\circ\varphi_{m'}$.
- **Condition $(\mathrm{SX})$ (`SABCancelSt`).** For all $E,H,S,S',S''$, $t,t',t''$, $h_1:S'\to S$, $h_2:S''\to S'$, and morphisms of semiabelian PEL data $m:t'\to t$ over $h_1$ and $n:t''\to t$ over $h_1\circ h_2$, there exists a morphism of semiabelian PEL data $m':t''\to t'$ over $h_2$ with $\varphi_n=\varphi_m\circ\varphi_{m'}$.
- **Condition $(\mathrm{AL}_1)$ (`AbLocusOneSt`).** For every scheme $S$, every semiabelian group scheme $\mathcal{G}$ over $S$, every field $K$, and every morphism $v:\operatorname{Sp}(K)\to S$, if $\operatorname{pr}_2:|\mathcal{G}|\times_S\operatorname{Sp}(K)\to\operatorname{Sp}(K)$ is proper, then $\operatorname{im}(v)\subseteq\operatorname{ab}(\mathcal{G})$.
- **Condition $(\mathrm{PP})$ (`ProjProperSt`).** For every commutative ring $R$, every scheme $X$, and every morphism $s:X\to\operatorname{Sp}(R)$, if $s$ is projective over $\operatorname{Sp}(R)$, then $s$ is proper.
- **One-arc transfer statement (`OneArcSt`).** For all $E,H,D,l,X_o,c$, every field $k$, ring homomorphism $b_F:F_c\to k$, arc input datum $a_{\mathrm{in}}$ over $(D,l,\mathrm{id}_{F_c},k,b_F)$, commutative rings $O_0,O,O'$, ring homomorphisms $\beta_0:O_0\to F_c$, $\beta:O\to F_c$, $\beta':O'\to F_c$, $b:O_0\to O$, $b':O_0\to O'$, and models $Y_0,Y,Y'$ over $(c,\beta_0),(c,\beta),(c,\beta')$ satisfying $\beta\circ b=\beta_0$, $\beta'\circ b'=\beta_0$, $\operatorname{Sp}(\beta')$ is a monomorphism, $Y_0$ dominates $Y$ along $b$, and $Y_0$ dominates $Y'$ along $b'$, and for every $\chi:\operatorname{Sp}(k[[u]])\to\underline{Y}$, every arc witness $W$ for $(Y,a_{\mathrm{in}}|_{\beta},(u),\mathrm{C}_k,u,\chi)$, and every $y:\operatorname{Sp}(K_u)\to X_o^{\mathrm{F}}(c)$ satisfying
  \[
  s_Y\circ\chi=\operatorname{Sp}(b_F\circ\beta)\circ\operatorname{Sp}(\mathrm{C}_k),\qquad
  j_Y\circ y=\chi\circ j_K,\qquad
  \operatorname{pr}_2\circ y=\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k)\circ j_K,
  \]
  there exist $\chi':\operatorname{Sp}(k[[u]])\to\underline{Y'}$ and an arc witness $W'$ for $(Y',a_{\mathrm{in}}|_{\beta'},(u),\mathrm{C}_k,u,\chi')$ such that:
  1. $s_{Y'}\circ\chi'=\operatorname{Sp}(b_F\circ\beta')\circ\operatorname{Sp}(\mathrm{C}_k)$ and $j_{Y'}\circ y=\chi'\circ j_K$;
  2. $\chi'(z_1)\in\operatorname{ab}(\mathcal{G}_{Y'})\iff\chi(z_1)\in\operatorname{ab}(\mathcal{G}_Y)$ for all $z_1\in\operatorname{Sp}(k[[u]])$;
  3. $t_{W'}=t_W$, $P_{W'}\asymp P_W$, $\varphi_{W'}\asymp\varphi_W$, $w_{W'}\asymp w_W$, and $e_{W'}\asymp e_W$;
  4. for every scheme $T$ and morphisms $g:T\to|\mathcal{G}_{t_W}|$, $g':T\to|\mathcal{G}_{t_{W'}}|$, $g_1:T\to|\mathcal{G}_{o_Y}|$, $g_2:T\to|\mathcal{G}_{o_{Y'}}|$, and $\tau:T\to\operatorname{Sp}(K_u)$, if $g'\asymp g$, $p_{\mathcal{G}_{t_W}}\circ g=j_K\circ\tau$, $p_{\mathcal{G}_{o_Y}}\circ g_1=y\circ\tau$, $\varphi_{m_W}\circ g=\varphi_Y\circ g_1$, $\varphi_{0,Y}\circ g_1=\varphi_{0,Y'}\circ g_2$, and $p_{\mathcal{G}_{o_Y}}\circ g_1=p_{\mathcal{G}_{o_{Y'}}}\circ g_2$, then $\varphi_{m_{W'}}\circ g'=\varphi_{Y'}\circ g_2$.

---

## Results and Proofs

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.spMap_comp -->
**Lemma 1 (Functoriality of spectrum maps).** Let $A_1,A_2,A_3$ be commutative rings, and let $\alpha_1:A_1\to A_2$ and $\alpha_2:A_2\to A_3$ be ring homomorphisms. Then
\[
\operatorname{Sp}(\alpha_2\circ\alpha_1)=\operatorname{Sp}(\alpha_1)\circ\operatorname{Sp}(\alpha_2)
\]
as morphisms $\operatorname{Sp}(A_3)\to\operatorname{Sp}(A_1)$.

*Proof.* The prime-spectrum construction $\operatorname{Spec}:\mathbf{CRing}\to\mathbf{Sch}$ is a contravariant functor (equivalently, a covariant functor $\mathbf{CRing}^{\mathrm{op}}\to\mathbf{Sch}$), so it sends the composite $\alpha_2\circ\alpha_1$ to the reversed composite $\operatorname{Sp}(\alpha_1)\circ\operatorname{Sp}(\alpha_2)$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_exists -->
**Lemma 2 (Valuative existence for proper morphisms).** Let $R$ be a commutative integral domain that is a valuation ring, let $X$ and $S$ be schemes, and let $s:X\to S$ be a proper morphism. Suppose $y:\operatorname{Sp}(\operatorname{Frac}(R))\to X$ and $r:\operatorname{Sp}(R)\to S$ satisfy $s\circ y=r\circ j_K(R)$. Then there exists a morphism $x:\operatorname{Sp}(R)\to X$ such that
\[
x\circ j_K(R)=y \qquad\text{and}\qquad s\circ x=r.
\]

*Proof.* Because $s$ is proper, it is universally closed. By the valuative criterion for universal closedness, a morphism is universally closed if and only if it is quasi-compact and satisfies the valuative existence lifting property for all valuation domains and their fraction fields. Applying this existence property to the commutative square formed by $j_K(R):\operatorname{Sp}(\operatorname{Frac}(R))\to\operatorname{Sp}(R)$, $s:X\to S$, $y$, and $r$ yields a diagonal lift $x:\operatorname{Sp}(R)\to X$ satisfying $x\circ j_K(R)=y$ and $s\circ x=r$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.val_unique -->
**Lemma 3 (Valuative uniqueness for separated morphisms).** Let $R$ be a commutative integral domain that is a valuation ring, let $X$ and $S$ be schemes, and let $s:X\to S$ be a separated morphism. If $x,x':\operatorname{Sp}(R)\to X$ satisfy $x\circ j_K(R)=x'\circ j_K(R)$ and $s\circ x=s\circ x'$, then $x=x'$.

*Proof.* By the valuative criterion for separatedness, a morphism is separated if and only if it is quasi-separated and satisfies the valuative uniqueness lifting property (any commutative square from $j_K(R)$ to $s$ has at most one diagonal lift). Consider the commutative square with top map $x\circ j_K(R):\operatorname{Sp}(\operatorname{Frac}(R))\to X$, left map $j_K(R)$, right map $s$, and bottom map $s\circ x:\operatorname{Sp}(R)\to S$. Both $x$ and $x'$ are diagonal lifts of this square—for $x'$ this follows directly from the hypotheses $x'\circ j_K(R)=x\circ j_K(R)$ and $s\circ x'=s\circ x$. By uniqueness of lifts, $x=x'$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.abLocus_pullback -->
**Proposition 4 (Pullback invariance of the abelian locus).** Assume Condition $(\mathrm{AL}_1)$. Let $S,S'$ be schemes, let $\mathcal{G}$ be a semiabelian group scheme over $S$, and let $\mathcal{G}'$ be any morphism over $S'$ (no group structure on $\mathcal{G}'$ is assumed). Suppose $h:S'\to S$ and $\Phi:|\mathcal{G}'|\to|\mathcal{G}|$ form a Cartesian square
\[
\begin{array}{ccc}
|\mathcal{G}'| & \xrightarrow{\;\Phi\;} & |\mathcal{G}| \\
\scriptstyle{p_{\mathcal{G}'}}\downarrow\phantom{\scriptstyle{p_{\mathcal{G}'}}} & & \phantom{\scriptstyle{p_{\mathcal{G}}}}\downarrow\scriptstyle{p_{\mathcal{G}}} \\
S' & \xrightarrow[\;h\;]{} & S.
\end{array}
\]
Then for every point $z_0\in S'$,
\[
h(z_0)\in\operatorname{ab}(\mathcal{G}) \iff z_0\in\operatorname{ab}(\mathcal{G}').
\]

*Proof.* We first observe that for every field $K$ and every morphism $v:\operatorname{Sp}(K)\to S'$, the projection $\operatorname{pr}_2':|\mathcal{G}'|\times_{S'}\operatorname{Sp}(K)\to\operatorname{Sp}(K)$ is proper if and only if the projection $\operatorname{pr}_2:|\mathcal{G}|\times_S\operatorname{Sp}(K)\to\operatorname{Sp}(K)$ (for the pullback of $p_{\mathcal{G}}$ along $h\circ v$) is proper. Indeed, pasting the Cartesian square defining $|\mathcal{G}'|\times_{S'}\operatorname{Sp}(K)$ horizontally with the given Cartesian square shows that $|\mathcal{G}'|\times_{S'}\operatorname{Sp}(K)$ is also a pullback of $p_{\mathcal{G}}$ along $h\circ v$. By uniqueness of pullbacks, there is an isomorphism $\theta:|\mathcal{G}'|\times_{S'}\operatorname{Sp}(K)\xrightarrow{\sim}|\mathcal{G}|\times_S\operatorname{Sp}(K)$ with $\operatorname{pr}_2'=\operatorname{pr}_2\circ\theta$. Since isomorphisms are proper and properness is stable under composition, properness of $\operatorname{pr}_2$ implies properness of $\operatorname{pr}_2'=\operatorname{pr}_2\circ\theta$, and properness of $\operatorname{pr}_2'$ implies properness of $\operatorname{pr}_2=\operatorname{pr}_2'\circ\theta^{-1}$.

($\Rightarrow$) Assume $h(z_0)\in\operatorname{ab}(\mathcal{G})$. Let $K$ be an algebraically closed field and $v:\operatorname{Sp}(K)\to S'$ a morphism with $z_0\in\operatorname{im}(v)$, say $v(q_1)=z_0$. Then $(h\circ v)(q_1)=h(z_0)$, so $h(z_0)\in\operatorname{im}(h\circ v)$. By definition of $\operatorname{ab}(\mathcal{G})$, the projection $|\mathcal{G}|\times_S\operatorname{Sp}(K)\to\operatorname{Sp}(K)$ is proper; by the equivalence above, $|\mathcal{G}'|\times_{S'}\operatorname{Sp}(K)\to\operatorname{Sp}(K)$ is proper. Hence $z_0\in\operatorname{ab}(\mathcal{G}')$.

($\Leftarrow$) Assume $z_0\in\operatorname{ab}(\mathcal{G}')$. Form the residue field $\kappa(z_0)$ and an algebraic closure $\overline{\kappa(z_0)}$, and define
\[
v_0:=\operatorname{can}_{z_0}\circ\operatorname{Sp}\bigl(\kappa(z_0)\hookrightarrow\overline{\kappa(z_0)}\bigr):\operatorname{Sp}(\overline{\kappa(z_0)})\longrightarrow S'.
\]
Let $q_2$ be the unique closed point of $\operatorname{Sp}(\overline{\kappa(z_0)})$. Its image under $v_0$ lies in $\operatorname{im}(\operatorname{can}_{z_0})=\{z_0\}$, so $v_0(q_2)=z_0$ and hence $z_0\in\operatorname{im}(v_0)$. By assumption, $|\mathcal{G}'|\times_{S'}\operatorname{Sp}(\overline{\kappa(z_0)})\to\operatorname{Sp}(\overline{\kappa(z_0)})$ is proper. By the equivalence above, $|\mathcal{G}|\times_S\operatorname{Sp}(\overline{\kappa(z_0)})\to\operatorname{Sp}(\overline{\kappa(z_0)})$ is proper. Applying Condition $(\mathrm{AL}_1)$ to $(S,\mathcal{G},\overline{\kappa(z_0)},h\circ v_0)$ yields $\operatorname{im}(h\circ v_0)\subseteq\operatorname{ab}(\mathcal{G})$. Since $h(z_0)=(h\circ v_0)(q_2)\in\operatorname{im}(h\circ v_0)$, we obtain $h(z_0)\in\operatorname{ab}(\mathcal{G})$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.j_s -->
**Lemma 5 (Structure morphism on the generic fibre of a model).** For any $E,H,D,l,X_o,c$, any commutative ring $O$ and ring homomorphism $\beta:O\to F_c$, and any model $Y$ of $X_o$ over $(c,\beta)$,
\[
s_Y\circ j_Y = \operatorname{Sp}(\beta)\circ\operatorname{pr}_2 : X_o^{\mathrm{F}}(c)\longrightarrow\operatorname{Sp}(O),
\]
where $\operatorname{pr}_2:X_o^{\mathrm{F}}(c)=\underline{X_o}\times_{\operatorname{Sp}(K_A(l))}\operatorname{Sp}(F_c)\to\operatorname{Sp}(F_c)$ is the second projection.

*Proof.* By definition $j_Y=\operatorname{pr}_1\circ j_{Q,Y}$, where $\operatorname{pr}_1:\underline{Y}\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)\to\underline{Y}$. Using commutativity of the fibre-product square for $\underline{Y}\times_{\operatorname{Sp}(O)}\operatorname{Sp}(F_c)$ and the model axiom $\operatorname{pr}_2\circ j_{Q,Y}=\operatorname{pr}_2$, we compute
\[
s_Y\circ j_Y = s_Y\circ\operatorname{pr}_1\circ j_{Q,Y} = \operatorname{Sp}(\beta)\circ\operatorname{pr}_2\circ j_{Q,Y} = \operatorname{Sp}(\beta)\circ\operatorname{pr}_2. \qquad\square
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.dom_iff -->
**Lemma 6 (Equivalence of compatibility conditions for dominating models).** Fix $E,H,D,l,X_o,c$, commutative rings $O_0,O$, ring homomorphisms $\beta_0:O_0\to F_c$, $\beta:O\to F_c$, and $b:O_0\to O$, and models $Y_0$ over $(c,\beta_0)$ and $Y$ over $(c,\beta)$. Set $P_b:=\underline{Y_0}\times_{\operatorname{Sp}(O_0)}\operatorname{Sp}(O)$. Let $f:P_b\to\underline{Y}$ be a morphism, $t_1$ a semiabelian PEL datum over $P_b$, and $m_1:t_1\to t_{Y_0}$ (over $\operatorname{pr}_1:P_b\to\underline{Y_0}$) and $m_2:t_1\to t_Y$ (over $f:P_b\to\underline{Y}$) morphisms of semiabelian PEL data satisfying:
- *(Compatibility)* for every scheme $T$ and morphisms $g:T\to|\mathcal{G}_{t_1}|$, $g_1:T\to|\mathcal{G}_{o_{Y_0}}|$, and $g_2:T\to|\mathcal{G}_{o_Y}|$, if $\varphi_{m_1}\circ g=\varphi_{Y_0}\circ g_1$, $\varphi_{0,Y_0}\circ g_1=\varphi_{0,Y}\circ g_2$, and $p_{\mathcal{G}_{o_{Y_0}}}\circ g_1=p_{\mathcal{G}_{o_Y}}\circ g_2$, then $\varphi_{m_2}\circ g=\varphi_Y\circ g_2$.

Let $a_F:X_o^{\mathrm{F}}(c)\to P_b$ satisfy $\operatorname{pr}_1\circ a_F=j_{Y_0}$. Then for every scheme $T$ and morphisms $g:T\to|\mathcal{G}_{t_1}|$, $g_0:T\to|\mathcal{G}_{o_{Y_0}}|$, and $g_2:T\to|\mathcal{G}_{o_Y}|$ satisfying
\[
\varphi_{0,Y_0}\circ g_0=\varphi_{0,Y}\circ g_2,\qquad
p_{\mathcal{G}_{o_{Y_0}}}\circ g_0=p_{\mathcal{G}_{o_Y}}\circ g_2,\qquad
p_{\mathcal{G}_{t_1}}\circ g=a_F\circ p_{\mathcal{G}_{o_{Y_0}}}\circ g_0,
\]
we have
\[
\varphi_{m_1}\circ g=\varphi_{Y_0}\circ g_0 \iff \varphi_{m_2}\circ g=\varphi_Y\circ g_2.
\]

*Proof.* The forward implication ($\Rightarrow$) is immediate by applying the compatibility hypothesis with $g_1=g_0$.

For the converse ($\Leftarrow$), suppose $\varphi_{m_2}\circ g=\varphi_Y\circ g_2$. We first check that the morphisms $\varphi_{Y_0}\circ g_0:T\to|\mathcal{G}_{Y_0}|$ and $p_{\mathcal{G}_{t_1}}\circ g:T\to P_b$ match over $\underline{Y_0}$: using commutativity of the Cartesian square for $m_{Y_0}$, the relation $\operatorname{pr}_1\circ a_F=j_{Y_0}$, and the hypothesis on $p_{\mathcal{G}_{t_1}}\circ g$, we have
\[
p_{\mathcal{G}_{Y_0}}\circ\varphi_{Y_0}\circ g_0
= j_{Y_0}\circ p_{\mathcal{G}_{o_{Y_0}}}\circ g_0
= \operatorname{pr}_1\circ a_F\circ p_{\mathcal{G}_{o_{Y_0}}}\circ g_0
= \operatorname{pr}_1\circ p_{\mathcal{G}_{t_1}}\circ g.
\]
Since the square defining $m_1$ is Cartesian, there exists a unique morphism $\tilde{g}:T\to|\mathcal{G}_{t_1}|$ such that
\[
\varphi_{m_1}\circ\tilde{g}=\varphi_{Y_0}\circ g_0
\qquad\text{and}\qquad
p_{\mathcal{G}_{t_1}}\circ\tilde{g}=p_{\mathcal{G}_{t_1}}\circ g.
\]
Applying the compatibility hypothesis to $(\tilde{g},g_0,g_2)$ yields $\varphi_{m_2}\circ\tilde{g}=\varphi_Y\circ g_2=\varphi_{m_2}\circ g$. Thus $\tilde{g}$ and $g$ have equal compositions with both projections $\varphi_{m_2}$ and $p_{\mathcal{G}_{t_1}}$ of the Cartesian square for $m_2$. By uniqueness in that pullback square, $\tilde{g}=g$, and therefore $\varphi_{m_1}\circ g=\varphi_{m_1}\circ\tilde{g}=\varphi_{Y_0}\circ g_0$. $\square$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Geo.Tor.oneArc -->
**Theorem 7 (One-arc transfer theorem).** Assume Conditions $(\mathrm{SC})$, $(\mathrm{SX})$, $(\mathrm{AL}_1)$, and $(\mathrm{PP})$. Then the one-arc transfer statement `OneArcSt` holds.

*Proof.* Fix $E,H,D,l,X_o,c$, a field $k$, a ring homomorphism $b_F:F_c\to k$, an arc input $a_{\mathrm{in}}$ over $(D,l,\mathrm{id}_{F_c},k,b_F)$, commutative rings $O_0,O,O'$, ring homomorphisms $\beta_0:O_0\to F_c$, $\beta:O\to F_c$, $\beta':O'\to F_c$, $b:O_0\to O$, and $b':O_0\to O'$, and models $Y_0,Y,Y'$ over $(c,\beta_0),(c,\beta),(c,\beta')$ satisfying $\beta\circ b=\beta_0$, $\beta'\circ b'=\beta_0$, $\operatorname{Sp}(\beta')$ is a monomorphism, $Y_0$ dominates $Y$ along $b$, and $Y_0$ dominates $Y'$ along $b'$. Fix $\chi:\operatorname{Sp}(k[[u]])\to\underline{Y}$, an arc witness $W$ for $(Y,a_{\mathrm{in}}|_{\beta},(u),\mathrm{C}_k,u,\chi)$, and $y:\operatorname{Sp}(K_u)\to X_o^{\mathrm{F}}(c)$ such that
\[
s_Y\circ\chi=\operatorname{Sp}(b_F\circ\beta)\circ\operatorname{Sp}(\mathrm{C}_k),\qquad
j_Y\circ y=\chi\circ j_K,\qquad
\operatorname{pr}_2\circ y=\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k)\circ j_K.
\]

**Step 1 (Unpacking dominance and properness).** Set $P_b:=\underline{Y_0}\times_{\operatorname{Sp}(O_0)}\operatorname{Sp}(O)$ and $P_{b'}:=\underline{Y_0}\times_{\operatorname{Sp}(O_0)}\operatorname{Sp}(O')$. Unpack the dominance of $Y_0$ over $Y$ along $b$ as $(f,t_1,m_1,m_2)$ (with $s_Y\circ f=\operatorname{pr}_2$, factorisation property $f\circ a_F=j_Y$ whenever $\operatorname{pr}_1\circ a_F=j_{Y_0}$, and compatibility hypothesis), and the dominance of $Y_0$ over $Y'$ along $b'$ as $(f',t_1',m_1',m_2')$ with the corresponding three properties. Since $s_{Y_0}$ and $s_Y$ are projective over $\operatorname{Sp}(O_0)$ and $\operatorname{Sp}(O)$ respectively, Condition $(\mathrm{PP})$ implies that both $s_{Y_0}$ and $s_Y$ are proper (and in particular $s_Y$ is separated). By Lemma 1 and the factorisations $\beta\circ b=\beta_0$ and $\beta'\circ b'=\beta_0$,
\[
\operatorname{Sp}(\beta_0)=\operatorname{Sp}(b)\circ\operatorname{Sp}(\beta)
\qquad\text{and}\qquad
\operatorname{Sp}(\beta_0)=\operatorname{Sp}(b')\circ\operatorname{Sp}(\beta').
\]

**Step 2 (Lifting the arc to $Y_0$, $P_b$, and $P_{b'}$).** Note that $k[[u]]$ is a discrete valuation ring (hence an integral domain and valuation ring) with fraction field $K_u$. By Lemma 5 and the third hypothesis on $y$,
\[
s_{Y_0}\circ(j_{Y_0}\circ y)
= \operatorname{Sp}(\beta_0)\circ\operatorname{pr}_2\circ y
= \bigl(\operatorname{Sp}(\beta_0)\circ\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k)\bigr)\circ j_K.
\]
Since $s_{Y_0}$ is proper, Lemma 2 gives a morphism $\chi_0:\operatorname{Sp}(k[[u]])\to\underline{Y_0}$ such that
\[
\chi_0\circ j_K=j_{Y_0}\circ y
\qquad\text{and}\qquad
s_{Y_0}\circ\chi_0=\operatorname{Sp}(\beta_0)\circ\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k).
\]

Now let $(\tilde{O},\tilde{\beta},\tilde{b})$ be either $(O,\beta,b)$ or $(O',\beta',b')$, with $\operatorname{Sp}(\beta_0)=\operatorname{Sp}(\tilde{b})\circ\operatorname{Sp}(\tilde{\beta})$. By Lemma 1,
\[
s_{Y_0}\circ\chi_0
=\operatorname{Sp}(\tilde{b})\circ\operatorname{Sp}(\tilde{\beta})\circ\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k)
=\operatorname{Sp}(\tilde{b})\circ\operatorname{Sp}(b_F\circ\tilde{\beta})\circ\operatorname{Sp}(\mathrm{C}_k),
\]
so the universal property of $P_{\tilde{b}}=\underline{Y_0}\times_{\operatorname{Sp}(O_0)}\operatorname{Sp}(\tilde{O})$ yields a morphism $\tilde{\chi}_1:\operatorname{Sp}(k[[u]])\to P_{\tilde{b}}$ with
\[
\operatorname{pr}_1\circ\tilde{\chi}_1=\chi_0
\qquad\text{and}\qquad
\operatorname{pr}_2\circ\tilde{\chi}_1=\operatorname{Sp}(b_F\circ\tilde{\beta})\circ\operatorname{Sp}(\mathrm{C}_k).
\]
Likewise, by Lemma 5, $s_{Y_0}\circ j_{Y_0}=\operatorname{Sp}(\beta_0)\circ\operatorname{pr}_2=\operatorname{Sp}(\tilde{b})\circ\operatorname{Sp}(\tilde{\beta})\circ\operatorname{pr}_2$, so the universal property of $P_{\tilde{b}}$ yields $\tilde{a}_F:X_o^{\mathrm{F}}(c)\to P_{\tilde{b}}$ with $\operatorname{pr}_1\circ\tilde{a}_F=j_{Y_0}$ and $\operatorname{pr}_2\circ\tilde{a}_F=\operatorname{Sp}(\tilde{\beta})\circ\operatorname{pr}_2$. Comparing the two projections into $P_{\tilde{b}}$ gives $\tilde{\chi}_1\circ j_K=\tilde{a}_F\circ y$:
- on $\operatorname{pr}_1$: $\operatorname{pr}_1\circ\tilde{\chi}_1\circ j_K=\chi_0\circ j_K=j_{Y_0}\circ y=\operatorname{pr}_1\circ\tilde{a}_F\circ y$;
- on $\operatorname{pr}_2$: by the third hypothesis on $y$ and Lemma 1,
  \[
  \operatorname{pr}_2\circ\tilde{a}_F\circ y
  =\operatorname{Sp}(\tilde{\beta})\circ\operatorname{pr}_2\circ y
  =\operatorname{Sp}(\tilde{\beta})\circ\operatorname{Sp}(b_F)\circ\operatorname{Sp}(\mathrm{C}_k)\circ j_K
  =\operatorname{Sp}(b_F\circ\tilde{\beta})\circ\operatorname{Sp}(\mathrm{C}_k)\circ j_K
  =\operatorname{pr}_2\circ\tilde{\chi}_1\circ j_K.
  \]
Applying this construction to $(O,\beta,b)$ and $(O',\beta',b')$ gives $(\chi_1,a_F)$ and $(\chi_1',a_F')$.

Next we show $\chi=f\circ\chi_1$ by Lemma 3 applied to the separated morphism $s_Y$:
- on the generic point, using the dominance factorisation $f\circ a_F=j_Y$:
  \[
  (f\circ\chi_1)\circ j_K=f\circ a_F\circ y=j_Y\circ y=\chi\circ j_K;
  \]
- over $\operatorname{Sp}(O)$, using $s_Y\circ f=\operatorname{pr}_2$:
  \[
  s_Y\circ(f\circ\chi_1)=\operatorname{pr}_2\circ\chi_1=\operatorname{Sp}(b_F\circ\beta)\circ\operatorname{Sp}(\mathrm{C}_k)=s_Y\circ\chi.
  \]
Thus $\chi=f\circ\chi_1$, and we substitute this equality below.

**Step 3 (Transferring the semiabelian morphism).** We construct a chain of morphisms of semiabelian PEL data using Conditions $(\mathrm{SX})$ and $(\mathrm{SC})$:
1. Since $m_W:t_W\to t_Y$ lies over $\chi=f\circ\chi_1$ and $m_2:t_1\to t_Y$ lies over $f$, Condition $(\mathrm{SX})$ yields $n_1:t_W\to t_1$ over $\chi_1$ with $\varphi_{m_W}=\varphi_{m_2}\circ\varphi_{n_1}$.
2. Composing $m_1:t_1\to t_{Y_0}$ (over $\operatorname{pr}_1$) with $n_1:t_W\to t_1$ (over $\chi_1$) by Condition $(\mathrm{SC})$ yields $n_0:t_W\to t_{Y_0}$ over $\operatorname{pr}_1\circ\chi_1=\chi_0$ with $\varphi_{n_0}=\varphi_{m_1}\circ\varphi_{n_1}$.
3. Since $\operatorname{pr}_1\circ\chi_1=\chi_0=\operatorname{pr}_1\circ\chi_1'$, we may view $n_0$ as lying over $\operatorname{pr}_1\circ\chi_1'$. Cancelling $m_1':t_1'\to t_{Y_0}$ (over $\operatorname{pr}_1$) by Condition $(\mathrm{SX})$ yields $n_1':t_W\to t_1'$ over $\chi_1'$ with $\varphi_{n_0}=\varphi_{m_1'}\circ\varphi_{n_1'}$.
4. Composing $m_2':t_1'\to t_{Y'}$ (over $f'$) with $n_1':t_W\to t_1'$ (over $\chi_1'$) by Condition $(\mathrm{SC})$ yields $m':t_W\to t_{Y'}$ over $\chi':=f'\circ\chi_1'$ with $\varphi_{m'}=\varphi_{m_2'}\circ\varphi_{n_1'}$.

Notice that by the dominance factorisation $f'\circ a_F'=j_{Y'}$,
\[
j_{Y'}\circ y = f'\circ a_F'\circ y = f'\circ\chi_1'\circ j_K = \chi'\circ j_K.
\]

**Step 4 (Transport equivalence for test-scheme points).** We claim that for every scheme $T$ and morphisms $g:T\to|\mathcal{G}_{t_W}|$, $g_1:T\to|\mathcal{G}_{o_Y}|$, $g_2:T\to|\mathcal{G}_{o_{Y'}}|$, and $\tau:T\to\operatorname{Sp}(K_u)$ satisfying
\[
p_{\mathcal{G}_{t_W}}\circ g=j_K\circ\tau,\qquad
p_{\mathcal{G}_{o_Y}}\circ g_1=y\circ\tau,\qquad
\varphi_{0,Y}\circ g_1=\varphi_{0,Y'}\circ g_2,\qquad
p_{\mathcal{G}_{o_Y}}\circ g_1=p_{\mathcal{G}_{o_{Y'}}}\circ g_2,
\]
one has
\[
\varphi_{m_W}\circ g=\varphi_Y\circ g_1 \iff \varphi_{m'}\circ g=\varphi_{Y'}\circ g_2.
\]
Indeed, since the Cartesian square for $m_{0,Y}$ gives $p_{\mathcal{G}_{\mathcal{U}_o}}\circ\varphi_{0,Y}\circ g_1=\operatorname{pr}_1\circ p_{\mathcal{G}_{o_Y}}\circ g_1$, the universal property of the Cartesian square for $m_{0,Y_0}$ (which shares the same base morphism $\operatorname{pr}_1:X_o^{\mathrm{F}}(c)\to\underline{X_o}$) yields a lift $g_0:T\to|\mathcal{G}_{o_{Y_0}}|$ such that
\[
\varphi_{0,Y_0}\circ g_0=\varphi_{0,Y}\circ g_1=\varphi_{0,Y'}\circ g_2
\qquad\text{and}\qquad
p_{\mathcal{G}_{o_{Y_0}}}\circ g_0=p_{\mathcal{G}_{o_Y}}\circ g_1=p_{\mathcal{G}_{o_{Y'}}}\circ g_2.
\]
Moreover, using the Cartesian square of $n_1$, the hypotheses on $g$ and $g_1$, and $\chi_1\circ j_K=a_F\circ y$, we have
\[
p_{\mathcal{G}_{t_1}}\circ\varphi_{n_1}\circ g
= \chi_1\circ p_{\mathcal{G}_{t_W}}\circ g
= \chi_1\circ j_K\circ\tau
= a_F\circ y\circ\tau
= a_F\circ p_{\mathcal{G}_{o_Y}}\circ g_1
= a_F\circ p_{\mathcal{G}_{o_{Y_0}}}\circ g_0.
\]
Hence Lemma 6 applied to $(m_1,m_2,a_F,\varphi_{n_1}\circ g,g_0,g_1)$ gives
\[
\varphi_{m_1}\circ\varphi_{n_1}\circ g=\varphi_{Y_0}\circ g_0
\iff
\varphi_{m_2}\circ\varphi_{n_1}\circ g=\varphi_Y\circ g_1.
\]
By the identical calculation for $n_1'$ and $a_F'$, Lemma 6 applied to $(m_1',m_2',a_F',\varphi_{n_1'}\circ g,g_0,g_2)$ gives
\[
\varphi_{m_1'}\circ\varphi_{n_1'}\circ g=\varphi_{Y_0}\circ g_0
\iff
\varphi_{m_2'}\circ\varphi_{n_1'}\circ g=\varphi_{Y'}\circ g_2.
\]
Since $\varphi_{m_1}\circ\varphi_{n_1}=\varphi_{n_0}=\varphi_{m_1'}\circ\varphi_{n_1'}$, $\varphi_{m_2}\circ\varphi_{n_1}=\varphi_{m_W}$, and $\varphi_{m_2'}\circ\varphi_{n_1'}=\varphi_{m'}$, combining these two equivalences establishes the claim.

**Step 5 (Constructing $W'$ and verifying all conclusions).** First note that $j_{Y'}=\operatorname{pr}_1\circ j_{Q,Y'}$ is a monomorphism: $j_{Q,Y'}$ is an open immersion (hence a monomorphism), and $\operatorname{pr}_1:\underline{Y'}\times_{\operatorname{Sp}(O')}\operatorname{Sp}(F_c)\to\underline{Y'}$ is a pullback of the assumed monomorphism $\operatorname{Sp}(\beta')$ (hence a monomorphism).

Define the arc witness $W'$ for $(Y',a_{\mathrm{in}}|_{\beta'},(u),\mathrm{C}_k,u,\chi')$ by retaining
\[
t_{W'}:=t_W,\qquad P_{W'}:=P_W,\qquad \varphi_{W'}:=\varphi_W,\qquad
h_{e,W'}:=h_{e,W},\qquad w_{W'}:=w_W,\qquad e_{W'}:=e_W,
\]
and replacing $m_W$ by $m'$. The specification conditions `(s1)`–`(s5)` and the first part of `(s6)` (concerning $\psi$) depend only on $(t_W,P_W,\varphi_W,h_{e,W},w_W,e_W)$ and the underlying degeneration pre-datum $a_{\mathrm{in}}.D_0$ (which is unchanged by restriction along $\beta$ or $\beta'$), so they hold directly from $W$.

For the second part of `(s6)`, fix an algebraically closed field $F$ with compatible algebra structures over $K_u$ and $\operatorname{Frac}(k)$, an element $u_F\in F$ matching $u$ in $F$, a morphism $y_F:\operatorname{Sp}(F)\to X_o^{\mathrm{F}}(c)$ with $j_{Y'}\circ y_F=\chi'\circ j_K\circ j_{FK}$, an integer $N\in\mathbb{N}$, points $p_0\in\operatorname{QkPt}(a_{\mathrm{in}}.D_0,\operatorname{Frac}(k),N)$, $q_0\in\operatorname{QkPt}(a_{\mathrm{in}}.D_0,F,N)$, and $q\in\operatorname{QkPt}(D_{P_W},F,N)$, a section $\sigma$ of $\mathcal{G}_{o_{Y'}}$ over $X_o^{\mathrm{F}}(c)$ satisfying the disjunction for $(N,p_0,\sigma)$, and a morphism $\xi:\operatorname{Sp}(F)\to A_{P_W}$ over $\operatorname{Sp}(K_u)$ satisfying the extension, character, generator-relation, and matching hypotheses, in particular
\[
\varphi_{m'}\circ\operatorname{pr}_1^{\mathrm{gen}}\circ\operatorname{gen}_{P_W}^{-1}\circ\xi = \varphi_{Y'}\circ\sigma\circ y_F.
\]
Since $j_{Y'}\circ y_F=\chi'\circ j_K\circ j_{FK}=j_{Y'}\circ y\circ j_{FK}$ and $j_{Y'}$ is a monomorphism, we deduce $y_F=y\circ j_{FK}$, and hence
\[
j_Y\circ y_F = j_Y\circ y\circ j_{FK} = \chi\circ j_K\circ j_{FK} = (f\circ\chi_1)\circ j_K\circ j_{FK}.
\]
Furthermore, since $\operatorname{gen}_{P_W}^{-1}$ is a morphism over $\operatorname{Sp}(K_u)$ and $p_{A_{P_W}}\circ\xi=j_{FK}$, the composite $g:=\operatorname{pr}_1^{\mathrm{gen}}\circ\operatorname{gen}_{P_W}^{-1}\circ\xi$ satisfies
\[
p_{\mathcal{G}_{t_W}}\circ g
= j_K\circ\operatorname{pr}_2^{\mathrm{gen}}\circ\operatorname{gen}_{P_W}^{-1}\circ\xi
= j_K\circ p_{A_{P_W}}\circ\xi
= j_K\circ j_{FK}.
\]
For any section $\sigma_Y$ of $\mathcal{G}_{o_Y}$ over $X_o^{\mathrm{F}}(c)$ satisfying $\varphi_{0,Y}\circ\sigma_Y=\varphi_{0,Y'}\circ\sigma$, we have $p_{\mathcal{G}_{o_Y}}\circ(\sigma_Y\circ y_F)=y_F=y\circ j_{FK}=p_{\mathcal{G}_{o_{Y'}}}\circ(\sigma\circ y_F)$ and $\varphi_{0,Y}\circ(\sigma_Y\circ y_F)=\varphi_{0,Y'}\circ(\sigma\circ y_F)$. Applying the reverse implication of Step 4 with $\tau=j_{FK}$ yields
\[
\varphi_{m_W}\circ\operatorname{pr}_1^{\mathrm{gen}}\circ\operatorname{gen}_{P_W}^{-1}\circ\xi = \varphi_Y\circ\sigma_Y\circ y_F.
\]
We now split into the two cases for $(N,p_0,\sigma)$:
- If $N=A_l$, $p_0\asymp a_{\mathrm{in}}.\eta_A(\lambda)$, and $\sigma=\eta_A^{Y'}(\lambda)$ for some $\lambda\in\Lambda$, take $\sigma_Y:=\eta_A^Y(\lambda)$. Because $m_{0,Y}$ and $m_{0,Y'}$ are morphisms of PEL objects over the same morphism $\operatorname{pr}_1:X_o^{\mathrm{F}}(c)\to\underline{X_o}$, both $\varphi_{0,Y}\circ\eta_A^Y(\lambda)$ and $\varphi_{0,Y'}\circ\eta_A^{Y'}(\lambda)$ equal $\eta_A^{\mathcal{U}_o}(\lambda)\circ\operatorname{pr}_1$, so $\varphi_{0,Y}\circ\sigma_Y=\varphi_{0,Y'}\circ\sigma$. Applying `(s6)` of $W$ yields $P_W.\operatorname{ToA}(F,N,q,\xi)$.
- If $N=M$, $\lambda\in\operatorname{bar}_H(\mathfrak{M}_b)\Lambda$, $p_0\asymp a_{\mathrm{in}}.\eta(\lambda)$, and $\sigma=\eta^{Y'}(\lambda)$, take $\sigma_Y:=\eta^Y(\lambda)$. Again $\varphi_{0,Y}\circ\eta^Y(\lambda)=\eta^{\mathcal{U}_o}(\lambda)\circ\operatorname{pr}_1=\varphi_{0,Y'}\circ\eta^{Y'}(\lambda)$, so `(s6)` of $W$ yields $P_W.\operatorname{ToA}(F,N,q,\xi)$.

This completes the construction of the arc witness $W'$. It remains to verify the four stated conclusions for $(\chi',W')$:
1. Using $s_{Y'}\circ f'=\operatorname{pr}_2$, we obtain $s_{Y'}\circ\chi'=s_{Y'}\circ f'\circ\chi_1'=\operatorname{pr}_2\circ\chi_1'=\operatorname{Sp}(b_F\circ\beta')\circ\operatorname{Sp}(\mathrm{C}_k)$, and $j_{Y'}\circ y=\chi'\circ j_K$ was proved in Step 3.
2. For every $z_1\in\operatorname{Sp}(k[[u]])$, applying Proposition 4 (using $(\mathrm{AL}_1)$) to the Cartesian squares of $m'$ and $m_W$ gives
   \[
   \chi'(z_1)\in\operatorname{ab}(\mathcal{G}_{Y'}) \iff z_1\in\operatorname{ab}(\mathcal{G}_{t_W}) \iff \chi(z_1)\in\operatorname{ab}(\mathcal{G}_Y).
   \]
3. By definition $t_{W'}=t_W$, and $P_{W'}=P_W$, $\varphi_{W'}=\varphi_W$, $w_{W'}=w_W$, $e_{W'}=e_W$ hold definitionally (hence heterogeneously).
4. Given $T,g,g',g_1,g_2,\tau$ with $g'\asymp g$ (so $g'=g$ since $t_{W'}=t_W$), $p_{\mathcal{G}_{t_W}}\circ g=j_K\circ\tau$, $p_{\mathcal{G}_{o_Y}}\circ g_1=y\circ\tau$, $\varphi_{m_W}\circ g=\varphi_Y\circ g_1$, $\varphi_{0,Y}\circ g_1=\varphi_{0,Y'}\circ g_2$, and $p_{\mathcal{G}_{o_Y}}\circ g_1=p_{\mathcal{G}_{o_{Y'}}}\circ g_2$, the forward implication of Step 4 yields $\varphi_{m'}\circ g'=\varphi_{m'}\circ g=\varphi_{Y'}\circ g_2$. $\square$
