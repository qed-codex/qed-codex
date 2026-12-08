---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/MapsAtLeA.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.IsPowPolAV"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f88ce29693943100c8e772291ac959f4b2720efd17465c5ec403f4d707d72579", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 7, "verified": 1, "wrong": 0}
---

# Setting

This module is a noncomputable section. It works in the namespace `ReciprocityTheory.ChartRestriction.G.Out` and opens the usual category-theoretic, algebraic-geometry, monoidal, cartesian-monoidal, and mon-object namespaces; it also opens `Semi`. Throughout, the category of objects over a base scheme is given its cartesian monoidal structure by a local instance corresponding to `Over.cartesianMonoidalCategory`.

All schemes appearing below are in `Scheme.{0}` unless stated otherwise. The names `LB`, `Gen`, `LinComb`, `wchart`, `div`, `Iso`, `res`, `pullU`, `eSec`, `Corr`, `IsGen`, `padd`, `pullGen`, `mulGen`, `invGen`, and `oneGen` are those of the reference material. Finite products and powers of units are taken in the unit group of sections of the structure sheaf. The types `K`, `J`, and `R` written as `Type` below are ordinary types in `Type` (universe 0), with the indicated `Fintype`, `CommRing`, or `IsDomain` assumptions.

# D1. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.finProdGen`

Let $X,Y$ be schemes in `Scheme.{0}`, let $L$ be an `LB`-datum on $X$, let $K$ be a type in `Type` with a `Fintype` instance, and let $J$ be a type in `Type` with a `Fintype` instance. The implicit parameters are $X,Y,K,J$; the explicit parameters are $L$, $\varphi$, $\varepsilon$, and $t$.

The data are:
- a map $\varphi : J \to (K \to \operatorname{Hom}(Y,X))$, i.e. for each $i\in J$ a family $\varphi_i : K \to \operatorname{Hom}(Y,X)$;
- integer coefficients $\varepsilon : J \to K \to \mathbb Z$;
- for each $i\in J$, a generator $t_i$ of the `LB`-datum $\operatorname{LinComb}(L,\varphi_i,\varepsilon_i)$ on $Y$.

The definition produces a generator of the `LB`-datum on $Y$

$$
\operatorname{LinComb}\bigl(L,\ (i,k)\mapsto \varphi_i(k),\ (i,k)\mapsto \varepsilon_i(k)\bigr),
$$

whose index type is $J\times K$. For an index $j : J\times K \to L.\iota$, its section is the finite product over $i\in J$ of the restrictions of the sections $(t_i).s(\lambda k.\, j(i,k))$. The restriction is taken along the natural inclusion

$$
\operatorname{wchart}_L\bigl((i,k)\mapsto \varphi_i(k),j\bigr)
\le
\operatorname{wchart}_L\bigl(\varphi_i,\lambda k.\, j(i,k)\bigr).
$$

Thus the section at $j$ is

$$
\prod_{i\in J}
\operatorname{res}_{W\le W_i}
\bigl((t_i).s(\lambda k.\, j(i,k))\bigr),
$$

where $W$ is the wchart of the combined $J\times K$-family and $W_i$ is the wchart of the $i$-th $K$-family.

# D2. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.mapsAt_le_b`

Let $X,Y,X'$ be schemes in `Scheme.{0}`, let $L$ be an `LB`-datum on $X$, let $L'$ be an `LB`-datum on $X'$, and let $J$ be a type in `Type` with a `Fintype` instance. The explicit parameters are $L$, $L'$, a map

$$
pr : J \to \operatorname{Hom}(X',X),
$$

a morphism $p : Y \to X'$, a family $j_N : J \to L.\iota$, and an index $j_L : L'.\iota$.

The theorem states the inclusion of open subsets of $Y$

$$
p^{-1}\Bigl(
\operatorname{div}\bigl(\operatorname{LinComb}(L,pr,1),L'\bigr).U(j_N,j_L)
\Bigr)
\subseteq
\operatorname{wchart}_L\bigl((i\mapsto p\circ pr_i),j_N\bigr),
$$

where $\operatorname{LinComb}(L,pr,1)$ uses the constant coefficient $1$ on $J$, and the open $U(j_N,j_L)$ is the one indexed by the pair $(j_N,j_L)$ in the `div` datum.

For the proof, take a point $x$ in the left-hand open. The left-hand open is contained in the pullback along $p$ of the `LinComb`-chart $U_{j_N}$ of $\operatorname{LinComb}(L,pr,1)$. This chart is the intersection over $i\in J$ of $pr_i^{-1}(L.U(j_N(i)))$. Therefore $p(x)$ belongs to every $pr_i^{-1}(L.U(j_N(i)))$, so $x$ belongs to every $(p\circ pr_i)^{-1}(L.U(j_N(i)))$. This is exactly membership in $\operatorname{wchart}_L((i\mapsto p\circ pr_i),j_N)$. The proof only unfolds the definitions of `div`, `LinComb`, and `wchart` and uses the membership description of finite intersections.

# D3. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.mapsAt_le_a`

With the same ambient data $X,Y,X',L,L',J$ as in D2, let again $pr : J \to \operatorname{Hom}(X',X)$, $p : Y \to X'$, $j_N : J \to L.\iota$, and $j_L : L'.\iota$.

The theorem states the inclusion of open subsets of $Y$

$$
p^{-1}\Bigl(
\operatorname{div}\bigl(\operatorname{LinComb}(L,pr,1),L'\bigr).U(j_N,j_L)
\Bigr)
\subseteq
\operatorname{wchart}_{L'}\bigl((\lambda \_ : \mathrm{PUnit}.\, p),(\lambda \_ : \mathrm{PUnit}.\, j_L)\bigr),
$$

where the wchart on the right is taken over the singleton index type `PUnit`, with constant map $p$ and constant index $j_L$.

The proof is analogous to D2. From membership in the left-hand open one obtains in particular membership in $p^{-1}(L'.U(j_L))$, i.e. $p(x)\in L'.U(j_L)$. Since the wchart over `PUnit` is just the single preimage $p^{-1}(L'.U(j_L))$, this gives the required inclusion. The proof uses only the definitions of `div`, `LinComb`, and `wchart`, together with the description of an intersection over the singleton type.

# D4. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.MapsAt`

Let $X,Y,X'$ be schemes in `Scheme.{0}`, let $L$ be an `LB`-datum on $X$, let $L'$ be an `LB`-datum on $X'$, and let $J$ be a type in `Type` with a `Fintype` instance. The explicit parameters are:
- a map $pr : J \to \operatorname{Hom}(X',X)$;
- an isomorphism
  

$$
w : \operatorname{Iso}\bigl(L',\operatorname{LinComb}(L,pr,1)\bigr);
$$

- a morphism $p : Y \to X'$;
- an integer $n : \mathbb Z$;
- a generator
  

$$
a : \operatorname{Gen}\bigl(\operatorname{LinComb}(L',\ \lambda\_:\mathrm{PUnit}\mapsto p,\ \lambda\_:\mathrm{PUnit}\mapsto n)\bigr);
$$

- a generator
  

$$
b : \operatorname{Gen}\bigl(\operatorname{LinComb}(L,\ i\mapsto p\circ pr_i,\ \lambda i\mapsto n)\bigr).
$$

The definition is the proposition that for every $j_N : J \to L.\iota$ and every $j_L : L'.\iota$,

$$
\operatorname{res}_{W\le W_b}\bigl(b.s(j_N)\bigr)
=
\bigl(\operatorname{pullU}_p(w.s(j_N,j_L))\bigr)^n
\cdot
\operatorname{res}_{W\le W_a}\bigl(a.s(\lambda\_: \mathrm{PUnit}\mapsto j_L)\bigr),
$$

where:
- $W=p^{-1}\bigl(\operatorname{div}(\operatorname{LinComb}(L,pr,1),L').U(j_N,j_L)\bigr)$;
- $W_b=\operatorname{wchart}_L((i\mapsto p\circ pr_i),j_N)$;
- $W_a=\operatorname{wchart}_{L'}((\lambda\_:\mathrm{PUnit}\mapsto p),(\lambda\_:\mathrm{PUnit}\mapsto j_L))$;
- the two restriction maps use the inclusions proved in D2 and D3 respectively.

The power is taken in the unit group of sections, and the product is multiplication in that unit group.

# D5. `ReciprocityTheory.ChartRestriction.G.Out.IsPowPolAV`

Let $S$ be a scheme in `Scheme.{0}`. The implicit parameter is $S$; the explicit parameters are two polarized abelian varieties $P',P$ over $S$ and a natural number $j$. The structure `IsPowPolAV P' P j` extends the reference structure `IsPowGrp P'.A P.A j`.

The inherited fields, in order, are:
1. $pr : \operatorname{Fin}(j) \to (P'.A \longrightarrow P.A)$, a family of morphisms in the category of objects over $S$;
2. for each $i:\operatorname{Fin}(j)$, a proof that $pr_i$ is a monoid homomorphism;
3. a proof that the fan with vertex $P'.A$ and projections $pr$ is a limit fan, i.e. that $P'.A$ is a product/power of $P.A$ with $j$ factors in the relevant monoid-object sense.

The new fields, in order, are:
1. $w : \operatorname{Iso}(P'.L,\operatorname{boxLB}(P.L,pr))$, an isomorphism between the `LB`-datum $P'.L$ and the box `LB`-datum built from $P.L$ using the projections $pr_i$ with coefficient $1$;
2. a proof that this isomorphism $w$ is a generator, i.e. $w.\mathrm{IsGen}$.

# D6. `ReciprocityTheory.ChartRestriction.G.Out.IsPowDeg`

Let $R$ be a type in `Type` with a `CommRing` instance and an `IsDomain` instance. The implicit parameter is $R$; the explicit parameters are two `DegPre R` structures $D',D$ and a natural number $j$. The structure `IsPowDeg D' D j` has the following fields, in order.

1. $pw : \operatorname{IsPowGrp}(D'.P.A,D.P.A,j)$.
2. $w : \operatorname{Iso}(D'.P.L,\operatorname{boxLB}(D.P.L,pw.pr))$.
3. A proof that $w$ is a generator, $w.\mathrm{IsGen}$.
4. A field $w_{\mathrm{rig}}$: there exists a generator
   

$$
b : \operatorname{Gen}\Bigl(
     \operatorname{LinComb}\bigl(D.P.L,\operatorname{Fin}(j),
       i\mapsto eSec(D'.P.A)\circ (pw.pr_i).\mathrm{left},
       \lambda i\mapsto 1\bigr)
   \Bigr)
$$

   such that both of the following hold:
   - $\operatorname{MapsAt}(D.P.L,D'.P.L, (i\mapsto (pw.pr_i).\mathrm{left}), w, eSec(D'.P.A), 1, D'.rig, b)$;
   - the generator $b$ is correlated with
     

$$
\operatorname{finProdGen}_{D.P.L,\operatorname{Fin}(j)}
       \bigl((i,k)\mapsto eSec(D.P.A),\ (i,k)\mapsto 1,\ (i\mapsto D.rig)\bigr).
$$

   Here the second index type of `finProdGen` is the singleton type `PUnit`, as forced by the type of $D.rig$.
5. An additive equivalence $xe : D'.X \simeq_+ (\operatorname{Fin}(j) \to D.X)$.
6. For every $x:D'.X$ and every $i:\operatorname{Fin}(j)$,
   

$$
D'.c(x)\circ (pw.pr_i) = D.c(xe(x)(i)),
$$

   as morphisms in the category of objects over $\operatorname{Spec} R$.
7. For every $x:D'.X$, there exists a generator
   

$$
b : \operatorname{Gen}\Bigl(
     \operatorname{LinComb}\bigl(D.P.L,\operatorname{Fin}(j),
       i\mapsto D'.xK(x)\circ (pw.pr_i).\mathrm{left},
       \lambda i\mapsto -1\bigr)
   \Bigr)
$$

   such that both of the following hold:
   - $\operatorname{MapsAt}(D.P.L,D'.P.L, (i\mapsto (pw.pr_i).\mathrm{left}), w, D'.xK(x), -1, D'.psi(x), b)$;
   - the generator $b$ is correlated with
     

$$
\operatorname{finProdGen}_{D.P.L,\operatorname{Fin}(j)}
       \bigl((i,k)\mapsto D.xK(xe(x)(i)),\ (i,k)\mapsto -1,\ (i\mapsto D.psi(xe(x)(i)))\bigr).
$$

# D7. `ReciprocityTheory.ChartRestriction.G.Out.UnifPowOf`

Let $R$ be a type in `Type` with `CommRing` and `IsDomain` instances, and let $I$ be an ideal of $R$. Let $j$ be a natural number. The implicit parameters are $j$, two `DegData R I` structures $D,D'$, two polarized abelian varieties $A,A'$ over $\operatorname{Spec}(\operatorname{FractionRing} R)$, and two objects $G,G'$ over $\operatorname{Spec} R$. The objects $G$ and $G'$ are equipped with group-object and commutative-monoid-object structures. The explicit parameters are:

$$
pD : \operatorname{IsPowDeg}(D'.toPre,D.toPre,j),\quad
pA : \operatorname{IsPowPolAV}(A',A,j),\quad
pG : \operatorname{IsPowGrp}(G',G,j),
$$

$$
U' : \operatorname{Unif}(I,D',A',G'),\qquad
U : \operatorname{Unif}(I,D,A,G).
$$

The structure `UnifPowOf pD pA pG U' U` has the following fields, in order.

1. $gen\_pr$: for every $i:\operatorname{Fin}(j)$,
   

$$
U'.gen.\hom\circ pA.pr_i
   =
   (\operatorname{pullback}(jK R))(pG.pr_i)\circ U.gen.\hom,
$$

   as morphisms from the pullback of $G'$ along $jK R$ to $A$.

2. $wL : \operatorname{Iso}(U'.LG.L,\operatorname{boxLB}(U.LG.L,pG.pr))$.

3. A proof that $wL$ is a generator, $wL.\mathrm{IsGen}$.

4. $wL_{\mathrm{rig}}$: there exists a generator
   

$$
b : \operatorname{Gen}\Bigl(
     \operatorname{LinComb}\bigl(U.LG.L,\operatorname{Fin}(j),
       i\mapsto eSec(G')\circ (pG.pr_i).\mathrm{left},
       \lambda i\mapsto 1\bigr)
   \Bigr)
$$

   such that both of the following hold:
   - $\operatorname{MapsAt}(U.LG.L,U'.LG.L, (i\mapsto (pG.pr_i).\mathrm{left}), wL, eSec(G'), 1, U'.LG.rig, b)$;
   - the generator $b$ is correlated with
     

$$
\operatorname{finProdGen}_{U.LG.L,\operatorname{Fin}(j)}
       \bigl((i,k)\mapsto eSec(G),\ (i,k)\mapsto 1,\ (i\mapsto U.LG.rig)\bigr).
$$

   Again the second index type of `finProdGen` is the singleton type `PUnit`, as forced by the type of $U.LG.rig$.

5. $q\_pr$: for every $e:\mathbb N$ and every $i:\operatorname{Fin}(j)$,
   

$$
(U'.gt(e)).q
   \mathbin{;}
   (\operatorname{pullback}(\operatorname{thick}(R,I,e)))(pD.pw.pr_i)
   =
   (\operatorname{pullback}(\operatorname{thick}(R,I,e)))(pG.pr_i)
   \mathbin{;}
   (U.gt(e)).q,
$$

   where the semicolon denotes diagrammatic composition from left to right.

# D8. `ReciprocityTheory.ChartRestriction.G.Out.UnifPowSt`

Let $R$ be a type in `Type` with `CommRing` and `IsDomain` instances, and let $I$ be an ideal of $R$. The definition `UnifPowSt` is the following proposition.

For every `DegData R I` datum $D$, every polarized abelian variety

$$
A : \operatorname{PolAV}\bigl(\operatorname{Spec}(\operatorname{FractionRing} R)\bigr),
$$

every object $G$ over $\operatorname{Spec} R$ equipped with group-object and commutative-monoid-object structures, every

$$
U : \operatorname{Unif}(I,D,A,G),
$$

every natural number $j$, every `DegData R I` datum $D'$, every polarized abelian variety

$$
A' : \operatorname{PolAV}\bigl(\operatorname{Spec}(\operatorname{FractionRing} R)\bigr),
$$

every object $G'$ over $\operatorname{Spec} R$ equipped with group-object and commutative-monoid-object structures, and every triple

$$
pD : \operatorname{IsPowDeg}(D'.toPre,D.toPre,j),\quad
pA : \operatorname{IsPowPolAV}(A',A,j),\quad
pG : \operatorname{IsPowGrp}(G',G,j),
$$

there exists

$$
U' : \operatorname{Unif}(I,D',A',G')
$$

such that the type

$$
\operatorname{UnifPowOf}(pD,pA,pG,U',U)
$$

is nonempty.
