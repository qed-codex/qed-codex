---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/GlobalSectionsRankAlgClosed.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement-only interface for a collection of arithmetic-geometric assertions about polarized abelian schemes, their theta groups, line-bundle data, base change, quotients, and unramified extensions of complete discrete valuation rings. The central object is the structure proposition collecting all of these assertions. The module also defines three auxiliary constructions used in the statements: a base-change point, the corresponding morphism to the restricted base scheme, and a pushforward construction along a base change. None of the propositions in this module is proved here; each named assertion is stated without proof.

We use the following terminology and conventions. Throughout, we denote an $S$-scheme and its underlying scheme by the same letter unless the distinction is needed. For a scheme $X$ and an open subset $U\subseteq X$, $\Gamma(X,U)$ denotes the ring of sections $\mathcal O_X(U)$, $\Gamma(X)=\Gamma(X,X)$ denotes the ring of global sections, and $\Gamma(X,U)^\times$ denotes the group of units. A *line-bundle descent datum* $L=(I,(U_i)_{i\in I},(g_{ij})_{i,j\in I})$ on $X$ consists of an index set $I$, open subsets $U_i\subseteq X$, and transition units $g_{ij}\in\Gamma(X,U_i\cap U_j)^\times$. It satisfies the *line-bundle condition* when the $U_i$ cover $X$, $g_{ii}=1$, and $g_{ij}g_{jk}=g_{ik}$ on triple intersections. A *section* $s=(s_i)_{i\in I}$ of $L$ is a family $s_i\in\Gamma(X,U_i)$ with $s_i=g_{ij}s_j$ on $U_i\cap U_j$; its *nonvanishing locus* is the open subset $D(s)=\bigcup_{i\in I} D(s_i)\subseteq X$, where $D(s_i)\subseteq U_i$ is the basic open where $s_i$ does not vanish. A *generator* of $L$ is a family of units $u_i\in\Gamma(X,U_i)^\times$; it is *compatible* when $u_i=g_{ij}u_j$ on $U_i\cap U_j$.

For a finite family of morphisms $\varphi_k:Y\to X$ and integer weights $\varepsilon_k$ ($k\in K$), the *linear-combination datum* $L(\varphi,\varepsilon)$ on $Y$ has index set $I^K$, chart opens $W_j=\bigcap_{k\in K}\varphi_k^{-1}(U_{j(k)})$, and transition units $\prod_{k\in K}(\varphi_k^* g_{j(k),j'(k)})^{\varepsilon_k}$. An index function $j:K\to I$ is *coherent* (with respect to $\varphi$) if $\varphi_{k_1}=\varphi_{k_2}$ implies $j(k_1)=j(k_2)$ for all $k_1,k_2\in K$. Two generators $u$ of $L(\varphi,\varepsilon)$ and $u'$ of $L(\varphi',\varepsilon')$ on $Y$ are *correlated* if, for every pair of coherent index functions $j:K\to I$ and $j':K'\to I$ that agree whenever the corresponding morphisms coincide (i.e., $\varphi_k=\varphi'_{k'}$ implies $j(k)=j'(k')$), the restrictions of $u_j$ and $u'_{j'}$ to $W_j\cap W'_{j'}$ are equal. An *isomorphism* of line-bundle descent data $L\to M$ is a generator of $M/L$ (the quotient datum with transition units $g^M_{ii'}(g^L_{jj'})^{-1}$), and it is *compatible* if it is a compatible generator of $M/L$.

For a scheme $S$, we write $1_S$ for $S$ viewed as the terminal $S$-scheme via the identity morphism. For an $S$-scheme $T$ and an open subset $V\subseteq T$, we write $T|_V$ for $V$ viewed as an $S$-scheme via $V\hookrightarrow T\to S$, and $j_V:T|_V\hookrightarrow T$ for the inclusion. For a group scheme $A$ over $S$, let $e_A:1_S\to A$ be its unit section, $[n]_A:A\to A$ multiplication by $n$ (written $x\mapsto x^n$ in multiplicative notation for $T$-points), and $A_U\subseteq A$ the preimage of an open $U\subseteq S$ under the structure morphism $A\to S$. For an $S$-morphism $x:T\to A$, let $t_x:T\times_S A\to A$ be translation by $x$, sending $(t,a)\mapsto x(t)\cdot a$, and let $\tilde t_x:T\times_S A\to T\times_S A$ be $(t,a)\mapsto (t,x(t)\cdot a)$. For an integer $a$, let $L_T^{\otimes a}$ denote the linear-combination datum on $T\times_S A$ obtained by pulling back $L$ along the second projection $\operatorname{pr}_2:T\times_S A\to A$ with weight $a$. Its *module of sections* $\mathcal S(A,L,a,T)$ is the $\Gamma(T)$-submodule of $\prod_j\Gamma(T\times_S A,W_j)$ consisting of all sections of $L_T^{\otimes a}$, with $\Gamma(T)$-module structure via pullback along the first projection $\operatorname{pr}_1:T\times_S A\to T$; we write $[s]\in\mathcal S(A,L,a,T)$ for the element corresponding to a section $s$ of $L_T^{\otimes a}$. For an open $U\subseteq S$ and a natural number $N$, let $L_U^{\otimes N}$ denote the $N$-th tensor power of $L$ restricted to $A_U$, formed as the linear-combination datum on $A_U$ with index set $\{0,\dots,N-1\}$, all morphisms equal to the inclusion $A_U\hookrightarrow A$, and all weights equal to $1$.

For an integer $k$ and $x:T\to A$, the *theta datum* $\Theta(A,L,k,x)$ on $T\times_S A$ is the linear-combination datum of $L$ along $(\operatorname{pr}_2, t_x)$ with weights $(k,-k)$. A *theta-group element* of level $k$ over $T$ is a pair $\theta=(x,\varphi)$ consisting of a $T$-point $x:T\to A$ and a compatible generator $\varphi$ of $\Theta(A,L,k,x)$. Given sections $s,s'$ of $L_T^{\otimes k}$, we say that *$s'$ is the action of $\theta$ on $s$* if, on every chart open $W_j$ of $\Theta(A,L,k,x)$ indexed by $j=(j_0,j_1)$, the restriction of $s'_{j_0}$ equals $\varphi_j$ times the pullback of $s_{j_1}$ along $\tilde t_x$. A theta-group element $\theta=(x,\varphi)$ of level $k$ is a *symmetric $n$-th lift* of $x$ if its $n$-fold power generator is correlated with the unit generator $1$ and there exists a generator $\nu$ witnessing symmetry with respect to inversion, correlated with $1$. Given a section $s$ of $L_T^{\otimes a}$, a $T$-point $z:T\to A$, a generator $\tau$ of $z^*L^{\otimes a}$ (weight $a$), and a global section $v\in\Gamma(T)$, we say that *$v$ is the value of $s$ at $z$ relative to $\tau$* if, on every chart open, the pullback of $s$ along the graph section $(\mathrm{id}_T,z):T\to T\times_S A$ equals $v$ times the local unit of $\tau$.

A *polarized abelian variety datum* $P=(A,g,L)$ over $S$ consists of an abelian scheme $A$ over $S$ that is smooth of relative dimension $g$ and a line-bundle descent datum $L$ on $A$ satisfying the line-bundle, rigidification, symmetry, relative ampleness, and trivial-polarization-kernel conditions. A *rigidified line-bundle datum* $R=(L,r)$ on a group scheme $G$ over $S$ consists of a line-bundle datum $L$ on $G$ together with a compatible generator $r$ of $e_G^*L$. A *cubical structure* $c$ on $R$ is a compatible generator $t_c$ of the theta datum on $G^3$ (using partial-sum morphisms over subsets $J\subseteq\{0,1,2\}$ with weights $(-1)^{3-|J|}$) satisfying the three face identities, the two symmetry-swap identities, and the cocycle identity on $G^4$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GlobalSectionsRankAlgClosed -->
**Definition 1 (Rank of global theta sections over an algebraically closed field).** The proposition asserts (without proof) that for every algebraically closed field $k$, every polarized abelian variety datum $P=(A,g,L)$ over $\operatorname{Spec} k$, and every integer $n\ge 1$,
$$
\operatorname{rank}_{\Gamma(\operatorname{Spec} k)}\bigl(\mathcal S(A,L,n,1_{\operatorname{Spec} k})\bigr)=n^{g}.
$$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.baseAt -->
**Definition 2 (Base-change point).** Let $S$ be a scheme, let $V\subseteq S$ be an open subset, let $R$ be a commutative ring, and let $t:\operatorname{Spec} R\to 1_S|_V$ be a scheme morphism. The *base-change point* $\operatorname{baseAt}(t)$ is the $S$-scheme $\operatorname{Spec} R$ whose structure morphism is the composite $\operatorname{Spec} R\xrightarrow{t} 1_S|_V\hookrightarrow S$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.homAt -->
**Definition 3 (Morphism from the base-change point).** With the notation of Definition 2, $\operatorname{homAt}(t):\operatorname{baseAt}(t)\to 1_S|_V$ is the $S$-morphism whose underlying scheme morphism is $t$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeSt -->
**Definition 4 (Base change of theta sections).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, every integer $n\ge 1$, and every point $p\in S$, there exist an open neighborhood $V\subseteq S$ of $p$ and sections $b_0,\dots,b_{n^g-1}$ of $L_{1_S|_V}^{\otimes n}$ on $1_S|_V\times_S A$ such that the following holds: for every commutative ring $R$, every morphism $t:\operatorname{Spec} R\to 1_S|_V$, and every family $b'_0,\dots,b'_{n^g-1}$ of sections of $L_{\operatorname{baseAt}(t)}^{\otimes n}$ on $\operatorname{baseAt}(t)\times_S A$ such that each $b'_i$ is the pullback of $b_i$ along $\operatorname{homAt}(t)\times_S \mathrm{id}_A$, the classes $[b'_0],\dots,[b'_{n^g-1}]$ form a $\Gamma(\operatorname{baseAt}(t))$-basis of $\mathcal S(A,L,n,\operatorname{baseAt}(t))$ (they are linearly independent and span the module).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.VeryAmpleAt -->
**Definition 5 (Very ampleness at level $N$).** Let $A$ be a group scheme over $S$, let $L$ be a line-bundle descent datum on $A$, and let $N\in\mathbb N$. The property that $L$ is *very ample at level $N$* asserts that for every affine open $U\subseteq S$, there exist $M\in\mathbb N$ and sections $s_0,\dots,s_M$ of $L_U^{\otimes N}$ on $A_U$ such that:
1. the nonvanishing loci $D(s_i)$ cover $A_U$;
2. each $D(s_i)$ is an affine open subscheme of $A_U$;
3. for each $i$, there exist regular functions $r_{i,0},\dots,r_{i,M}\in\Gamma(A_U,D(s_i))$ such that $(s_j)_k = r_{i,j}(s_i)_k$ on $D(s_i)\cap W_k$ for every $j$ and every chart open $W_k$ of $L_U^{\otimes N}$, and the $\Gamma(S,U)$-algebra homomorphism $\Gamma(S,U)[X_0,\dots,X_M]\to\Gamma(A_U,D(s_i))$ sending $X_j\mapsto r_{i,j}$ is surjective.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GeneratedAt -->
**Definition 6 (Generation by sections at level $N$).** Let $A$ be a group scheme over $S$, let $L$ be a line-bundle descent datum on $A$, and let $N\in\mathbb N$. The property that $L$ is *generated by sections at level $N$* asserts that for every affine open $U\subseteq S$, there exist $M\in\mathbb N$ and sections $s_0,\dots,s_M$ of $L_U^{\otimes N}$ on $A_U$ whose nonvanishing loci $D(s_i)$ cover $A_U$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.AmpleSt -->
**Definition 7 (Ampleness assertion).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, and every integer $n\ge 4$, $L$ is both generated by sections at level $n$ (Definition 6) and very ample at level $n$ (Definition 5).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.KerPowSt -->
**Definition 8 (Kernel of the power map).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, every integer $N\ge 1$, every $S$-scheme $T$, and every $S$-morphism $x:T\to A$, one has $x^N=1$ if and only if every point $p\in T$ has an open neighborhood $V\subseteq T$ such that the pullback of $\Theta(A,L,N,x)$ to $\operatorname{pr}_1^{-1}(V)\subseteq T\times_S A$ admits a compatible generator.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.MulPullSt -->
**Definition 9 (Generator for the multiplication pullback).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, and every natural number $n$, the linear-combination datum of $L$ along $(\mathrm{id}_A, [n]_A)$ with weights $(n^2,-1)$ admits a compatible generator.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.MulNSt -->
**Definition 10 (Properties of multiplication by $n$).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, and every integer $n\ge 1$:
1. $[n]_A:A\to A$ is finite, flat, and surjective;
2. if $n$ is a unit in $\Gamma(S)$, then $[n]_A$ is étale;
3. for every algebraically closed field $k$ and every geometric point $t:\operatorname{Spec} k\to S$ with $n\ne 0$ in $k$, the cardinality of the $n$-torsion subgroup $\{x:\operatorname{Spec} k\to A\text{ over }S\mid x^n=1\}$ is $n^{2g}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.CubeSt -->
**Definition 11 (Cubical structures).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, and every rigidified line-bundle datum $R=(L_R,r_R)$ on $A$ with $L_R=L$, the set of cubical structures on $R$ is nonempty, and for any two cubical structures $c,c'$ on $R$, their theta generators $t_c$ and $t_{c'}$ are correlated.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SquareSt -->
**Definition 12 (Square relation).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, every $S$-scheme $T$, all $S$-morphisms $x,y:T\to A$, and every point $p\in T$, there exist an open neighborhood $V\subseteq T$ of $p$ and a compatible generator of the pullback to $\operatorname{pr}_1^{-1}(V)\subseteq T\times_S A$ of the linear-combination datum of $L$ along $(t_{xy}, \operatorname{pr}_2, t_x, t_y)$ with weights $(1,1,-1,-1)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.RigiditySt -->
**Definition 13 (Rigidity).** The proposition asserts (without proof) that for every scheme $S$, every pair of abelian schemes $A,B$ over $S$, and every $S$-morphism $f:A\to B$, if $f\circ e_A = e_B$, then $f$ is a homomorphism of group schemes.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.WeilSt -->
**Definition 14 (Weil pairing).** Let $S$ be a locally noetherian scheme, $P=(A,g,L)$ a polarized abelian variety datum over $S$, $k\in\mathbb N$, and $T$ an $S$-scheme. Recall that the Weil pairing relation $e_k(x,y)=c$ (for $x,y:T\to A$ and $c\in\Gamma(T)^\times$) means that locally on $T$, theta-group lifts of $x$ and $y$ of level $k$ exist and every pair of such lifts has commutator equal to the pullback of $c$. The proposition asserts (without proof) four properties:
1. for all $k$-torsion points $x,y:T\to A$, there is a unique unit $c\in\Gamma(T)^\times$ with $e_k(x,y)=c$;
2. multiplicativity in the first variable: if $e_k(x,y)=c$ and $e_k(x',y)=c'$, then $e_k(xx',y)=cc'$;
3. alternating property: if $x^k=1$, then $e_k(x,x)=1$;
4. compatibility across levels: if $kl$ is a unit in $\Gamma(T)$, $x^{kl}=1$, and $y^k=1$, then for every $c\in\Gamma(T)^\times$, $e_{kl}(x,y)=c$ if and only if $e_k(x^l,y)=c$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.WeilNondegSt -->
**Definition 15 (Nondegeneracy of the Weil pairing).** The proposition asserts (without proof) that for every algebraically closed field $K$, every polarized abelian variety datum $P=(A,g,L)$ over $\operatorname{Spec} K$, every $k\in\mathbb N$ with $k\ne 0$ in $K$, and every $k$-torsion point $x:1_{\operatorname{Spec} K}\to A$, if $e_k(x,y)=1$ for every $k$-torsion point $y:1_{\operatorname{Spec} K}\to A$, then $x=1$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SymLiftSt -->
**Definition 16 (Symmetric theta lifts).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, every odd natural number $k$ that is a unit in $\Gamma(S)$, every $S$-scheme $T$, and every $k$-torsion point $x:T\to A$:
1. every point $p\in T$ has an open neighborhood $V\subseteq T$ over which there exists a theta-group element $\theta$ of level $k$ that is a symmetric $k$-th lift of $x\circ j_V:T|_V\to A$;
2. for any two theta-group elements $\theta=(x_1,\varphi_1)$ and $\theta'=(x_2,\varphi_2)$ of level $k$ over $T$ that are symmetric $k$-th lifts of $x$, the generators $\varphi_1$ and $\varphi_2$ are correlated.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.IrredSt -->
**Definition 17 (Irreducibility of the theta representation).** The proposition asserts (without proof) that for every algebraically closed field $K$, every polarized abelian variety datum $P=(A,g,L)$ over $\operatorname{Spec} K$, and every natural number $k$ with $k=1$ or $k\ge 4$ and $k\ne 0$ in $K$, if $W\subseteq\mathcal S(A,L,k,1_{\operatorname{Spec} K})$ is a $\Gamma(\operatorname{Spec} K)$-submodule that is invariant under the theta-group action—meaning that whenever $\theta$ is a theta-group element of level $k$ over $1_{\operatorname{Spec} K}$, $s,s'$ are sections of $L_{1_{\operatorname{Spec} K}}^{\otimes k}$ such that $s'$ is the action of $\theta$ on $s$, and $[s]\in W$, one has $[s']\in W$—then $W=0$ or $W=\mathcal S(A,L,k,1_{\operatorname{Spec} K})$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GoodPtSt -->
**Definition 18 (Existence of good points).** The proposition asserts (without proof) that for every algebraically closed field $K$, every polarized abelian variety datum $P=(A,g,L)$ over $\operatorname{Spec} K$, every integer $n\ge 2$ with $n\ne 0$ in $K$, every section $s$ of $L_{1_{\operatorname{Spec} K}}^{\otimes 1}$ with $[s]\ne 0$ in $\mathcal S(A,L,1,1_{\operatorname{Spec} K})$, and every point $a:1_{\operatorname{Spec} K}\to A$, there exist an $n$-torsion point $x:1_{\operatorname{Spec} K}\to A$, a compatible generator $\tau$ of $(ax)^*L^{\otimes 1}$, and a nonzero global section $v\in\Gamma(\operatorname{Spec} K)$ such that $v$ is the value of $s$ at $ax$ relative to $\tau$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.SerreSt -->
**Definition 19 (Serre's lemma).** The proposition asserts (without proof) that for every locally noetherian scheme $S$, every polarized abelian variety datum $P=(A,g,L)$ over $S$, every integer $M\ge 3$, and every group-scheme automorphism $\sigma:A\xrightarrow{\sim} A$ over $S$, if:
1. every point of $S$ has an open neighborhood $V\subseteq S$ such that the pullback to $A_V$ of the linear-combination datum of $L$ along $(\sigma,\mathrm{id}_A)$ with weights $(1,-1)$ admits a compatible generator, and
2. $\sigma\circ x=x$ for every $S$-scheme $T$ and every $M$-torsion point $x:T\to A$,
then $\sigma=\mathrm{id}_A$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.GlobalFnsSt -->
**Definition 20 (Global functions on abelian schemes).** The proposition asserts (without proof) that for every scheme $S$ and every abelian scheme $A$ over $S$, the ring homomorphism $\Gamma(S)\to\Gamma(A)$ induced by the structure morphism $A\to S$ is bijective.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.toBase -->
**Definition 21 (Pushforward along a base change).** Let $f:S'\to S$ be a morphism of schemes, let $A$ be an $S$-scheme, let $A'$ be an $S'$-scheme, and let $g:A'\to A$ be a scheme morphism fitting into a commutative square with $f$ and the structure morphisms of $A'$ and $A$. For any $S'$-scheme $T$ and any $S'$-morphism $x:T\to A'$, the *pushforward* $\operatorname{toBase}(g,x)$ is the $S$-morphism from $T$ (viewed over $S$ via $T\to S'\xrightarrow{f} S$) to $A$ whose underlying scheme morphism is $g\circ x$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.PolBaseChangeSt -->
**Definition 22 (Base change of polarized abelian variety data).** The proposition asserts (without proof) that for every morphism of schemes $f:S'\to S$ and every polarized abelian variety datum $P=(A,g_P,L)$ over $S$, there exist a polarized abelian variety datum $P'=(A',g_{P'},L')$ over $S'$ and a scheme morphism $h:A'\to A$ forming a Cartesian square with $f$ and the structure morphisms of $A'$ and $A$, such that:
1. $g_{P'}=g_P$;
2. for every $S'$-scheme $T$ and all $S'$-morphisms $x,y:T\to A'$, $\operatorname{toBase}(h,xy)=\operatorname{toBase}(h,x)\cdot\operatorname{toBase}(h,y)$;
3. there exists a compatible isomorphism of line-bundle descent data $h^*L\to L'$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.QuotientSt -->
**Definition 23 (Quotients by finite flat subgroup schemes).** The proposition asserts (without proof) that for every noetherian commutative ring $R$, every polarized abelian variety datum $P=(A,g,L)$ over $\operatorname{Spec} R$, every finite flat group scheme $H$ over $\operatorname{Spec} R$, and every monomorphism of group schemes $i:H\hookrightarrow A$ over $\operatorname{Spec} R$, there exist an abelian scheme $A'$ over $\operatorname{Spec} R$ and a finite, flat, surjective homomorphism of group schemes $q:A\to A'$ over $\operatorname{Spec} R$ such that the square formed by $i$, the structure morphism $H\to 1_{\operatorname{Spec} R}$, $q$, and the unit section $e_{A'}:1_{\operatorname{Spec} R}\to A'$ is Cartesian.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.UnramExtSt -->
**Definition 24 (Unramified extensions of complete discrete valuation rings).** The proposition asserts (without proof) that for every complete discrete valuation ring $V$ and every finite separable field extension $k'$ of the residue field of $V$, there exist a complete discrete valuation ring $W$ and an injective, module-finite, formally unramified local homomorphism $V\to W$, together with a ring isomorphism from the residue field of $W$ to $k'$ compatible with the residue homomorphisms from $V$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Laws -->
**Definition 25 (The collected laws).** The proposition $\mathrm{Laws}$ is the conjunction of the following twenty-four assertions (all stated without proof): the global-sections rank assertion (Definition 1); the section base-change assertion (Definition 4); the ampleness assertion (Definition 7); the kernel-of-power assertion (Definition 8); the multiplication-pullback generator assertion (Definition 9); the multiplication-by-$n$ assertion (Definition 10); the cubical-structure assertion (Definition 11); the square-relation assertion (Definition 12); rigidity (Definition 13); the Weil-pairing assertion (Definition 14); Weil nondegeneracy (Definition 15); symmetric theta lifts (Definition 16); irreducibility of the theta representation (Definition 17); existence of good points (Definition 18); Serre's lemma (Definition 19); the extension assertion for line-bundle data over the generic fiber of a smooth group scheme over a discrete valuation ring; the cubical-extension assertion for theta generators over such a generic fiber; the divisibility lemma for sections over a discrete valuation ring; the evaluation assertion that every theta section has a unique value in every frame; the rank assertion that the canonical theta subspace is locally free of rank $(m^2)^{g}$ for odd invertible $m$ and a level-$m^2$ structure; global functions on abelian schemes (Definition 20); base change of polarized abelian variety data (Definition 22); quotients by finite flat subgroup schemes (Definition 23); and unramified extensions of complete discrete valuation rings (Definition 24).
