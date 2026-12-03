---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/GlobalSectionsRankAlgClosed.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.GlobalSectionsRankAlgClosed", "ReciprocityTheory.ChartRestriction.G.Out.VeryAmpleAt", "ReciprocityTheory.ChartRestriction.G.Out.GeneratedAt", "ReciprocityTheory.ChartRestriction.G.Out.AmpleSt", "ReciprocityTheory.ChartRestriction.G.Out.MulPullSt", "ReciprocityTheory.ChartRestriction.G.Out.IrredSt", "ReciprocityTheory.ChartRestriction.G.Out.GlobalFnsSt", "ReciprocityTheory.ChartRestriction.G.Out.toBase"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b8b33418df86a61315f96946688a4d000c939f9cc47b29db2c0104bd5ba4fae8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 12, "verified": 8, "wrong": 5}
---

# Setting

The module is a noncomputable section with `autoImplicit` disabled. It works in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, after opening `ReciprocityTheory.ChartRestriction.G` and various category/geometry namespaces, and it opens `Semi`. A local instance makes the monoidal structure on every `Over S` cartesian; thus I write $T\otimes A$ for the fiber product over $S$, with projections `fst` and `snd`. I write $\Gamma(X,U)$ for sections of a scheme $X$ over an open $U$, and $\Gamma(X,\top)$ for global sections; restriction along $W'\le W$ is denoted by $x|_{W'}$. All schemes explicitly appearing in D1–D25 are small, i.e. `Scheme.{0}`. Every occurrence of `Type` in these declarations is `Type 0`; thus the fields/rings denoted $k,R,K,V,W,k'$ etc. lie in `Type 0`. `Spec R` means `Spec (CommRingCat.of R)`. `baseOver S` is the object over $S$ with identity structure morphism, and `overRes T V` is the restriction of an object $T$ over $S$ to an open $V$ of its underlying scheme. The module has no global variables; each declaration introduces its own parameters. No declaration in D1–D24 is a theorem or instance; D25 is a `Prop`-valued structure.

D1. `ReciprocityTheory.ChartRestriction.G.Out.GlobalSectionsRankAlgClosed`

This is the proposition: for every algebraically closed field $k$, every object $P$ of `PolAV (Spec k)`, and every natural number $n$ with $1\le n$, the module

$$
\operatorname{SecM}(P.A,P.L,n,\operatorname{baseOver}(\operatorname{Spec}k))
$$

is free of rank

$$
n^{P.g}
$$

over $\Gamma((\operatorname{baseOver}(\operatorname{Spec}k)).left,\top)$, i.e.

$$
\operatorname{finrank}_{\Gamma((\operatorname{baseOver}(\operatorname{Spec}k)).left,\top)}
\bigl(\operatorname{SecM}(P.A,P.L,n,\operatorname{baseOver}(\operatorname{Spec}k))\bigr)
= n^{P.g}.
$$

Here the natural number $n$ is coerced to the integer parameter of `SecM`. There are no explicit parameters.

D2. `ReciprocityTheory.ChartRestriction.G.Out.baseAt`

Implicit parameters: a small scheme $S$, an open $V\subseteq S$, and a commutative ring $R$ in `Type 0`. Explicit parameter: a morphism

$$
t:\operatorname{Spec}R\longrightarrow (\operatorname{overRes}(\operatorname{baseOver}S,V)).left .
$$

The abbreviation `baseAt t` is the object over $S$ whose structure morphism is

$$
t \gg (\operatorname{overRes}(\operatorname{baseOver}S,V)).hom .
$$

Since $\operatorname{baseOver}S$ has identity structure morphism, this is equivalently the object over $S$ with structure morphism obtained by composing $t$ with the open immersion $V\hookrightarrow S$.

D3. `ReciprocityTheory.ChartRestriction.G.Out.homAt`

This has the same implicit and explicit parameters as D2. For

$$
t:\operatorname{Spec}R\longrightarrow (\operatorname{overRes}(\operatorname{baseOver}S,V)).left ,
$$

`homAt t` is the morphism over $S$

$$
\operatorname{baseAt} t \longrightarrow \operatorname{overRes}(\operatorname{baseOver}S,V)
$$

whose underlying morphism is $t$. The compatibility with the structure morphisms holds definitionally from the definition of `baseAt`.

D4. `ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, every $n:\mathbb N$ with $1\le n$, and every point $p\in S$, there exist an open $V\subseteq S$ containing $p$ and a family

$$
b_i\in \operatorname{LB.Sec}\bigl(\operatorname{LPow}(P.A,P.L,n,\operatorname{overRes}(\operatorname{baseOver}S,V))\bigr),
\qquad i\in \operatorname{Fin}(n^{P.g}),
$$

such that for every commutative ring $R$, every morphism

$$
t:\operatorname{Spec}R\longrightarrow (\operatorname{overRes}(\operatorname{baseOver}S,V)).left ,
$$

and every family

$$
b'_i\in \operatorname{LB.Sec}\bigl(\operatorname{LPow}(P.A,P.L,n,\operatorname{baseAt}t)\bigr),
\qquad i\in \operatorname{Fin}(n^{P.g}),
$$

if for every $i$, $b'_i$ is a pullback of $b_i$ along the morphism

$$
\operatorname{homAt}t \triangleright P.A
$$

(with compatibility `whiskerRight_snd (homAt t) P.A`), then the images

$$
\operatorname{SecM.ofSec}(P.A,b'_i)
$$

are linearly independent over $\Gamma((\operatorname{baseAt}t).left,\top)$ and span the whole module

$$
\operatorname{SecM}(P.A,P.L,n,\operatorname{baseAt}t).
$$

The natural number $n$ is coerced to the integer parameter of `LPow`.

D5. `ReciprocityTheory.ChartRestriction.G.Out.VeryAmpleAt`

Parameters: implicit small scheme $S$; explicit object $A$ over $S$; implicit group-object structure on $A$; explicit $L:\operatorname{LB}(A.left)$; explicit $N:\mathbb N$. The proposition `VeryAmpleAt A L N` says: for every affine open $U\subseteq S$, there exist $M:\mathbb N$ and sections

$$
s_i\in \operatorname{LB.Sec}(\operatorname{powOver}(A,L,U,N)),
\qquad i\in \operatorname{Fin}(M+1),
$$

such that:

1. $\bigcup_i \operatorname{nonzeroLocus}(s_i)=\top$ as an open of $(A.hom^{-1}U).toScheme$.
2. For each $i$, the open
   

$$
X_i=\operatorname{nonzeroLocus}(s_i)
$$

   is affine, and there exist sections
   

$$
r_j\in \Gamma(X_i,\top),\qquad j\in \operatorname{Fin}(M+1),
$$

   such that for all $j,k$, on the open
   

$$
X_i\cap (\operatorname{powOver}(A,L,U,N).U_k),
$$

   one has
   

$$
(s_j.f_k)| = (r_j|)\cdot (s_i.f_k)|,
$$

   where all restrictions are along the inclusions from the intersection.
3. The evaluation homomorphism
   

$$
\Gamma(U,\top)[T_0,\dots,T_M]\longrightarrow \Gamma(X_i,\top)
$$

   induced by the coefficient homomorphism
   

$$
((A.hom\mid_U).appLE\ \top\ X_i\ \le_top).hom
$$

   and by sending $T_j$ to $r_j$, is surjective.

D6. `ReciprocityTheory.ChartRestriction.G.Out.GeneratedAt`

Parameters: implicit small scheme $S$; explicit $A$ over $S$; implicit group-object structure on $A$; explicit $L:\operatorname{LB}(A.left)$; explicit $N:\mathbb N$. The proposition `GeneratedAt A L N` says: for every affine open $U\subseteq S$, there exist $M:\mathbb N$ and sections

$$
s_i\in \operatorname{LB.Sec}(\operatorname{powOver}(A,L,U,N)),
\qquad i\in \operatorname{Fin}(M+1),
$$

such that

$$
\bigcup_i \operatorname{nonzeroLocus}(s_i)=\top
$$

as an open of $(A.hom^{-1}U).toScheme$.

D7. `ReciprocityTheory.ChartRestriction.G.Out.AmpleSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, and every $n:\mathbb N$ with $4\le n$, both

$$
\operatorname{GeneratedAt}(P.A,P.L,n)
$$

and

$$
\operatorname{VeryAmpleAt}(P.A,P.L,n)
$$

hold.

D8. `ReciprocityTheory.ChartRestriction.G.Out.KerPowSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, every $N:\mathbb N$ with $1\le N$, every $T$ over $S$, and every morphism $x:T\to P.A$, the following are equivalent:

1. For every point $p\in T.left$, there exist an open $V\subseteq T.left$ containing $p$ and a generator
   

$$
c\in \operatorname{LB.Gen}\left(
     (\operatorname{thetaLB}(P.A,P.L,N,x)).pull\bigl((fst\,T\,P.A)^{-1}V\hookrightarrow (T\otimes P.A).left\bigr)
   \right),
$$

   i.e. $c.IsGen$.
2. $x^N=1$ in the group of morphisms $T\to P.A$.

The natural number $N$ is coerced to the integer parameter of `thetaLB`.

D9. `ReciprocityTheory.ChartRestriction.G.Out.MulPullSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, and every $n:\mathbb N$, there exists a generator

$$
\alpha\in \operatorname{LB.Gen}\left(
 \operatorname{LB.LinComb}\bigl(P.L,\ [\operatorname{id}_{P.A.left},\operatorname{mulA}(P.A,n).left],\ [n^2,-1]\bigr)
\right)
$$

with $\alpha.IsGen$. Here $n^2$ and $-1$ are integer coefficients.

D10. `ReciprocityTheory.ChartRestriction.G.Out.MulNSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, and every $n:\mathbb N$ with $1\le n$, the following five statements hold:

1. $\operatorname{mulA}(P.A,n).left$ is finite.
2. $\operatorname{mulA}(P.A,n).left$ is flat.
3. $\operatorname{mulA}(P.A,n).left$ is surjective.
4. If $n$ is a unit in $\Gamma(S,\top)$, then $\operatorname{mulA}(P.A,n).left$ is étale.
5. For every algebraically closed field $k$ and every morphism $t:\operatorname{Spec}k\to S$ such that $n\ne0$ in $k$, the cardinality of the set
   

$$
\{x:\operatorname{Over.mk}t\to P.A \mid x^n=1\}
$$

   is $n^{2P.g}$.

D11. `ReciprocityTheory.ChartRestriction.G.Out.CubeSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, and every $L:\operatorname{RigLB}(P.A)$ with $L.L=P.L$,

1. the type $\operatorname{CubicalStr}(P.A,L)$ is nonempty;
2. for any two cubical structures $c,c':\operatorname{CubicalStr}(P.A,L)$, their theta generators $c.t$ and $c'.t$ are correlated:
   

$$
\operatorname{LB.Gen.Corr}(L.L,c.t,c'.t),
$$

   with the theta linear combination determined by $P.A$ and $L.L$.

D12. `ReciprocityTheory.ChartRestriction.G.Out.SquareSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, every $T$ over $S$, every $x,y:T\to P.A$, and every point $p\in T.left$, there exist an open $V\subseteq T.left$ containing $p$ and a generator $c$ of the pullback along

$$
(fst\,T\,P.A)^{-1}V\hookrightarrow (T\otimes P.A).left
$$

of the line bundle

$$
\operatorname{LB.LinComb}\bigl(
P.L,\ 
[\operatorname{translPt}(P.A,x*y),\ snd(T,P.A),\ \operatorname{translPt}(P.A,x),\ \operatorname{translPt}(P.A,y)],
\ [1,1,-1,-1]
\bigr),
$$

with $c.IsGen$. Here $x*y$ is the group product in the group of morphisms $T\to P.A$.

D13. `ReciprocityTheory.ChartRestriction.G.Out.RigiditySt`

This is the proposition: for every small scheme $S$, every two objects $A,B$ over $S$ with group-object structures, if $A$ and $B$ are abelian schemes, then every morphism $f:A\to B$ satisfying

$$
\eta_A \gg f=\eta_B
$$

(the unit section of $A$ followed by $f$ equals the unit section of $B$) is a monoid homomorphism.

D14. `ReciprocityTheory.ChartRestriction.G.Out.WeilSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, every $k:\mathbb N$, and every $T$ over $S$, the following four statements hold:

1. For all $x,y:T\to P.A$ with $x^k=1$ and $y^k=1$, there exists a unique unit
   

$$
c\in \Gamma(T.left,\top)^\times
$$

   such that $\operatorname{WeilIs}(P.A,P.L,k,x,y,c)$.
2. If $\operatorname{WeilIs}(P.A,P.L,k,x,y,c)$ and $\operatorname{WeilIs}(P.A,P.L,k,x',y,c')$, then
   

$$
\operatorname{WeilIs}(P.A,P.L,k,x*x',y,c*c').
$$

3. If $x^k=1$, then
   

$$
\operatorname{WeilIs}(P.A,P.L,k,x,x,1).
$$

4. For every $l:\mathbb N$, $x,y:T\to P.A$, and $c\in\Gamma(T.left,\top)^\times$, if $(k\cdot l)$ is a unit in $\Gamma(T.left,\top)$, $x^{k\cdot l}=1$, and $y^k=1$, then
   

$$
\operatorname{WeilIs}(P.A,P.L,k\cdot l,x,y,c)
   \iff
   \operatorname{WeilIs}(P.A,P.L,k,x^l,y,c).
$$

The natural numbers $k$ and $k\cdot l$ are coerced to the integer parameter of `WeilIs`.

D15. `ReciprocityTheory.ChartRestriction.G.Out.WeilNondegSt`

This is the proposition: for every algebraically closed field $K$, every $P:\operatorname{PolAV}(\operatorname{Spec}K)$, every $k:\mathbb N$ with $k\ne0$ in $K$, and every morphism

$$
x:\operatorname{baseOver}(\operatorname{Spec}K)\to P.A
$$

with $x^k=1$, if for every morphism

$$
y:\operatorname{baseOver}(\operatorname{Spec}K)\to P.A
$$

with $y^k=1$ one has

$$
\operatorname{WeilIs}(P.A,P.L,k,x,y,1),
$$

then $x=1$ (the unit morphism).

D16. `ReciprocityTheory.ChartRestriction.G.Out.SymLiftSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, and every odd $k:\mathbb N$ such that $k$ is a unit in $\Gamma(S,\top)$, for every $T$ over $S$ and every $x:T\to P.A$ with $x^k=1$, the following two statements hold:

1. For every point $p\in T.left$, there exist an open $V\subseteq T.left$ containing $p$ and a theta group
   

$$
\theta:\operatorname{ThetaGrp}(P.A,P.L,k,\operatorname{overRes}V)
$$

   such that
   

$$
\operatorname{SymLift}(P.A,P.L,k,k,\operatorname{overRes\iota}V\gg x,\theta).
$$

2. For any two theta groups
   

$$
\theta,\theta':\operatorname{ThetaGrp}(P.A,P.L,k,T),
$$

   if
   

$$
\operatorname{SymLift}(P.A,P.L,k,k,x,\theta)
   \quad\text{and}\quad
   \operatorname{SymLift}(P.A,P.L,k,k,x,\theta'),
$$

   then
   

$$
\operatorname{LB.Gen.Corr}(P.L,\theta.\varphi,\theta'.\varphi).
$$

D17. `ReciprocityTheory.ChartRestriction.G.Out.IrredSt`

This is the proposition: for every algebraically closed field $K$, every $P:\operatorname{PolAV}(\operatorname{Spec}K)$, and every $k:\mathbb N$ such that either $k=1$ or $4\le k$, and such that $k\ne0$ in $K$, every submodule

$$
W\subseteq \operatorname{SecM}(P.A,P.L,k,\operatorname{baseOver}(\operatorname{Spec}K))
$$

that is stable under all theta actions is either bottom or top. Stability means: for every

$$
\theta:\operatorname{ThetaGrp}(P.A,P.L,k,\operatorname{baseOver}(\operatorname{Spec}K))
$$

and all sections

$$
s,s'\in \operatorname{LB.Sec}(\operatorname{LPow}(P.A,P.L,k,\operatorname{baseOver}(\operatorname{Spec}K))),
$$

if $\operatorname{IsActOf}(P.A,P.L,k,\theta,s,s')$ and

$$
\operatorname{SecM.ofSec}(P.A,s)\in W,
$$

then

$$
\operatorname{SecM.ofSec}(P.A,s')\in W.
$$

D18. `ReciprocityTheory.ChartRestriction.G.Out.GoodPtSt`

This is the proposition: for every algebraically closed field $K$, every $P:\operatorname{PolAV}(\operatorname{Spec}K)$, every $n:\mathbb N$ with $2\le n$ and $n\ne0$ in $K$, every section

$$
th\in \operatorname{LB.Sec}(\operatorname{LPow}(P.A,P.L,1,\operatorname{baseOver}(\operatorname{Spec}K)))
$$

with $\operatorname{SecM.ofSec}(P.A,th)\ne0$, and every morphism

$$
a:\operatorname{baseOver}(\operatorname{Spec}K)\to P.A,
$$

there exist a morphism

$$
x:\operatorname{baseOver}(\operatorname{Spec}K)\to P.A
$$

with $x^n=1$, a generator

$$
\tau\in \operatorname{LB.Gen}\left(
 \operatorname{LB.LinComb}\bigl(P.L,\ [(a*x).left],\ [1]\bigr)
\right),
$$

and a global section

$$
v\in \Gamma((\operatorname{baseOver}(\operatorname{Spec}K)).left,\top)
$$

such that

$$
\tau.IsGen,\qquad
\operatorname{IsValueAt}(P.A,P.L,1,th,a*x,\tau,v),\qquad
v\ne0.
$$

D19. `ReciprocityTheory.ChartRestriction.G.Out.SerreSt`

This is the proposition: for every small locally Noetherian scheme $S$, every $P:\operatorname{PolAV}S$, every $M:\mathbb N$ with $3\le M$, and every automorphism

$$
\sigma:P.A\cong P.A
$$

such that $\sigma.hom$ is a monoid homomorphism, assume:

1. For every $p\in S$, there exist an open $V\subseteq S$ containing $p$ and a generator $c$ of the pullback along
   

$$
(P.A.hom)^{-1}V\hookrightarrow P.A.left
$$

   of the line bundle
   

$$
\operatorname{LB.LinComb}\bigl(P.L,\ [\sigma.hom.left,\operatorname{id}_{P.A.left}],\ [1,-1]\bigr),
$$

   with $c.IsGen$.
2. For every $T$ over $S$ and every $x:T\to P.A$ with $x^M=1$, one has
   

$$
x\gg\sigma.hom=x.
$$

Then $\sigma.hom$ is the identity morphism of $P.A$.

D20. `ReciprocityTheory.ChartRestriction.G.Out.GlobalFnsSt`

This is the proposition: for every small scheme $S$ and every abelian scheme $A$ over $S$ with group-object structure, the map on global sections induced by $A.hom$,

$$
A.hom.appTop.hom:\Gamma(S,\top)\longrightarrow \Gamma(A.left,\top),
$$

is bijective.

D21. `ReciprocityTheory.ChartRestriction.G.Out.toBase`

Implicit parameters: small schemes $S,S'$, a morphism $f:S'\to S$, objects $A$ over $S$ and $A'$ over $S'$, and a morphism

$$
g:A'.left\to A.left.
$$

Explicit parameter: a proof

$$
hw:g\gg A.hom=A'.hom\gg f,
$$

i.e. $g$ is compatible with the morphisms to the bases. Further implicit parameter: $T$ over $S'$. Further explicit parameter: a morphism

$$
x:T\to A'
$$

over $S'$. The definition `toBase hw x` is the morphism over $S$

$$
\operatorname{Over.mk}(T.hom\gg f)\longrightarrow A
$$

whose underlying morphism is

$$
x.left\gg g.
$$

The over-compatibility is proved using associativity, the equality $hw$, and the over-morphism condition for $x$.

D22. `ReciprocityTheory.ChartRestriction.G.Out.PolBaseChangeSt`

This is the proposition: for every two small schemes $S,S'$, every morphism $f:S'\to S$, and every $P:\operatorname{PolAV}S$, there exist

- an object $P':\operatorname{PolAV}S'$,
- a morphism $g:P'.A.left\to P.A.left$,
- a pullback square
  

$$
hg:\operatorname{IsPullback}(g,P'.A.hom,P.A.hom,f),
$$

such that:

1. $P'.g=P.g$.
2. For every $T$ over $S'$ and all $x,y:T\to P'.A$,
   

$$
\operatorname{toBase}(hg.w,x*y)
   =
   \operatorname{toBase}(hg.w,x)*\operatorname{toBase}(hg.w,y).
$$

   Here $hg.w$ is the compatibility equality of the pullback square.
3. There exists
   

$$
t:\operatorname{LB.Iso}(P.L.pull(g),P'.L)
$$

   such that $t.IsGen$.

D23. `ReciprocityTheory.ChartRestriction.G.Out.QuotientSt`

This is the proposition: for every commutative Noetherian ring $R$, every $P:\operatorname{PolAV}(\operatorname{Spec}R)$, every object $H$ over $\operatorname{Spec}R$ with a group-object structure, and every morphism

$$
i:H\to P.A,
$$

if $i$ is a monoid homomorphism, a monomorphism, $H.hom$ is finite, and $H.hom$ is flat, then there exist an object $A'$ over $\operatorname{Spec}R$ with a group-object structure such that $A'$ is an abelian scheme, and a morphism

$$
q:P.A\to A'
$$

such that $q$ is a monoid homomorphism, $q.left$ is finite, flat, and surjective, and the square with morphisms

$$
i,\quad \operatorname{toUnit}(H),\quad q,\quad \eta_{A'}
$$

is a pullback. Thus $H$ is identified with the kernel of $q$.

D24. `ReciprocityTheory.ChartRestriction.G.Out.UnramExtSt`

This is the proposition: for every commutative ring $V$ in `Type 0` that is a domain, a discrete valuation ring, and adically complete at its maximal ideal, and for every field $k'$ in `Type 0` equipped with an algebra structure over the residue field $\kappa(V)$ that is finite-dimensional and separable over $\kappa(V)$, there exist a commutative ring $W$ in `Type 0` with a domain structure, a discrete valuation ring structure, adic completeness at its maximal ideal, and an algebra structure $V\to W$, such that:

1. $W$ is finite as a $V$-module.
2. The algebra map $V\to W$ is injective.
3. The algebra map $V\to W$ is a local homomorphism.
4. The algebra extension $V\to W$ is formally unramified.
5. There exists a ring equivalence
   

$$
e:\kappa(W)\simeq k'
$$

   such that for every $v\in V$,
   

$$
e\bigl(\operatorname{res}_W(\operatorname{algebraMap}_{V\to W}(v))\bigr)
   =
   \operatorname{algebraMap}_{\kappa(V)\to k'}\bigl(\operatorname{res}_V(v)\bigr).
$$

D25. `ReciprocityTheory.ChartRestriction.G.Out.Laws`

`Laws` is a `Prop`-valued structure with no parameters. It has exactly the following fields, in this order:

1. `globalSectionsRank`: `GlobalSectionsRankAlgClosed`.
2. `secBaseChange`: `SecBaseChangeSt`.
3. `ample`: `AmpleSt`.
4. `kerPow`: `KerPowSt`.
5. `mulPull`: `MulPullSt`.
6. `mulN`: `MulNSt`.
7. `cube`: `CubeSt`.
8. `square`: `SquareSt`.
9. `rigidity`: `RigiditySt`.
10. `weil`: `WeilSt`.
11. `weilNondeg`: `WeilNondegSt`.
12. `symLift`: `SymLiftSt`.
13. `irred`: `IrredSt`.
14. `goodPt`: `GoodPtSt`.
15. `serre`: `SerreSt`.
16. `extend`: `Semi.extend_existsSt.{0}`.
17. `cubicalExtends`: `Semi.cubical_extendsSt.{0}`.
18. `lemmaB`: `Semi.lemmaBSt.{0}`.
19. `evVal`: for every small scheme $S:\operatorname{Scheme}.\{0\}$, the proposition `EvValSt` for that $S$.
20. `vvRank`: for every small scheme $S:\operatorname{Scheme}.\{0\}$, the proposition `VVRankSt` for that $S$.
21. `globalFns`: `GlobalFnsSt`.
22. `polBaseChange`: `PolBaseChangeSt`.
23. `quotient`: `QuotientSt`.
24. `unramExt`: `UnramExtSt`.

Thus an inhabitant of `Laws` consists exactly of proofs of these 24 propositions.
