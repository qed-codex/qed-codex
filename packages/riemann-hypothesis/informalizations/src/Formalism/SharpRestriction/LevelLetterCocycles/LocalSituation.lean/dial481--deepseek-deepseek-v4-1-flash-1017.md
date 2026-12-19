---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/LocalSituation.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a local situation for the $p$-adic local lifting problem and reduces the main lifting assertions to a list of local cohomological and period-theoretic hypotheses. The central objects are a local situation $\mathcal S$, a comparison datum $\mathsf E$ for its Wach module, numerical bounds $c_{LL}$ and $c_{TB}$, the jump set $J_{\mathcal S}(Y)$, the Wach clauses $WCl_{\mathcal S,\mathsf E}$, and the hypothesis $HypW_{\mathcal S,\mathsf E}$. The genuine proved results in the module are elementary: the recursive identity for the span of $\varphi_D$, the reduction from the Wach clauses to $HypW$, a length bound extracted from the Tate statement $TBeAt$, and a series of lemmas about cyclotomic submodules and $A_{\inf}$-divisibility. The large lifting, cohomology, and admission statements are definitions of propositions; the module does not prove them. The final package and uniform-constant statements are conditional implications from the admitted hypotheses.

## Numerical constants

<!-- lean: Formalism.MainNotions.LocalSituation.vZ -->
**Definition 1 (Integer $\lambda$-adic valuation).** For a natural number $\lambda$ and an integer $z$, let $v_{\lambda}^{\mathbb Z}(z)$ be the $\lambda$-adic valuation of $z$ (taken to be $0$ if $\lambda$ is not prime or $z=0$).

<!-- lean: Formalism.MainNotions.LocalSituation.n0 -->
**Definition 2 (Auxiliary $n_0$).** For natural numbers $\lambda$ and $H$, put
$$n_0(\lambda,H)=\inf\{n\in\mathbb N: H\le \lambda^n(\lambda-1)\}.$$

<!-- lean: Formalism.MainNotions.LocalSituation.mN -->
**Definition 3 (Auxiliary $m_N$).** For natural numbers $\lambda,s,H$, put
$$m_N(\lambda,s,H)=2s+n_0(\lambda,H)+1.$$

<!-- lean: Formalism.MainNotions.LocalSituation.rI -->
**Definition 4 (Weighted index sum $r_I$).** For natural numbers $\lambda,m$, a set $U\subseteq\mathbb Z$, and $i\in\mathbb Z$, put
$$r_I(\lambda,m,U,i)=\sum^{\mathrm{fin}}_{u\in U,\ u\ne i}\bigl(m+v_{\lambda}^{\mathbb Z}(u-i)\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.cLL -->
**Definition 5 (Level-letter constant $c_{LL}$).** For natural numbers $\lambda,m,vdeg$, a set $U\subseteq\mathbb Z$, and integers $a,b\in\mathbb Z$, put
$$c_{LL}(\lambda,m,vdeg,U,a,b)=vdeg+\sum_{i=a}^{b-1}\bigl(2+\max\{1,r_I(\lambda,m,U,i)\}\bigr),$$
with the empty sum equal to $0$ when $b\le a$.

<!-- lean: Formalism.MainNotions.LocalSituation.cTB -->
**Definition 6 (Tate–Bockstein constant $c_{TB}$).** For natural numbers $\lambda,s,e,g_K,c$, put
$$c_{TB}(\lambda,s,e,g_K,c)=c+(e+2)s+v_{\lambda}^{\mathbb N}(e)+\frac{e}{\lambda-1}+1+s+v_{\lambda}^{\mathbb N}(e+1)+g_K,$$
where \(e/(\lambda-1)\) denotes integer division and \(v_{\lambda}^{\mathbb N}\) is the \(\lambda\)-adic valuation of a natural number.

## Local situations and comparison data

<!-- lean: Formalism.MainNotions.LocalSituation.Sit -->
**Definition 7 (Local situation).** A local situation $\mathcal S$ consists of the following data: a topological group $G_{\mathcal S}$; fields $Q_{\mathcal S},K_{0,\mathcal S},K_{\mathcal S}$ forming an algebra tower; commutative rings $B_{\mathcal S},B_{\mathrm dR,\mathcal S}$ with the algebra and scalar-tower structures over the field tower; a period datum $\mathrm{PD}_{\mathcal S}$; a topological field $\Lambda_{\mathcal S}$ over $Q_{\mathcal S}$; a commutative ring $O_{\mathcal S}$ with an algebra map to $\Lambda_{\mathcal S}$; an additive valuation $v_{\mathcal S}:\Lambda_{\mathcal S}\to\mathbb Q\cup\{\infty\}$; a natural number $n_{\mathcal S}$; a Wach datum $W_{\mathcal S}$ over this data; commutative rings $R_{A,\mathcal S},R_{W,\mathcal S}$ with $O_{\mathcal S}$-algebra structures; algebra maps $\mathrm{incl}_{R,\mathcal S}:R_{A,\mathcal S}\to R_{W,\mathcal S}$ and $\varphi_{R,\mathcal S}:R_{W,\mathcal S}\to R_{W,\mathcal S}$; a map $g_{R,\mathcal S}:G_{\mathcal S}\to\mathrm{Alg}_{O_{\mathcal S}}(R_{W,\mathcal S},R_{W,\mathcal S})$; an element $\pi_{A,\mathcal S}\in R_{A,\mathcal S}$; degree functions $d_{j,\mathcal S}:\mathbb N\to\mathbb N$ and $d_{\mathcal S}\in\mathbb N$; and a subgroup $I_{\mathcal S}\subseteq G_{\mathcal S}$.

<!-- lean: Formalism.MainNotions.LocalSituation.sit -->
**Definition 8 (Canonical local situation).** Given a local theory $LT$, a global Wach datum $HW$, a prime $\lambda$, an $A_{\inf}$-datum $AI$ for $LT(\lambda)$, a finite extension $K$, a natural number $s$, a finite extension $LL$, and a goodness datum $h$ for $(K,s,LL)$, the canonical local situation $\mathrm{sit}(LT,HW,\lambda,AI,K,s,LL,h)$ has group $G_K$, fields $\mathbb Q_\lambda$, $K_0(K)$, and $K$, period datum $\mathrm{PD}_{LT(\lambda)}(K)$, field $LL$, ring of integers $O_{LL}$, valuation $v_{LL}$, dimension $n=\operatorname{finrank}_{\mathbb Q_\lambda}K_0(K)$, Wach datum $W=W_{HW,\lambda}(K,s,LL,h)$, rings $R_A(LL),R_W(LL)$, maps $\mathrm{incl}_R(LL)$, $\varphi_{RW}(LL)$, and $g_R(g)=g_{RW,AI}(LL,g)$, element
$$\pi_A=1\otimes_{\mathbb Z_\lambda}\bigl(\mathrm{Teich}(\varepsilon_{\mathrm{root},AI}(s))-1\bigr),$$
where \(\varepsilon_{\mathrm{root},AI}(s)\) is the \(s\)-fold iterate of the inverse Frobenius equivalence on $\mathrm{OCb}(\lambda)$ applied to the \(\varepsilon\)-component $\varepsilon_{AI}$ of \(AI\), degree functions \(d_j(j)=\operatorname{finrank}_{\mathbb Q_\lambda}K_j\) with \(K_j=\mathrm{Ks}(K,j)\), degree \(d=\operatorname{finrank}_{\mathbb Q_\lambda}K\), and subgroup \(I_K=\mathrm{IK}(K)\).

<!-- lean: Formalism.MainNotions.LocalSituation.gK -->
**Definition 9 (Degree valuation $g_K$).** For a local situation $\mathcal S$, put
$$g_K(\mathcal S)=v_{\ell_{\mathcal S}}^{\mathbb N}\bigl(d_{j,\mathcal S}(s_{W,\mathcal S})\bigr)-v_{\ell_{\mathcal S}}^{\mathbb N}\bigl(d_{\mathcal S}\bigr),$$
where \(s_{W,\mathcal S}\) is the Wach parameter of \(W_{\mathcal S}\).

<!-- lean: Formalism.MainNotions.LocalSituation.Sit.Comparison₂ -->
**Definition 10 (Comparison datum).** For a local situation $\mathcal S$, a comparison datum $\mathsf E$ is an étale-tie datum ($\mathrm{EtTie}$) for \(W_{\mathcal S}\), the rings \(R_{A,\mathcal S},R_{W,\mathcal S}\), the maps \(\mathrm{incl}_{R,\mathcal S},\varphi_{R,\mathcal S},g_{R,\mathcal S}\), and the element \(\pi_{A,\mathcal S}\). For a lattice \(Y\), write \(T_Y\) for its underlying \(O_{\mathcal S}\)-submodule (with ambient vector space \(V_Y\)) and \(\mathrm{DD}_{\mathcal S}(Y)\) for the Dieudonné-type Wach module assigned to \(Y\) by \(W_{\mathcal S}\). The comparison datum supplies an \(O_{\mathcal S}\)-linear map
$$j_{D,\mathcal S}(Y):\mathrm{DD}_{\mathcal S}(Y)\to R_{W,\mathcal S}\otimes_{O_{\mathcal S}}T_Y$$
satisfying the compatibility axioms of \(\mathrm{EtTie}\), including
$$j_{D,\mathcal S}(Y)(\varphi_{D,\mathcal S}(Y)x)=\mathrm{TWmap}_{\mathcal S}(\varphi_{R,\mathcal S},Y)j_{D,\mathcal S}(Y)(x),$$
$$j_{D,\mathcal S}(Y)(\gamma_{D,\mathcal S}(Y,\mathrm{res}_{\Gamma,\mathcal S}(g))x)
=\mathrm{TWact}_{\mathcal S}(g_{R,\mathcal S}(g),Y,g)j_{D,\mathcal S}(Y)(x),$$
injectivity, spanning, and the equality \(io(\mathrm{let}\pi)=\pi_{A,\mathcal S}\).

<!-- lean: Formalism.MainNotions.LocalSituation.ell -->
**Definition 11 (Prime $\ell$ of the period datum).** For a local situation $\mathcal S$, let $\ell_{\mathcal S}$ be the prime $p$ of the period datum $\mathrm{PD}_{\mathcal S}$.

<!-- lean: Formalism.MainNotions.LocalSituation.vdegMs -->
**Definition 12 (Degree variation $vdeg_{\mathcal S}$).** For a local situation $\mathcal S$ and $m\in\mathbb N$, put
$$vdeg_{\mathcal S}(m)=v_{\ell_{\mathcal S}}^{\mathbb N}\bigl(d_{j,\mathcal S}(m)\bigr)-v_{\ell_{\mathcal S}}^{\mathbb N}\bigl(d_{j,\mathcal S}(s_{W,\mathcal S})\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.Jset -->
**Definition 13 (Jump set).** For a local situation $\mathcal S$ and a lattice $Y$, define
$$J_{\mathcal S}(Y)=\left\{a\in\mathbb Z:\mathrm{DdR}_{\mathcal S}(Y)\cap \mathrm{FilV}_{\mathcal S}(a+1)\ne \mathrm{DdR}_{\mathcal S}(Y)\cap \mathrm{FilV}_{\mathcal S}(a)\right\}.$$
Here $\mathrm{DdR}_{\mathcal S}(Y)$ is the de Rham period module of $Y$ and $\mathrm{FilV}_{\mathcal S}(a)$ is the $a$-th filtered piece.

<!-- lean: Formalism.MainNotions.LocalSituation.IsCrysOn -->
**Definition 14 (Crystallinity on a subgroup).** For a local situation $\mathcal S$, a subgroup $H\subseteq G_{\mathcal S}$, and a lattice $Y$, say that $Y$ is crystalline on $H$ if
$$\operatorname{finrank}_{\Lambda_{\mathcal S}}\left(\bigcap_{g\in H}\ker(\mathrm{actVB}_{\mathcal S}(Y,g)-1)\right)
=\operatorname{finrank}_{Q_{\mathcal S}}K_{0,\mathcal S}\cdot\operatorname{finrank}_{\Lambda_{\mathcal S}}V_Y,$$
where $\mathrm{actVB}_{\mathcal S}(Y,g)$ is the action on $V_Y\otimes_{Q_{\mathcal S}}B_{\mathcal S}$ and $V_Y$ is the underlying vector space of $Y$.

<!-- lean: Formalism.MainNotions.LocalSituation.NBasis -->
**Definition 15 (Wach-basis condition).** For a local situation $\mathcal S$, a comparison datum $\mathsf E$, a lattice $Y$, and a submodule $N\subseteq \mathrm{DD}_{\mathcal S}(Y)$ over $\mathrm{LetA}(O_{\mathcal S},n_{\mathcal S})$, the condition $NBasis_{\mathcal S,\mathsf E}(Y,N)$ says that $N$ is a finite free $\mathrm{LetA}(O_{\mathcal S},n_{\mathcal S})$-module with a basis $b_i$ such that the images $j_{D,\mathcal S}(Y)(b_i)$ are linearly independent over $R_{W,\mathcal S}$ and span $R_{W,\mathcal S}\otimes_{O_{\mathcal S}}T_Y$.

<!-- lean: Formalism.MainNotions.LocalSituation.phiSpan -->
**Definition 16 ($\varphi$-span).** For a local situation $\mathcal S$, a lattice $Y$, and a submodule $N\subseteq \mathrm{DD}_{\mathcal S}(Y)$, let
$$\varphi Span_{\mathcal S}(Y,N)=\operatorname{span}_{\mathrm{LetA}(O_{\mathcal S},n_{\mathcal S})}\bigl(\varphi_{D,\mathcal S}(Y)(N)\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.phiSpan_rec -->
**Lemma 17 (Recursive identity for the $\varphi$-span).** For every local situation $\mathcal S$ and lattice $Y$,
$$\varphi Span_{\mathcal S}\bigl(Y,N_{\mathcal S}(Y)\bigr)=\varphi pull_{\mathcal S}(Y),$$
where $N_{\mathcal S}(Y)$ is the canonical Wach submodule and $\varphi pull_{\mathcal S}(Y)$ is the submodule generated by $\varphi_{D,\mathcal S}(Y)(N_{\mathcal S}(Y))$.

*Proof.* Both sides are the same span of the same image, so the equality is the defining identity of \(\varphi pull_{\mathcal S}(Y)\).

<!-- lean: Formalism.MainNotions.LocalSituation.WClauses -->
**Definition 18 (Wach clauses).** For a local situation $\mathcal S$, a comparison datum $\mathsf E$, a lattice $Y$, natural numbers $M_0,h_0$, and a submodule $N\subseteq \mathrm{DD}_{\mathcal S}(Y)$, the clauses $WCl_{\mathcal S,\mathsf E}(Y,M_0,h_0,N)$ are the conjunction of:
1. $NBasis_{\mathcal S,\mathsf E}(Y,N)$;
2. $Q_{W,\mathcal S}^{M_0}\cdot \varphi_{D,\mathcal S}(Y)(N)\subseteq N$;
3. $Q_{W,\mathcal S}^{h_0}\cdot N\subseteq \varphi Span_{\mathcal S}(Y,N)$;
4. $\gamma_{D,\mathcal S}(Y,\mathrm{res}_{\Gamma,\mathcal S}(g))(N)\subseteq N$ for all $g\in GKs_{\mathcal S}$;
5. $\gamma_{D,\mathcal S}(Y,\mathrm{res}_{\Gamma,\mathcal S}(g))x-x\in \mathfrak I_{\mathcal S}N$ for all $g\in GKs_{\mathcal S}$ and $x\in N$, where \(\mathfrak I_{\mathcal S}\) is the ideal generated by \(\mathrm{let}\pi_{\mathcal S}\) in $\mathrm{LetA}(O_{\mathcal S},n_{\mathcal S})$;
6. $\mathrm{map}_{W,\mathcal S}(f)(N)\subseteq N$ for every lattice endomorphism $f$ of $Y$, where $\mathrm{map}_{W,\mathcal S}(f)$ is the induced endomorphism on $\mathrm{DD}_{\mathcal S}(Y)$.

Here \(Q_{W,\mathcal S}\) is the distinguished element of \(W_{\mathcal S}\), \(GKs_{\mathcal S}\) is the subgroup
$$\{g\in G_{\mathcal S}: s_{W,\mathcal S}\le v_{\mathcal S}(\mathrm{algebraMap}_{Q_{\mathcal S}\to\Lambda_{\mathcal S}}(\chi_{\mathrm{PD}_{\mathcal S}}(g))-1)\},$$
\(\mathrm{res}_{\Gamma,\mathcal S}\) is the restriction homomorphism to the cyclotomic group in \(W_{\mathcal S}\), \(\gamma_{D,\mathcal S}(Y,\delta)\) is the \(\Gamma\)-action on \(\mathrm{DD}_{\mathcal S}(Y)\) given by \(W_{\mathcal S}\), and \(\mathrm{let}\pi_{\mathcal S}\) is the element of \(\mathrm{LetA}(O_{\mathcal S},n_{\mathcal S})\) sending every \(i\) to the formal variable \(T\).

<!-- lean: Formalism.MainNotions.LocalSituation.HypW -->
**Definition 19 (Wach hypothesis $HypW$).** For a local situation $\mathcal S$, a comparison datum $\mathsf E$, a lattice $Y$, and natural numbers $M_0,h_0$, the hypothesis $HypW_{\mathcal S,\mathsf E}(Y,M_0,h_0)$ says that $Y$ is crystalline on $GKs_{\mathcal S}$, that every $a\in J_{\mathcal S}(Y)$ satisfies \(-M_0\le a\le h_0\), and that there exists $N\subseteq \mathrm{DD}_{\mathcal S}(Y)$ satisfying the Wach clauses $WCl_{\mathcal S,\mathsf E}(Y,M_0,h_0,N)$.

<!-- lean: Formalism.MainNotions.LocalSituation.HypW_of_rec -->
**Lemma 20 (Reduction to the recursive Wach module).** Let $\mathcal S$ be a local situation, $\mathsf E$ a comparison datum, $Y$ a lattice, and $M_0,h_0$ natural numbers. If $Y$ is crystalline on $GKs_{\mathcal S}$, if every $a\in J_{\mathcal S}(Y)$ satisfies \(-M_0\le a\le h_0\), and if the Wach clauses hold for $N_{\mathcal S}(Y)$, then $HypW_{\mathcal S,\mathsf E}(Y,M_0,h_0)$ holds.

*Proof.* The third condition of $HypW$ is existential. Take $N=N_{\mathcal S}(Y)$. The crystallinity and jump-bound hypotheses are exactly the first two conditions of $HypW$, and the Wach clauses for $N_{\mathcal S}(Y)$ are the given third condition.

<!-- lean: Formalism.MainNotions.LocalSituation.cTBY -->
**Definition 21 (Lattice-dependent Tate–Bockstein constant).** For a local situation $\mathcal S$, a lattice $Y$, natural numbers $M_0,h_0,e$, put
$$c_{TBY,\mathcal S}(Y,M_0,h_0,e)
=c_{TB}\bigl(\ell_{\mathcal S},s_{W,\mathcal S},e,g_K(\mathcal S),
c_{LL}(\ell_{\mathcal S},m_N(\ell_{\mathcal S},s_{W,\mathcal S},M_0+h_0),
vdeg_{\mathcal S}(m_N(\ell_{\mathcal S},s_{W,\mathcal S},M_0+h_0)),
J_{\mathcal S}(Y),0,e+1)\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.TBat -->
**Definition 22 (Tate–Bockstein statement $TBat$).** For a local situation $\mathcal S$ and comparison datum $\mathsf E$, the proposition $TBat_{\mathcal S,\mathsf E}$ asserts the following. For all natural numbers $e,M_0,h_0$, all lattices $Y_t,Y,Z,V_e$, all lattice maps $\iota:Y\to Y_t$ and $\pi:Y_t\to Z$ forming a short exact sequence of lattices, if $\operatorname{finrank}_{\Lambda_{\mathcal S}}Z=1$, if $Z$ has trivial action, if $\operatorname{finrank}_{\Lambda_{\mathcal S}}V_e=1$, if the action on $V_e$ is the inverse cyclotomic character to the power $e$, if $Y_t$ is crystalline on $GKs_{\mathcal S}$, if $HypW_{\mathcal S,\mathsf E}(Y,M_0,h_0)$ holds, if $y_t\in T_{Y_t}$ is such that its image under $\pi$ generates $T_Z$, if $\varphi:T_Y\to V_e/T_{V_e}$ is an $O_{\mathcal S}$-linear $G_{\mathcal S}$-equivariant map, and if $f:G_{\mathcal S}\to T_Y$ satisfies $\iota(f(g))=\rho_{Y_t}(g)y_t-y_t$, then the function
$$g\longmapsto \ell_{\mathcal S}^{c_{TBY,\mathcal S}(Y,M_0,h_0,e)}\cdot \varphi(f(g))$$
belongs to the finite part $\mathrm{HfD}_{\mathcal S}(V_e)$ of the divisible cohomology.

<!-- lean: Formalism.MainNotions.LocalSituation.TBeAt -->
**Definition 23 (Tate–Bockstein statement $TBeAt$).** For a local situation $\mathcal S$, write $\mathrm{lenOl}_{\mathcal S}=\operatorname{length}_{O_{\mathcal S}}(O_{\mathcal S}/\ell_{\mathcal S}O_{\mathcal S})$ for the $O_{\mathcal S}$-length of the quotient by $\ell_{\mathcal S}$. For a lattice $V_e$, write $\mathrm{actD}_{\mathcal S}(V_e,g):V_e/T_{V_e}\to V_e/T_{V_e}$ for the $O_{\mathcal S}$-linear action of $g\in G_{\mathcal S}$ induced on the divisible quotient $V_e/T_{V_e}$ by $\rho_{V_e}(g)$, and $\mathrm{BD}_{\mathcal S}(V_e)$ for the $O_{\mathcal S}$-submodule of divisible $1$-coboundaries $G_{\mathcal S}\to V_e/T_{V_e}$ of the form $g\mapsto \mathrm{actD}_{\mathcal S}(V_e,g)x-x$ ($x\in V_e/T_{V_e}$). The proposition $TBeAt_{\mathcal S}$ asserts the following. For every natural number $e$ and every rank-one lattice $V_e$ whose action is the inverse cyclotomic character to the power $e$:
1. for every $n\in\mathbb N$,
$$\operatorname{length}_{O_{\mathcal S}}\operatorname{torsionBy}_{O_{\mathcal S}}\left(\mathrm{DivisibleCohomology}_{\mathcal S}(V_e)\big/\mathrm{divisibleFiniteCohomology}_{\mathcal S}(V_e),\ell_{\mathcal S}^n\right)
\le \bigl((\operatorname{finrank}_{Q_{\mathcal S}}K_{\mathcal S}+1)n\bigr)\cdot \mathrm{lenOl}_{\mathcal S};$$
2. if $e>0$, then $\mathrm{HfD}_{\mathcal S}(V_e)=\mathrm{BD}_{\mathcal S}(V_e)$;
3. if $e=0$, then for every $c:G_{\mathcal S}\to V_e/T_{V_e}$, $c\in \mathrm{HfD}_{\mathcal S}(V_e)$ if and only if $c$ is a divisible cocycle and there exists $x$ such that $c(g)=\mathrm{actD}_{\mathcal S}(V_e,g)x-x$ for all $g\in I_{\mathcal S}$.

<!-- lean: Formalism.MainNotions.LocalSituation.TBeAt.len -->
**Theorem 24 (Length bound from $TBeAt$).** Let $\mathcal S$ be a local situation and assume $TBeAt_{\mathcal S}$. Let $e,n\in\mathbb N$, let $V_e$ be a lattice with $\operatorname{finrank}_{\Lambda_{\mathcal S}}V_e=1$, and assume the action on $V_e$ is the inverse cyclotomic character to the power $e$. Then
$$\operatorname{length}_{O_{\mathcal S}}\operatorname{torsionBy}_{O_{\mathcal S}}\left(\mathrm{DivisibleCohomology}_{\mathcal S}(V_e)\big/\mathrm{divisibleFiniteCohomology}_{\mathcal S}(V_e),\ell_{\mathcal S}^n\right)
\le \bigl((\operatorname{finrank}_{Q_{\mathcal S}}K_{\mathcal S}+1)n\bigr)\cdot \mathrm{lenOl}_{\mathcal S}.$$

*Proof.* Apply the first conjunct of $TBeAt_{\mathcal S}$ to $e$, $V_e$, the rank-one hypothesis, and the cyclotomic-character hypothesis.

<!-- lean: Formalism.MainNotions.LocalSituation.c0 -->
**Definition 25 (Invariant-killing constant $c_0$).** For a local situation $\mathcal S$, a lattice $T$, a $Q_{\mathcal S}$-algebra map $\tau:K_{\mathcal S}\to \Lambda_{\mathcal S}$, and $u\in\mathbb Z$, write $\mathrm{IsJumpV}_{\mathcal S}(T,\tau,u)$ for the condition that $u$ is a Hodge–Tate jump of the $\tau$-isotypic de Rham filtration of $T$, namely that $\mathrm{FildR}_{\mathcal S}(T,\tau,u+1)\ne \mathrm{FildR}_{\mathcal S}(T,\tau,u)$, where $\mathrm{FildR}_{\mathcal S}(T,\tau,a)$ is the intersection of $\mathrm{FilV}_{\mathcal S}(a)$ with the $\tau$-eigenspace of $K_{\mathcal S}$ in $\mathrm{DdR}_{\mathcal S}(T)$. For natural numbers $M_0,h_0$, put
$$c_{0,\mathcal S}(T,\tau,M_0,h_0)
=2+\sum^{\mathrm{fin}}_{u\in\mathbb Z,\ \mathrm{IsJumpV}_{\mathcal S}(T,\tau,u)}
\bigl(m_N(\ell_{\mathcal S},s_{W,\mathcal S},M_0+h_0)+v_{\ell_{\mathcal S}}^{\mathbb Z}(u)\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.H0at -->
**Definition 26 (Invariant-killing statement $H0at$).** For a local situation $\mathcal S$ and comparison datum $\mathsf E$, the proposition $H0at_{\mathcal S,\mathsf E}$ asserts that for all $M_0,h_0,T,\tau$, if $HypW_{\mathcal S,\mathsf E}(T,M_0,h_0)$ holds and $\tau$ is not a jump at $0$, then every $x\in V_T/T_T$ fixed by all $g\in G_{\mathcal S}$ satisfies
$$\ell_{\mathcal S}^{c_{0,\mathcal S}(T,\tau,M_0,h_0)}\cdot x=0.$$

<!-- lean: Formalism.MainNotions.LocalSituation.HerrAat -->
**Definition 27 (Herr-A statement $HerrAat$).** For a local situation $\mathcal S$, let $DelF_{\mathcal S}$ be the finite torsion subgroup of the cyclotomic group $\Gamma_{\mathcal S}$ in $W_{\mathcal S}$, let $\mathrm{gam}K_{\mathcal S}\in\Gamma_{\mathcal S}$ be the distinguished generator of $\Gamma_{\mathcal S}/DelF_{\mathcal S}$ in $W_{\mathcal S}$ (minimizing $v_{\mathcal S}(\chi_\Gamma(\cdot)^{\#DelF_{\mathcal S}}-1)$), let $clK_{\mathcal S}(T)$ be the $O_{\mathcal S}$-linear Herr comparison map from Wach $\Delta$-cocycles of $T$ to the lattice cohomology $H^1(G_{\mathcal S},T_T)$ supplied by $W_{\mathcal S}$, and for a lattice homomorphism $f:T\to T'$ let $\mathrm{H1map}(f)$ be the induced $O_{\mathcal S}$-linear map on lattice cohomology given by post-composition with $f$. The proposition $HerrAat_{\mathcal S}$ asserts: if $\ell_{\mathcal S}=2$ implies the existence of $i\in K_{\mathcal S}$ with $i^2=-1$, then for every lattice $T$:
1. the map $clK_{\mathcal S}(T)$ is surjective;
2. for every Wach $\Delta$-cocycle $pr$, $clK_{\mathcal S}(T)(pr)=0$ if and only if there exists $m$ fixed by every $\gamma_{D,\mathcal S}(T,\delta)$ for $\delta\in DelF_{\mathcal S}$ and such that $pr=(\varphi_{D,\mathcal S}(T)m-m,\ \gamma_{D,\mathcal S}(T,\mathrm{gam}K_{\mathcal S})m-m)$;
3. for every lattice map $f:T\to T'$ and Wach $\Delta$-cocycles $pr=(pr_1,pr_2)$ for $T$ and $pr'$ for $T'$ satisfying $pr'=(\mathrm{map}_{W,\mathcal S}(f)(pr_1),\,\mathrm{map}_{W,\mathcal S}(f)(pr_2))$, one has $clK_{\mathcal S}(T')(pr')=\mathrm{H1map}(f)(clK_{\mathcal S}(T)(pr))$.

<!-- lean: Formalism.MainNotions.LocalSituation.HerrAsat -->
**Definition 28 (Herr-A saturated statement $HerrAsat$).** For a local situation $\mathcal S$, write $\gamma_{W,\mathcal S}(T)=\gamma_{D,\mathcal S}(T,\mathrm{gam}_{\mathcal S})$ for the action of the topological generator $\mathrm{gam}_{\mathcal S}$ in $W_{\mathcal S}$, and write $cl_{\mathcal S}(T)$ for the $O_{\mathcal S}$-linear Herr comparison map supplied by $W_{\mathcal S}$ from Herr $(\varphi,\gamma)$-cocycles of $\mathrm{DD}_{\mathcal S}(T)$ to the lattice cohomology of $T$ restricted to $GKs_{\mathcal S}$. The proposition $HerrAsat_{\mathcal S}$ asserts that for every lattice $T$, the map $cl_{\mathcal S}(T)$ is surjective, and for every Herr $(\varphi,\gamma)$-cocycle $w=(w_1,w_2)\in \mathrm{DD}_{\mathcal S}(T)\times \mathrm{DD}_{\mathcal S}(T)$ (satisfying $(\gamma_{W,\mathcal S}(T)-1)w_1=(\varphi_{D,\mathcal S}(T)-1)w_2$), $cl_{\mathcal S}(T)(w)=0$ if and only if there exists $m\in \mathrm{DD}_{\mathcal S}(T)$ with
$$w=(\varphi_{D,\mathcal S}(T)m-m,\ \gamma_{W,\mathcal S}(T)m-m).$$

<!-- lean: Formalism.MainNotions.LocalSituation.HerrBat -->
**Definition 29 (Herr-B statement $HerrBat$).** For a local situation $\mathcal S$ and comparison datum $\mathsf E$, the proposition $HerrBat_{\mathcal S,\mathsf E}$ asserts that for all $M_0,h_0,T$, if \(NBasis_{\mathcal S,\mathsf E}(T,N_{\mathcal S}(T))\), if \(Q_{W,\mathcal S}^{M_0}\varphi_{D,\mathcal S}(T)(N_{\mathcal S}(T))\subseteq N_{\mathcal S}(T)\), if \(Q_{W,\mathcal S}^{h_0}N_{\mathcal S}(T)\subseteq \varphi pull_{\mathcal S}(T)\), and if for every \(x\in N_{\mathcal S}(T)\) there exists \(x'\in N_{\mathcal S}(T)\) with \(\gamma_{W,\mathcal S}(T)x-x=\mathrm{let}\pi_{\mathcal S}\cdot x'\), then:
1. for every \(x\in N_{\mathcal S}(T)\) there exists \(x'\in N_{\mathcal S}(T)\) with \(\gamma_{W,\mathcal S}(T)x-x=X_{W,\mathcal S}\cdot x'\), where \(X_{W,\mathcal S}\) is the variable element of \(W_{\mathcal S}\);
2. for every Herr \((\varphi,\gamma)\)-cocycle \(pr=(pr_1,pr_2)\in \mathrm{DD}_{\mathcal S}(T)\times \mathrm{DD}_{\mathcal S}(T)\) for \(T\), if \(Q_{W,\mathcal S}^{M_0}\cdot pr_1\in N_{\mathcal S}(T)\), if there exists \(n'\in N_{\mathcal S}(T)\) with \(pr_2=X_{W,\mathcal S}\cdot n'\), and if \(cl_{\mathcal S}(T)(pr)=0\), then there exists \(m\in N_{\mathcal S}(T)\) such that
$$pr=(\varphi_{D,\mathcal S}(T)m-m,\ \gamma_{W,\mathcal S}(T)m-m).$$

<!-- lean: Formalism.MainNotions.LocalSituation.Hker -->
**Definition 30 (Kernel subgroup $Hker$).** For a local situation $\mathcal S$, let $Hker_{\mathcal S}=\ker(\mathrm{res}_{\Gamma,\mathcal S})\subseteq G_{\mathcal S}$.

<!-- lean: Formalism.MainNotions.LocalSituation.DDeq -->
**Definition 31 (Equality of the Wach module with fixed points).** For a local situation $\mathcal S$, a comparison datum $\mathsf E$, and a family of submodules $AT(T)\subseteq R_{W,\mathcal S}\otimes_{O_{\mathcal S}}T_T$, the proposition $DDeq_{\mathcal S,\mathsf E}(AT)$ asserts that for every lattice $T$,
$$\operatorname{range}(j_{D,\mathcal S}(T))=
\{x\in AT(T): \mathrm{TWact}_{\mathcal S}(g_{R,\mathcal S}(g),T,g)x=x\text{ for all }g\in Hker_{\mathcal S}\}.$$

<!-- lean: Formalism.MainNotions.LocalSituation.FNat -->
**Definition 32 (Naturality condition $FNat$).** For a local situation $\mathcal S$ and a family $AT(T)$, the proposition $FNat_{\mathcal S}(AT)$ asserts that for every lattice $T$:
1. for every $x\in AT(T)$ there exists $b\in AT(T)$ with $\mathrm{TWmap}_{\mathcal S}(\varphi_{R,\mathcal S},T)b-b=x$;
2. if $b\in R_{W,\mathcal S}\otimes_{O_{\mathcal S}}T_T$ is fixed by $\mathrm{TWmap}_{\mathcal S}(\varphi_{R,\mathcal S},T)$, then $b=1\otimes t$ for some $t\in T_T$;
3. for every continuous $T_T$-valued lattice $1$-cocycle $c$ for the restricted representation on $Hker_{\mathcal S}$, there exists $b\in AT(T)$ such that for all $\sigma\in Hker_{\mathcal S}$ and $t\in T_T$ with $t=c(\sigma)$, one has $1\otimes t=\mathrm{TWact}_{\mathcal S}(g_{R,\mathcal S}(\sigma),T,\sigma)b-b$.

<!-- lean: Formalism.MainNotions.LocalSituation.Htl -->
**Definition 33 (Fixed-point submodule $Htl$).** For a local situation $\mathcal S$ and a lattice $T$, let $Htl_{\mathcal S}(T)$ be the $O_{\mathcal S}$-submodule of $R_{W,\mathcal S}\otimes_{O_{\mathcal S}}T_T$ consisting of elements fixed by $\mathrm{TWact}_{\mathcal S}(g_{R,\mathcal S}(g),T,g)$ for every $g\in Hker_{\mathcal S}$.

<!-- lean: Formalism.MainNotions.LocalSituation.FNatW -->
**Definition 34 (Top naturality condition $FNatW$).** For a local situation $\mathcal S$, let $FNatW_{\mathcal S}$ be the condition $FNat_{\mathcal S}(AT)$ with $AT(T)=\top$ for every lattice $T$.

<!-- lean: Formalism.MainNotions.LocalSituation.DecW -->
**Definition 35 (Decomposition condition $DecW$).** For a local situation $\mathcal S$ and comparison datum $\mathsf E$, the proposition $DecW_{\mathcal S,\mathsf E}$ asserts that for every lattice $T$:
1. for every $y\in Htl_{\mathcal S}(T)$ there exists $d\in Htl_{\mathcal S}(T)$ such that $y-(\mathrm{TWmap}_{\mathcal S}(\varphi_{R,\mathcal S},T)d-d)$ lies in the range of $j_{D,\mathcal S}(T)$;
2. if $z\in Htl_{\mathcal S}(T)$ and $\mathrm{TWmap}_{\mathcal S}(\varphi_{R,\mathcal S},T)z-z$ lies in the range of $j_{D,\mathcal S}(T)$, then $z$ lies in the range of $j_{D,\mathcal S}(T)$.

## Period and cohomological core conditions

Throughout this section, for a topological field $Q_p$, a *good open pair* $(LL,O)$ consists of a finite-dimensional $Q_p$-vector space $LL$ that is a field equipped with its $Q_p$-module topology making $LL$ a topological ring, together with a commutative ring $O$ and an algebra map $O\to LL$ such that $O$ is a discrete valuation ring with fraction field $LL$ and the image of $O$ in $LL$ is open.

<!-- lean: Formalism.MainNotions.LocalSituation.bkADim -->
**Definition 36 (Dimension formula $bkADim$).** For period data $\mathrm{PD}$, the proposition $bkADim$ asserts that for every good open pair $(LL,O)$ and every de Rham representation $A$ (with underlying $LL$-vector space $V_A$ and action $\rho_A$), the following equality holds in \(\mathbb Z\):
$$\operatorname{finrank}_{LL}\mathrm{FiniteCohomology}(\mathrm{PD},\rho_A)
=\operatorname{finrank}_{LL}H^0(\rho_A)
+\left(\operatorname{finrank}_{LL}\mathrm{DdR}(\mathrm{PD},\rho_A)
-\operatorname{finrank}_{LL}\bigl(\mathrm{DdR}(\mathrm{PD},\rho_A)\cap \mathrm{FilV}(\mathrm{PD},0)\bigr)\right).$$

<!-- lean: Formalism.MainNotions.LocalSituation.bkARightExact -->
**Definition 37 (Right exactness $bkARightExact$).** For period data $\mathrm{PD}$, given a representation $A'$, write $B1(\rho_{A'})$ for the $LL$-subspace of $1$-coboundaries $G\to V_{A'}$ of the form $g\mapsto \rho_{A'}(g)x-x$ ($x\in V_{A'}$). The proposition $bkARightExact$ asserts that for every good open pair $(LL,O)$, every pair $A,A'$ of representations, and every $LL$-linear map $f:V_A\to V_{A'}$ satisfying $f(\rho_A(g)x)=\rho_{A'}(g)f(x)$ for all $g,x$, if $f$ is surjective and both $A$ and $A'$ are crystalline, then every finite cocycle $c'$ for $A'$ is cohomologous to the image under $f$ of a finite cocycle for $A$; explicitly, there exists a finite cocycle $c$ for $A$ such that $g\mapsto f(c(g))-c'(g)$ lies in $B1(\rho_{A'})$.

<!-- lean: Formalism.MainNotions.LocalSituation.liftQ -->
**Definition 38 (Choice of quotient lift).** For a lattice $L$ (with underlying $O$-module $T_L$), a submodule $I\subseteq T_L$, and an element $c\in T_L/I$, let $\mathrm{liftQ}(L,I,c)$ be a chosen element of $T_L$ mapping to $c$ under the quotient map.

For period data $\mathrm{PD}$, a good open pair $(LL,O)$, representations $A,A'$, and a bilinear pairing $P:V_A\to_{LL} V_{A'}\to_{LL} LL$, we write $\mathrm{IsDual1}(\mathrm{PD},\rho_A,\rho_{A'},P)$ to mean that $P$ is cyclotomically equivariant ($P(\rho_A(g)x)(\rho_{A'}(g)y)=\chi_{\mathrm{PD},LL}(g)\,P(x)(y)$ for all $g,x,y$), nondegenerate in both arguments, and satisfies $\operatorname{finrank}_{LL}V_A=\operatorname{finrank}_{LL}V_{A'}$. For lattices $LA$ in $A$ and $LA'$ in $A'$, we write $\mathrm{IsDualLat1}(\mathrm{PD},LA,LA',P)$ to mean that $\mathrm{IsDual1}(\mathrm{PD},\rho_A,\rho_{A'},P)$ holds and $T_{LA'}=\{y\in V_{A'}:\forall x\in T_{LA},\ P(x)(y)\in\operatorname{range}(\mathrm{algebraMap}_{O\to LL})\}$. For a lattice $L$ and a stable $O$-submodule $I\subseteq T_L$, we write $\mathrm{HfQ}(\mathrm{PD},L,I)$ for the $O$-submodule of quotient $1$-cocycles $G\to T_L/I$ generated by reductions modulo $I$ of lattice finite cocycles for $L$ together with quotient $1$-coboundaries.

<!-- lean: Formalism.MainNotions.LocalSituation.bkC -->
**Definition 39 (Quotient-lattice cup-product condition $bkC$).** For period data $\mathrm{PD}$, the proposition $bkC$ asserts the following. Let $(LL,O)$ be a good open pair, let $L_1$ be a lattice over $O$ in the cyclotomic representation $LL(1)$ with $T_{L_1}=\operatorname{range}(\mathrm{algebraMap}_{O\to LL})$, let $A,A'$ be representations with lattices $LA,LA'$, and let $P:V_A\to_{LL} V_{A'}\to_{LL} LL$. Assume $A$ is de Rham and $P$ satisfies $\mathrm{IsDualLat1}(\mathrm{PD},LA,LA',P)$. Let $\varpi\in O$ be irreducible, let $r\in\mathbb N$, and assume the submodules $I=\varpi^r T_{LA}\subseteq T_{LA}$ and $I'=\varpi^r T_{LA'}\subseteq T_{LA'}$ are stable in $LA$ and $LA'$. Define the cup product
$$\mathrm{cup}(c,c')(x)
=(\mathrm{algebraMap}_{O\to LL}(\varpi))^{-r}\cdot
P(\mathrm{liftQ}(LA,I,c(x_1)))\bigl(\rho_{A'}(x_1)(\mathrm{liftQ}(LA',I',c'(x_2)))\bigr)$$
for $x=(x_1,x_2)\in G\times G$. Write $\mathrm{CobO}(\mathrm{PD},L_1,z)$ for the condition that the image of $z:G\times G\to LL$ in $LL/T_{L_1}$ is a continuous $2$-coboundary for the divisible cyclotomic representation of $L_1$. Then:
1. for every quotient cocycle $c\in\mathrm{quotientCocycles}(LA,I)$, one has $c\in\mathrm{HfQ}(\mathrm{PD},LA,I)$ if and only if $\mathrm{CobO}(\mathrm{PD},L_1,\mathrm{cup}(c,c'))$ holds (the image of $\mathrm{cup}(c,c')$ in $LL/T_{L_1}$ is a continuous $2$-coboundary for the divisible cyclotomic representation of $L_1$) for every $c'\in\mathrm{HfQ}(\mathrm{PD},LA',I')$;
2. for every quotient cocycle $c'\in\mathrm{quotientCocycles}(LA',I')$, one has $c'\in\mathrm{HfQ}(\mathrm{PD},LA',I')$ if and only if $\mathrm{CobO}(\mathrm{PD},L_1,\mathrm{cup}(c,c'))$ holds for every $c\in\mathrm{HfQ}(\mathrm{PD},LA,I)$.

Here $bkACore(\mathrm{PD})$ is the rational cup-product orthogonality condition: for every good open pair $(LL,O)$, representations $A,A'$ with $A$ de Rham, and pairing $P$ satisfying $\mathrm{IsDual1}(\mathrm{PD},\rho_A,\rho_{A'},P)$, the finite cocycles of $A$ and $A'$ are mutual orthogonal complements inside continuous cocycles under the cup product $(x_1,x_2)\mapsto P(a(x_1))(\rho_{A'}(x_1)(b(x_2)))$ modulo continuous $2$-coboundaries in $LL(1)$. Similarly, $bkBCore(\mathrm{PD})$ is the lattice-divisible cup-product orthogonality condition: for every good open pair $(LL,O)$, lattice $L_1$ in $LL(1)$ with $T_{L_1}=\operatorname{range}(\mathrm{algebraMap}_{O\to LL})$, representations $A,A'$ with $A$ de Rham, lattices $LA,LA'$, and pairing $P$ satisfying $\mathrm{IsDualLat1}(\mathrm{PD},LA,LA',P)$, the divisible finite cocycles $\mathrm{HfD}(\mathrm{PD},LA')$ and the lattice finite cocycles of $LA$ are mutual orthogonal complements under the cup product $(x_1,x_2)\mapsto P(d(x_1))(\rho_{A'}(x_1)(\mathrm{liftD}_{LA'}(c(x_2))))$ with respect to $\mathrm{CobO}(\mathrm{PD},L_1,-)$.

<!-- lean: Formalism.MainNotions.LocalSituation.bkAll -->
**Definition 40 (All Bockstein conditions $bkAll$).** For period data $\mathrm{PD}$, $bkAll(\mathrm{PD})$ is the conjunction
$$bkACore(\mathrm{PD})\land bkADim(\mathrm{PD})\land bkARightExact(\mathrm{PD})\land bkBCore(\mathrm{PD})\land bkC(\mathrm{PD}).$$

<!-- lean: Formalism.MainNotions.LocalSituation.TateFilteredInvariants -->
**Definition 41 (Tate filtered invariants).** For period data $\mathrm{PD}$, the proposition $TateFilteredInvariants$ asserts that for every good open pair $(LL,O)$ and every de Rham representation $A$, if $z\in V_A\otimes_{Q_p}B_{\mathrm dR}$ lies in $\mathrm{FilV}(a)$ and if $\mathrm{actVdR}(g)z-z\in \mathrm{FilV}(b)$ for all $g$, then there exists $w\in \mathrm{DdR}(A)\cap \mathrm{FilV}(a)$ such that $z-w\in \mathrm{FilV}(b)$.

<!-- lean: Formalism.MainNotions.LocalSituation.contCore -->
**Definition 42 (Continuity core $contCore$).** For period data $\mathrm{PD}$, the proposition $contCore$ asserts that for every good open pair $(LL,O)$, every representation $A$, every \(k\in\mathbb N\), every finite family \(x_i\in V_A\otimes B\), and every finite family of continuous functions $\beta_i:G\to LL$, the following holds: for every \(x'\in V_A\otimes_{Q_p}B\) and every function \(f:G\to V_A\), if
$$f(g)\otimes 1=\sum_i \beta_i(g)x_i+\mathrm{actVB}(g)x'-x'$$
for all $g$, then \(f\) is continuous.

<!-- lean: Formalism.MainNotions.LocalSituation.fontCore -->
**Definition 43 (Finiteness core $fontCore$).** For period data $\mathrm{PD}$, write $\mathrm{Dcris}(A)=(V_A\otimes_{Q_p}B)^G$ for the $LL$-subspace of $G$-invariants under $\mathrm{actVB}$. The proposition $fontCore$ asserts that for every good open pair $(LL,O)$ and every representation $A$: $\mathrm{Dcris}(A)$ is finite over $LL$ with dimension at most $\operatorname{finrank}_{Q_p}K_0\cdot \operatorname{finrank}_{LL}V_A$; $\mathrm{DdR}(A)$ is finite over $LL$ with dimension at most $\operatorname{finrank}_{Q_p}K\cdot \operatorname{finrank}_{LL}V_A$; and if $A$ is crystalline then it is de Rham.

<!-- lean: Formalism.MainNotions.LocalSituation.filDualCore -->
**Definition 44 (Filtered dual core $filDualCore$).** For period data $\mathrm{PD}$, the proposition $filDualCore$ asserts that for every good open pair $(LL,O)$, every pair of representations \(A,A'\), and every pairing \(P:V_A\to_{LL} V_{A'}\to_{LL} LL\), if \(A\) is de Rham and \(P\) satisfies \(\mathrm{IsDual1}(\mathrm{PD},\rho_A,\rho_{A'},P)\), then
$$\operatorname{finrank}_{LL}\bigl(\mathrm{DdR}(A')\cap \mathrm{FilV}(0)\bigr)
+\operatorname{finrank}_{LL}\bigl(\mathrm{DdR}(A)\cap \mathrm{FilV}(0)\bigr)
=\operatorname{finrank}_{LL}\mathrm{DdR}(A).$$

## Cyclotomic twisting construction

<!-- lean: Formalism.MainNotions.LocalSituation.Mxi -->
**Definition 45 (Twisted subalgebra $M_\xi$).** For a commutative ring $O$, a commutative ring $WC$ with an $O$-algebra structure, an $O$-subalgebra $AA\subseteq WC$, a unit $\xi\in WC^\times$, and $a\in\mathbb Z$, let
$$M_\xi(a)=\xi^a AA\subseteq WC$$
be the image of $AA$ under multiplication by $\xi^a$.

<!-- lean: Formalism.MainNotions.LocalSituation.XiOK -->
**Definition 46 (Condition $XiOK$).** For $AA,\xi$ as above and an action $\mathrm{act}:G\to\mathrm{Aut}_O(WC)$, the condition $XiOK(AA,\mathrm{act},\xi)$ asserts:
1. $\mathrm{act}(g)(AA)\subseteq AA$ for all $g\in G$;
2. $\xi\in AA$;
3. for every $g\in G$ there exists a unit $u\in WC^\times$ such that $u,u^{-1}\in AA$ and $\mathrm{act}(g)\xi=u\xi$.

<!-- lean: Formalism.MainNotions.LocalSituation.zpow_mem -->
**Lemma 47 (Integer powers of units in the subalgebra).** Assume $XiOK(AA,\mathrm{act},\xi)$. If $u\in WC^\times$ satisfies $u\in AA$ and $u^{-1}\in AA$, then $u^a\in AA$ for every $a\in\mathbb Z$.

*Proof.* Induct on the integer $a$. The zero case uses that $AA$ contains $1$. For the successor step, write $u^{k+1}=u^k u$ and use that $AA$ is closed under multiplication; the hypothesis $u\in AA$ is used here. For the predecessor step, write $u^{k-1}=u^k u^{-1}$ and use that $AA$ is closed under multiplication; the hypothesis $u^{-1}\in AA$ is used here.

<!-- lean: Formalism.MainNotions.LocalSituation.act_inv -->
**Lemma 48 (Action on the inverse of $\xi$).** If $\mathrm{act}(g)\xi=u\xi$, then
$$\mathrm{act}(g)(\xi^{-1})=(u\xi)^{-1}.$$

*Proof.* Multiply $\mathrm{act}(g)(\xi^{-1})$ by $u\xi$. Using multiplicativity of $\mathrm{act}(g)$, the identity $\mathrm{act}(g)\xi=u\xi$, and $\xi^{-1}\xi=1$, the product is $1$. Hence the element is the inverse of $u\xi$.

<!-- lean: Formalism.MainNotions.LocalSituation.act_zpow -->
**Lemma 49 (Action on integer powers of $\xi$).** If $\mathrm{act}(g)\xi=u\xi$, then for every $a\in\mathbb Z$,
$$\mathrm{act}(g)(\xi^a)=(u\xi)^a.$$

*Proof.* Induct on $a$. The zero case is immediate. The successor step uses multiplicativity and the identity $\mathrm{act}(g)\xi=u\xi$. The predecessor step uses multiplicativity and Lemma 48 for the inverse.

<!-- lean: Formalism.MainNotions.LocalSituation.Mxi_stable -->
**Lemma 50 (Stability of $M_\xi(a)$).** Assume $XiOK(AA,\mathrm{act},\xi)$. For every $g\in G$ and $a\in\mathbb Z$, the submodule $M_\xi(a)$ is stable under $\mathrm{act}(g)$.

*Proof.* Let $x=\xi^a y$ with $y\in AA$. The condition $XiOK$ supplies $u$ with $u,u^{-1}\in AA$ and $\mathrm{act}(g)\xi=u\xi$. By Lemma 47, $u^a\in AA$, and by the stability part of $XiOK$, $\mathrm{act}(g)y\in AA$. Lemma 49 gives $\mathrm{act}(g)(\xi^a)=(u\xi)^a$. Hence
$$\mathrm{act}(g)(\xi^a y)=(u^a\xi^a)\mathrm{act}(g)y=\xi^a\bigl(u^a\mathrm{act}(g)y\bigr),$$
which lies in $\xi^a AA=M_\xi(a)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Mxi_anti -->
**Lemma 51 (Antitonicity of $M_\xi$).** Assume $XiOK(AA,\mathrm{act},\xi)$. If $a\le b$, then $M_\xi(b)\subseteq M_\xi(a)$.

*Proof.* Write $b=a+k$ with $k\ge 0$. An element of $M_\xi(b)$ is $\xi^{a+k}y=\xi^a(\xi^k y)$ with $y\in AA$. The condition $XiOK$ gives $\xi\in AA$, so $\xi^k\in AA$. Thus $\xi^k y\in AA$, and the element lies in $M_\xi(a)$.

<!-- lean: Formalism.MainNotions.LocalSituation.actM -->
**Definition 52 (Induced map on $M_\xi(a)$).** Under $XiOK(AA,\mathrm{act},\xi)$, for $g\in G$ and $a\in\mathbb Z$, let
$$\mathrm{actM}(g,a):M_\xi(a)\to M_\xi(a)$$
be the restriction of $\mathrm{act}(g)$ to the stable submodule $M_\xi(a)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Qab -->
**Definition 53 (Quotient $\mathcal Q_{a,b}$).** For $a,b\in\mathbb Z$, define
$$\mathcal Q_{a,b}=M_\xi(a)\big/\bigl(M_\xi(b)\cap M_\xi(a)\bigr).$$

<!-- lean: Formalism.MainNotions.LocalSituation.actQab -->
**Definition 54 (Induced map on $\mathcal Q_{a,b}$).** Under $XiOK$, the action $\mathrm{act}(g)$ induces a well-defined $O$-linear map
$$\mathrm{actQab}(g):\mathcal Q_{a,b}\to\mathcal Q_{a,b},$$
because $M_\xi(b)$ is stable under $\mathrm{act}(g)$ by Lemma 50.

<!-- lean: Formalism.MainNotions.LocalSituation.actQab_one -->
**Lemma 55 (Unit law for $\mathrm{actQab}$).** Under $XiOK$, for all $a,b$ one has $\mathrm{actQab}(1)=\mathrm{id}$.

*Proof.* The map is induced by $\mathrm{act}(1)$, which is the identity on $WC$, hence on $M_\xi(a)$. Passing to the quotient gives the identity.

<!-- lean: Formalism.MainNotions.LocalSituation.actQab_mul -->
**Lemma 56 (Multiplicativity of $\mathrm{actQab}$).** Under $XiOK$, for all $a,b$ and $g,g'\in G$,
$$\mathrm{actQab}(gg')=\mathrm{actQab}(g)\circ \mathrm{actQab}(g'),$$
where the right-hand side means: apply $\mathrm{actQab}(g')$ first, then $\mathrm{actQab}(g)$.

*Proof.* On $M_\xi(a)$, the map $\mathrm{act}(gg')$ equals $\mathrm{act}(g)\circ \mathrm{act}(g')$ by multiplicativity of the action. Passing to the quotient gives the stated identity. The order is as written: the map for $g'$ is applied first, then the map for $g$.

<!-- lean: Formalism.MainNotions.LocalSituation.repX -->
**Definition 57 (Tensor-product representation $\mathrm{repX}$).** Let $T$ be an $O$-module with an $O$-linear action $\rho_T:G\to\mathrm{End}_O(T)$. Under $XiOK(AA,\mathrm{act},\xi)$, define a representation of $G$ on $T\otimes_O\mathcal Q_{a,b}$ by
$$g\longmapsto \rho_T(g)\otimes \mathrm{actQab}(g).$$
Thus on a simple tensor $t\otimes q$, the map sends it to $\rho_T(g)t\otimes \mathrm{actQab}(g)q$. The unit and product laws follow from those of $\rho_T$ and Lemmas 55 and 56.

## Continuous and torsion cocycles

<!-- lean: Formalism.MainNotions.LocalSituation.IsCoc -->
**Definition 58 (Continuous cocycle).** For a topological group $G$, a representation $\rho$ on a topological $R$-module $X$, and a function $f:G\to X$, say that $f$ is a continuous cocycle if $f$ is continuous and
$$f(gh)=f(g)+\rho(g)f(h)$$
for all $g,h\in G$.

<!-- lean: Formalism.MainNotions.LocalSituation.IsCob -->
**Definition 59 (Coboundary).** For the same data, say that $f:G\to X$ is a coboundary if there exists $x\in X$ such that
$$f(g)=\rho(g)x-x$$
for all $g\in G$.

<!-- lean: Formalism.MainNotions.LocalSituation.TorsKilledBy -->
**Definition 60 (Torsion-killing property).** For a representation $\rho$ and elements $\ell,r\in R$, say that the cocycles are killed by $r$ after torsion by $\ell$ if for every continuous cocycle $f:G\to X$, the existence of $k\in\mathbb N$ such that $\ell^k f$ is a coboundary implies that $r f$ is a coboundary.

## $A_{\inf}$ constructions

<!-- lean: Formalism.MainNotions.LocalSituation.AinfL -->
**Definition 61 ($A_{\inf}$ datum over a local theory).** For a local theory $LT$ and a prime $\lambda$, let $AinfL(LT,\lambda)$ be the $A_{\inf}$-datum $LocAinf(\lambda,LT(\lambda))$ over the local prime $LT(\lambda)$.

<!-- lean: Formalism.MainNotions.LocalSituation.xiU -->
**Definition 62 (Unit $\xi_U$).** For an $A_{\inf}$-datum $AI$, let $\xi_U$ be the unit of $WC_b$ whose underlying element is $\mathrm{inclW}(\xi_{AI})$. It exists because the image of $\xi_{AI}$ under $\mathrm{inclW}$ is a unit.

<!-- lean: Formalism.MainNotions.LocalSituation.inclW_act -->
**Lemma 63 (Compatibility of the inclusion with the action).** For every $g\in G_{\mathbb Q_\lambda}$ and $a\in A_{\inf}$,
$$\mathrm{actWCbHom}(g)(\mathrm{inclW}(a))=\mathrm{inclW}(\mathrm{actWHom}(g)(a)).$$

*Proof.* Compare the Witt-vector coefficients on both sides. The coefficient comparison reduces to the defining compatibility of the action on the tilt with the action on $WC_b$.

<!-- lean: Formalism.MainNotions.LocalSituation.botExt -->
**Definition 64 (Bottom finite extension).** For a prime $\lambda$, let $\mathrm{botExt}(\lambda)$ be the finite extension of $\mathbb Q_\lambda$ whose underlying intermediate field is the bottom field $\bot$.

<!-- lean: Formalism.MainNotions.LocalSituation.mem_GK_bot -->
**Lemma 65 (All Galois elements fix the bottom extension).** For every $g\in G_{\mathbb Q_\lambda}$ and every prime $\lambda$, one has $g\in GK(\mathrm{botExt}(\lambda))$.

*Proof.* The subgroup $GK(\mathrm{botExt}(\lambda))$ is the fixing subgroup of the bottom intermediate field. The fixing subgroup of the bottom field is all of $G_{\mathbb Q_\lambda}$.

<!-- lean: Formalism.MainNotions.LocalSituation.xi_dvd_act -->
**Lemma 66 (Divisibility by $\xi$ is preserved by the action).** For every $g\in G_{\mathbb Q_\lambda}$ and $a\in A_{\inf}$, if $a=\xi_{AI} b$ for some $b$, then $\mathrm{actWHom}(g)(a)=\xi_{AI} b'$ for some $b'$.

*Proof.* Write $\iota_{B,P}:B_P\to B_{\mathrm dR,P}$ for the period-ring embedding of the local prime $P$, $\mathrm{actQ}_P$ and $\mathrm{actQdR}_P$ for its Galois actions on $B_P$ and $B_{\mathrm dR,P}$, and $\iota_{A,AI}:A_{\inf}\to B_P$ for the map of $AI$. By the filtration-one criterion for the bottom extension, the hypothesis $a\in \xi_{AI}A_{\inf}$ is equivalent to
$$\iota_{B,P}(\iota_{A,AI}(a))\in \mathrm{Fil}_1.$$
We must show that
$$\iota_{B,P}(\iota_{A,AI}(\mathrm{actWHom}(g)a))\in \mathrm{Fil}_1.$$
The equality
$$\iota_{A,AI}(\mathrm{actWHom}(g)a)=\mathrm{actQ}_P(g)(\iota_{A,AI}(a))$$
and the commutation
$$\iota_{B,P}(\mathrm{actQ}_P(g)b)=\mathrm{actQdR}_P(g)(\iota_{B,P}(b))$$
for \(g\in GK(\mathrm{botExt}(\lambda))\) give
$$\iota_{B,P}(\iota_{A,AI}(\mathrm{actWHom}(g)a))
=\mathrm{actQdR}_P(g)\bigl(\iota_{B,P}(\iota_{A,AI}(a))\bigr).$$
By Lemma 65, \(g\in GK(\mathrm{botExt}(\lambda))\), so the de Rham filtration is stable under \(\mathrm{actQdR}_P(g)\); hence this element lies in \(\mathrm{Fil}_1\). Applying the filtration-one criterion in reverse gives the required divisibility \(\mathrm{actWHom}(g)a=\xi_{AI}b'\).

<!-- lean: Formalism.MainNotions.LocalSituation.xiOK -->
**Theorem 67 (The basic $XiOK$ condition).** For every $A_{\inf}$-datum $AI$, the triple $(AinfSub(\lambda),\mathrm{actWCbHom}_{AI},\xi_U)$ satisfies $XiOK$.

*Proof.* The first condition, stability of $AinfSub(\lambda)$ under the action, follows from Lemma 63: the action on an element $\mathrm{inclW}(a)$ is $\mathrm{inclW}(\mathrm{actWHom}(g)a)$, which again lies in the image of $\mathrm{inclW}$. The second condition is $\xi_U\in AinfSub(\lambda)$, by construction. For the third, write $\mathrm{inclW}_\lambda=\mathrm{inclW}$. Apply Lemma 66 to $g$ with $a=\xi_{AI}$ to obtain $b$ with $\mathrm{actWHom}(g)\xi_{AI}=\xi_{AI} b$. Apply Lemma 66 to $g^{-1}$ with $a=\xi_{AI}$ to obtain $b'$ with $\mathrm{actWHom}(g^{-1})\xi_{AI}=\xi_{AI} b'$. Applying $\mathrm{actWHom}(g)$ to the second equality and substituting the first gives $\xi_{AI}=\xi_{AI}\cdot(b\cdot \mathrm{actWHom}(g)b')$ in $A_{\inf}$. Applying $\mathrm{inclW}_\lambda$ and cancelling the unit $\mathrm{inclW}_\lambda(\xi_{AI})$ yields $\mathrm{inclW}_\lambda(b)\cdot \mathrm{inclW}_\lambda(\mathrm{actWHom}(g)b')=1$ in $WC_b$. Hence $u=\mathrm{inclW}_\lambda(b)$ is a unit of $WC_b$ with inverse $\mathrm{inclW}_\lambda(\mathrm{actWHom}(g)b')$, and both $u$ and $u^{-1}$ lie in $AinfSub(\lambda)$. Using Lemma 63, $\mathrm{actWCbHom}_{AI}(g)\xi_U=u\xi_U$.

<!-- lean: Formalism.MainNotions.LocalSituation.xiOK_res -->
**Corollary 68 (Restriction to a finite Galois subgroup).** For every finite extension $K$, the triple $(AinfSub(\lambda),\mathrm{actWCbHom}_{AI}\circ \mathrm{subtype}_{GK(K)},\xi_U)$ satisfies $XiOK$.

*Proof.* Restrict the three conditions of Theorem 67 from $G_{\mathbb Q_\lambda}$ to the subgroup $GK(K)$. Stability, membership, and the existence of the unit are inherited under restriction.

## Theta data and ties

<!-- lean: Formalism.MainNotions.LocalSituation.ThetaL -->
**Definition 69 (Theta datum $\Theta_L$).** For a prime $\lambda$, a local prime $P$ (with period-ring element $t_{B,P}\in B_P$, embedding $\iota_{B,P}:B_P\to B_{\mathrm dR,P}$, and Galois action $\mathrm{actQdR}_P$), and an $A_{\inf}$-datum $AI$ (with map $\iota_{A,AI}:A_{\inf}\to B_P$, Galois action $\mathrm{actC}_{AI}$ on $\mathbb C_\lambda$, tilt element $\varepsilon_{AI}$, and $\mu_{AI}=\mathrm{Teich}(\varepsilon_{AI})-1$), a Theta datum consists of a map
$$\theta:B_{\mathrm dR,P}\to \mathbb C_\lambda$$
such that:
1. $\theta(1)=1$;
2. $\theta$ is additive and multiplicative on $\mathrm{Fil}_0$;
3. $\theta$ maps $\mathrm{Fil}_0$ onto $\mathbb C_\lambda$;
4. for $x\in \mathrm{Fil}_0$, $\theta(x)=0$ if and only if $x\in \mathrm{Fil}_1$;
5. $\theta(\mathrm{actQdR}_P(g)x)=\mathrm{actC}_{AI}(g)(\theta(x))$ for all $g$ and $x\in \mathrm{Fil}_0$;
6. $\theta$ restricts to the identity on $\mathbb Q_\lambda^{\mathrm{alg}}$;
7. $\lVert \theta(\iota_{B,P}(\iota_{A,AI}(a)))\rVert\le 1$ for all $a\in A_{\inf}$;
8. the Teichmüller approximation estimate holds: if the zeroth tilt coefficient of $x$ equals the reduction of $y$, then
$$\lVert \theta(\iota_{B,P}(\iota_{A,AI}(\mathrm{Teich}(x))))-y\rVert\le \lVert \lambda\rVert;$$
9. the filtration successor relation holds: $x\in \mathrm{Fil}_{a+1}$ if and only if $x=\iota_{B,P}(t_{B,P})y$ for some $y\in \mathrm{Fil}_a$;
10. $\iota_{B,P}(\iota_{A,AI}(\mu_{AI}))-\iota_{B,P}(t_{B,P})\in \mathrm{Fil}_2$.

<!-- lean: Formalism.MainNotions.LocalSituation.Ties -->
**Definition 70 (Global tie datum).** For a local theory $LT$, a family of $A_{\inf}$-data $AI$, a global Wach datum $HW$, and a family $E$ of local étale situations, a tie datum consists of, for every prime $\lambda$, a Theta datum $\Theta_L$ for $LT(\lambda)$ and $AI(\lambda)$.

## Logarithmic character and local lifting condition

<!-- lean: Formalism.MainNotions.LocalSituation.zlMod -->
**Definition 71 ($\mathbb Z_\lambda$-module structure on a lattice).** For a finite extension $LL$ and a lattice $T$ over $LL$, its underlying $O_{LL}$-module $T_T$ is a module over $\mathbb Z_\lambda$ via the algebra map $\mathbb Z_\lambda\to O_{LL}$.

<!-- lean: Formalism.MainNotions.LocalSituation.actTZ -->
**Definition 72 ($\mathbb Z_\lambda$-linear action $actTZ$).** For a finite extension $LL$ and a lattice $T$, the group action on $T_T$ is $\mathbb Z_\lambda$-linear for the module structure of Definition 71, and is denoted $actTZ$. It is a monoid homomorphism $G\to \mathrm{End}_{\mathbb Z_\lambda}(T_T)$.

<!-- lean: Formalism.MainNotions.LocalSituation.logZl -->
**Definition 73 (Logarithm $logZ_\lambda$).** For a prime $\lambda$ and $u\in\mathbb Q_\lambda$, define
$$logZ_\lambda(u)=
\frac{\sum_{k=0}^{\infty}(-1)^k(u^{\lambda(\lambda-1)}-1)^{k+1}/(k+1)}
{\lambda(\lambda-1)}.$$

<!-- lean: Formalism.MainNotions.LocalSituation.logChi -->
**Definition 74 (Logarithmic character $log\chi$).** For a local theory $LT$, let $\chi_Q:G_{\mathbb Q_\lambda}\to\mathbb Q_\lambda^\times$ be the $\lambda$-adic cyclotomic character of the local prime $LT(\lambda)$. For $g\in G_{\mathbb Q_\lambda}$, define $log\chi(g)$ to be the element of $\mathbb Z_\lambda$ equal to $logZ_\lambda(\chi_Q(g))$ if its norm is at most $1$, and $0$ otherwise.

<!-- lean: Formalism.MainNotions.LocalSituation.LLat -->
**Definition 75 (Local lifting condition $LLat$).** Let $LT$ be a local theory, $HW$ a global Wach datum, $AI$ a family of $A_{\inf}$-data, $C\in\mathbb R$, $\lambda$ a prime, $K$ a finite extension, $s\in\mathbb N$, $LL$ a finite extension, $h$ a goodness datum, and $E$ an étale situation (with comparison datum $\mathrm{tie}_E$). Let $\mathcal S=\mathrm{sit}(LT,HW,\lambda,AI(\lambda),K,s,LL,h)$. The condition $LLat(LT,HW,AI,C,\lambda,K,s,LL,h,E)$ asserts that for all natural numbers $M_0,h_0$, all lattices $T$, and all integers $a<b$, if $HypW_{\mathcal S,\mathrm{tie}_E}(T,M_0,h_0)$ holds, then, with
$$m=m_N(\lambda,s,M_0+h_0),\qquad
c=c_{LL}\bigl(\lambda,m,v_{\ell_{\mathcal S}}^{\mathbb N}(d_{j,\mathcal S}(m))-v_{\ell_{\mathcal S}}^{\mathbb N}(d_{\mathcal S}),J_{\mathcal S}(T),a,b\bigr),$$
and with $\rho_X$ the representation $\mathrm{repX}(actTZ, xiOK\_res, a,b)$ on $T_T\otimes_{\mathbb Z_\lambda}\mathcal Q_{a,b}$ equipped with the $\lambda$-adic topology, the following three assertions hold:
1. the cocycles are torsion-killed: $TorsKilledBy(\rho_X,\lambda,\lambda^c)$;
2. for every $hh\in\mathbb N$, if every $u\in J_{\mathcal S}(T)$ satisfies $-hh\le u\le hh$, if $-hh\le a$, $b\le hh$, and if $M_0+h_0\le 2hh$, then
$$c\le m+(b-a)\left(3+\#J_{\mathcal S}(T)\left(m+\log_\lambda(2hh)\right)\right),
\qquad
m\le 2s+\log_\lambda(2hh)+2;$$
3. for every continuous cocycle $y:G_{\mathcal S}\to T_T\otimes_{\mathbb Z_\lambda}\mathcal Q_{a,b}$, there exist an element $z$ fixed by $\rho_X$ and an integer $k\in\mathbb N$ such that the function
$$g\longmapsto \lambda^k\cdot\left(
\lambda^{\max\{0,\,\lceil C c\log(2(b-a))\rceil\}}\cdot y(g)
-\log\chi(g)\cdot z
\right)$$
is a coboundary for $\rho_X$.

For a global datum $D$, we write $\mathrm{loc}_D$ for its local theory, $\mathrm{locA}_D$ for its family of $A_{\inf}$-data, $B_{D,\lambda}$ and $B_{\mathrm dR,D,\lambda}$ for the period rings of $\mathrm{loc}_D(\lambda)$, and $\mathrm{PD}_{D,\lambda}(K)$ for the period datum of $\mathrm{loc}_D(\lambda)$ at a finite extension $K$. For a family $E$ (or $F$) of local étale situations, we write $E_\lambda(K,s,LL,h)$ (or $F_\lambda(K,s,LL,h)$) for the local étale situation at $(\lambda,K,s,LL,h)$, and $\mathrm{tie}_{F,\lambda}(K,s,LL,h)$ for its comparison datum.

<!-- lean: Formalism.MainNotions.LocalSituation.LocalLiftingAinfEtale -->
**Definition 76 (Local lifting over $A_{\inf}$, étale form).** For a global datum $D$, a family of $A_{\inf}$-data $AI$, a global Wach datum $HW$, a family $E$ of local étale situations, and a constant $C\in\mathbb R$, the proposition $LocalLiftingAinfEtale(D,AI,HW,E,C)$ asserts that for every prime $\lambda$, finite extension $K$, natural number $s$, finite extension $LL$, and goodness datum $h$, the local lifting condition $LLat$ holds for the local situation $\mathrm{sit}(\mathrm{loc}_D,HW,\lambda,AI(\lambda),K,s,LL,h)$ and the local étale situation $E_\lambda(K,s,LL,h)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Conclusion1 -->
**Definition 77 (Conclusion 1).** For a global datum $D$, a family of $A_{\inf}$-data $AI$, and $C\in\mathbb R$, the proposition $Conclusion1(D,AI,C)$ asserts that for every global Wach datum $HW$ and every family $E$ of local étale situations, the local lifting condition $LocalLiftingAinfEtale(D,AI,HW,E,C)$ holds.

<!-- lean: Formalism.MainNotions.LocalSituation.LocalLiftingWachEtale -->
**Definition 78 (Local lifting for the Wach étale family).** For a global datum $D$, a global Wach datum $HW$, a family $F$ of local étale situations over $\mathrm{locA}_D$, and $C\in\mathbb R$, the proposition $LocalLiftingWachEtale(D,HW,F,C)$ is the specialization of $LocalLiftingAinfEtale$ with $AI=\mathrm{locA}_D$ and $E=F$.

<!-- lean: Formalism.MainNotions.LocalSituation.Conclusion2 -->
**Definition 79 (Conclusion 2).** For a global datum $D$, a global Wach datum $HW$, and a family $F$ of local étale situations over $\mathrm{locA}_D$, the proposition $Conclusion2(D,HW,F)$ asserts that for every prime $\lambda$, finite extension $K$, natural number $s$, finite extension $LL$, and goodness datum $h$, the invariant-killing statement $H0at$ holds for the canonical local situation $\mathrm{sit}(\mathrm{loc}_D,HW,\lambda,\mathrm{locA}_D(\lambda),K,s,LL,h)$ and the comparison datum $\mathrm{tie}_{F,\lambda}(K,s,LL,h)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Conclusion4 -->
**Definition 80 (Conclusion 4).** For $D,HW,F$ as above, the proposition $Conclusion4(D,HW,F)$ asserts that for every local datum $(\lambda,K,s,LL,h)$, \(TBat\) holds for the canonical local situation and the comparison datum \(\mathrm{tie}_{F,\lambda}(K,s,LL,h)\), and \(TBeAt\) holds for the canonical local situation.

<!-- lean: Formalism.MainNotions.LocalSituation.Conclusion5 -->
**Definition 81 (Conclusion 5).** For a global datum $D$, the proposition $Conclusion5(D)$ asserts that for every prime $\lambda$ and every finite extension $K$, the conjunction $bkAll$ (Definition 40) holds for the period datum $\mathrm{PD}_{D,\lambda}(K)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Conclusion6 -->
**Definition 82 (Conclusion 6).** For $D,HW,F$ as above, the proposition $Conclusion6(D,HW,F)$ asserts that for every local datum $(\lambda,K,s,LL,h)$, the following four conditions hold: $HerrAat$ for the local situation; $HerrAsat$ for the local situation; the naturality condition $ClNat$ for the Wach datum $W=W_{HW,\lambda}(K,s,LL,h)$ (asserting that for every lattice homomorphism $f:T\to T'$ and compatible Herr $(\varphi,\gamma)$-cocycles $pr,pr'$ with $pr'=(\mathrm{map}_W(f)(pr_1),\mathrm{map}_W(f)(pr_2))$, one has $\mathrm{H1map}(f|_{GKs})(cl(T)(pr))=cl(T')(pr')$ in the lattice cohomology of $T'$ restricted to $GKs$); and $HerrBat$ for the local situation and the comparison datum $\mathrm{tie}_{F,\lambda}(K,s,LL,h)$.

## Admitted hypotheses and final conditional statements

<!-- lean: Formalism.MainNotions.LocalSituation.adm1 -->
**Definition 83 (Admission 1).** For a global datum $D$, the proposition $adm1(D)$ asserts that for every prime $\lambda$ and finite extension $K$, with period rings \(B=B_{D,\lambda}\) and \(B_{\mathrm dR}=B_{\mathrm dR,D,\lambda}\) and period datum \(\mathrm{PD}=\mathrm{PD}_{D,\lambda}(K)\), for every $u\in B$ and $w\in B_{\mathrm dR}$, there exist $x\in B$ and $y\in B_{\mathrm dR}$ with $y\in \mathrm{Fil}_0$, \(x-\varphi(x)=u\), and \(\iota(x)-y=w\).

<!-- lean: Formalism.MainNotions.LocalSituation.adm2 -->
**Definition 84 (Admission 2: local Tate duality).** For a global datum $D$, $adm2(D)$ is the local Tate duality statement $LocalTateDualityK$: for every prime $\lambda$, every finite extension $K/\mathbb Q_\lambda$ inside an algebraic closure $\overline{\mathbb Q}_\lambda$, every integer $r>0$, and every finite discrete $(\mathbb Z/\lambda^r\mathbb Z)$-module $M$ with a continuous action $\rho$ of $G_K$:
1. $H^2(G_K, (\mathbb Z/\lambda^r\mathbb Z)(1))\cong \mathbb Z/\lambda^r\mathbb Z$ as $(\mathbb Z/\lambda^r\mathbb Z)$-modules, where the twist is by the mod-$\lambda^r$ cyclotomic character;
2. the cup-product pairings between $H^0(G_K,M)$ and $H^2(G_K,M^\vee(1))$, between $H^1(G_K,M)$ and $H^1(G_K,M^\vee(1))$ (in both arguments), and between $H^2(G_K,M)$ and $H^0(G_K,M^\vee(1))$ are bijective.

<!-- lean: Formalism.MainNotions.LocalSituation.adm3 -->
**Definition 85 (Admission 3: local Tate top degree).** For a global datum $D$, $adm3(D)$ asserts that for every prime $\lambda$ and finite extension $K$, the local Tate top-degree condition holds for the period datum $\mathrm{PD}_{D,\lambda}(K)$: namely, for every good open pair $(LL,O)$ over $\mathbb Q_\lambda$ and every $O$-lattice $L_1$ in the cyclotomic representation $LL(1)$ whose underlying $O$-module is the image of $O$ in $LL$, there is an $O$-linear isomorphism $H^2(G_K, LL/L_1)\cong LL/L_1$.

<!-- lean: Formalism.MainNotions.LocalSituation.ArchimedeanSignatureMatching -->
**Definition 86 (Archimedean signature matching).** For a global datum $D$, the proposition $ArchimedeanSignatureMatching(D)$ is the local Euler-characteristic statement $LocalEulerCharK$: for every prime $\lambda$, every finite extension $K/\mathbb Q_\lambda$ inside $\overline{\mathbb Q}_\lambda$, every integer $r>0$, and every finite discrete $(\mathbb Z/\lambda^r\mathbb Z)$-module $M$ with a continuous action $\rho$ of $G_K$,
$$\#H^1(G_K,M)=\#H^0(G_K,M)\cdot \#H^2(G_K,M)\cdot (\#M)^{[K:\mathbb Q_\lambda]}.$$

<!-- lean: Formalism.MainNotions.LocalSituation.adm5 -->
**Definition 87 (Admission 5: Tate filtered invariants).** For a global datum $D$, $adm5(D)$ asserts that for every prime $\lambda$ and finite extension $K$, the Tate filtered invariants condition $TateFilteredInvariants$ (Definition 41) holds for $\mathrm{PD}_{D,\lambda}(K)$.

<!-- lean: Formalism.MainNotions.LocalSituation.adm6 -->
**Definition 88 (Admission 6: continuity).** For a global datum $D$, $adm6(D)$ asserts that for every prime $\lambda$ and finite extension $K$, the continuity core $contCore$ (Definition 42) holds for $\mathrm{PD}_{D,\lambda}(K)$.

<!-- lean: Formalism.MainNotions.LocalSituation.adm7 -->
**Definition 89 (Admission 7: finiteness).** For a global datum $D$, $adm7(D)$ asserts that for every prime $\lambda$ and finite extension $K$, the finiteness core $fontCore$ (Definition 43) holds for $\mathrm{PD}_{D,\lambda}(K)$.

<!-- lean: Formalism.MainNotions.LocalSituation.adm8 -->
**Definition 90 (Admission 8: dual core conditions).** For a global datum $D$, $adm8(D)$ asserts that for every prime $\lambda$ and finite extension $K$, both the de Rham dual core $drDualCore$ (meaning that for every good open pair $(LL,O)$, every pair of representations $A,A'$, and every pairing $P:V_A\to_{LL} V_{A'}\to_{LL} LL$ satisfying $\mathrm{IsDual1}(\mathrm{PD}_{D,\lambda}(K),\rho_A,\rho_{A'},P)$, if $A$ is de Rham then $A'$ is de Rham) and the filtered dual core $filDualCore$ (Definition 44) hold for $\mathrm{PD}_{D,\lambda}(K)$.

<!-- lean: Formalism.MainNotions.LocalSituation.adm9 -->
**Definition 91 (Admission 9: naturality and decomposition).** For a global datum $D$, a global Wach datum $HW$, and a family $F$ of local étale situations over $\mathrm{locA}_D$, $adm9(D,HW,F)$ asserts that for every local datum $(\lambda,K,s,LL,h)$, the top naturality condition $FNatW$ (Definition 34) holds and the decomposition condition $DecW$ (Definition 35) holds for the canonical local situation and the comparison datum $\mathrm{tie}_{F,\lambda}(K,s,LL,h)$.

<!-- lean: Formalism.MainNotions.LocalSituation.admitted -->
**Definition 92 (Admitted hypotheses).** For $D,HW,F$, the proposition $admitted(D,HW,F)$ is the conjunction of $adm1(D)$, $adm2(D)$, $adm3(D)$, $ArchimedeanSignatureMatching(D)$, $adm5(D)$, $adm6(D)$, $adm7(D)$, $adm8(D)$, and $adm9(D,HW,F)$.

<!-- lean: Formalism.MainNotions.LocalSituation.Stmt -->
**Definition 93 (Main conditional statement).** For $D,HW,F$, the proposition $Stmt(D,HW,F)$ is the implication
$$admitted(D,HW,F)\Longrightarrow
Conclusion2(D,HW,F)\land Conclusion4(D,HW,F)\land Conclusion5(D)\land Conclusion6(D,HW,F).$$

<!-- lean: Formalism.MainNotions.LocalSituation.LocalLiftingPackage -->
**Definition 94 (Local lifting package).** For $D,HW,F$ and $C\in\mathbb R$, the proposition $LocalLiftingPackage(D,HW,F,C)$ is the implication
$$admitted(D,HW,F)\Longrightarrow
LocalLiftingWachEtale(D,HW,F,C)\land Conclusion2(D,HW,F)\land Conclusion4(D,HW,F)\land Conclusion5(D)\land Conclusion6(D,HW,F).$$

<!-- lean: Formalism.MainNotions.LocalSituation.LocalLiftingUniformConstant -->
**Definition 95 (Uniform local lifting constant).** The proposition $LocalLiftingUniformConstant$ asserts that there exists $C\in\mathbb R$ such that for every global datum $D$, every global Wach datum $HW$, and every family $F$ of local étale situations over $\mathrm{locA}_D$, the local lifting package $LocalLiftingPackage(D,HW,F,C)$ holds.
