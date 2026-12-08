---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/OneArcSt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCompSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCancelSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.AbLocusOneSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ProjProperSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.OneArcSt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5e4d5a2a0c0bae2ee2bfb6f6c018a9d4d396460fdebefd3a990ea2b93dcc0463", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 2, "verified": 5, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`. There are no ambient variables. Every declaration below is a definition whose type is `Prop`; none is a theorem or an instance. Thus each declaration defines a proposition by universally quantifying over its arguments and then asserting the stated implications or existential conditions.

All scheme parameters are required to lie in universe $0$, i.e. they are `Scheme.{0}`. All type parameters written as `Type` in the declarations—such as $E$, $K$, $R$, $O_0$, $O$, and $O'$—lie in `Type` (universe $0$), not in an arbitrary higher universe. The notation $\mathrm{Sp}(R)$ denotes the spectrum of a commutative ring $R$, and $\mathrm{spMap}(f)$ denotes the morphism of spectra induced by a ring homomorphism $f$. In formulas below, $\circ$ denotes ordinary composition: $u\circ v$ means first $v$, then $u$. The notation $C$ denotes the constant-coefficient map into the power series ring, and $X$ denotes the formal power series variable.

---

D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PullCubCompSt`

This defines a proposition. For every triple of schemes $S,S',S''$ in universe $0$, every object $G$ over $S$, $G'$ over $S'$, and $G''$ over $S''$, each equipped with a group-object structure and a commutative-monoid-object structure, every cube map $m:G'\to G$, every cube map $m':G''\to G'$, and every cube map $n:G''\to G$, and for every rigid line-bundle datum $L$ on $G$, $L'$ on $G'$, and $L''$ on $G''$, and every cubical structure $c$ on $L$, $c'$ on $L'$, and $c''$ on $L''$, the following implication holds. Assume

$$
n.F=m.F\circ m'.F,\qquad
n.F_3=m.F_3\circ m'.F_3,\qquad
n.e=m.e\circ m'.e.
$$

If $m$ pulls the cubical structure $c$ back to $c'$, and $m'$ pulls $c'$ back to $c''$, then $n$ pulls $c$ back to $c''$. In symbols, the assumptions are

$$
m.\mathrm{IsPullCubical}(c',c),\qquad
m'.\mathrm{IsPullCubical}(c'',c'),
$$

and the conclusion is

$$
n.\mathrm{IsPullCubical}(c'',c).
$$

The group and commutative-monoid structures are typeclass assumptions.

---

D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PullCubCancelSt`

This defines a proposition. It has the same quantified data as D1: schemes $S,S',S''$, objects $G,G',G''$ with group and commutative-monoid structures, cube maps

$$
m:G'\to G,\qquad m':G''\to G',\qquad n:G''\to G,
$$

rigid line-bundle data $L,L',L''$, and cubical structures $c,c',c''$. Assume again

$$
n.F=m.F\circ m'.F,\qquad
n.F_3=m.F_3\circ m'.F_3,\qquad
n.e=m.e\circ m'.e.
$$

If $m$ pulls $c$ back to $c'$, and $n$ pulls $c$ back to $c''$, then $m'$ pulls $c'$ back to $c''$. In symbols, the assumptions are

$$
m.\mathrm{IsPullCubical}(c',c),\qquad
n.\mathrm{IsPullCubical}(c'',c),
$$

and the conclusion is

$$
m'.\mathrm{IsPullCubical}(c'',c').
$$

---

D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCompSt`

This defines a proposition. For every type $E$ which is a field, a number field, and a CM number field, for every host $H$ for $E$, for every triple of schemes $S,S',S''$ in universe $0$, for every SAB structure $t$ over $S$, $t'$ over $S'$, and $t''$ over $S''$, for every pair of morphisms

$$
f:S'\to S,\qquad g:S''\to S',
$$

and for every pair of SAB maps

$$
m:\mathrm{SABMap}(t',t,f),\qquad
m':\mathrm{SABMap}(t'',t',g),
$$

there exists an SAB map

$$
n:\mathrm{SABMap}(t'',t,f\circ g)
$$

over the composite of $g$ followed by $f$, such that the underlying morphism $\varphi$ of $n$ is the composite

$$
n.\varphi=m.\varphi\circ m'.\varphi.
$$

Here $f\circ g$ is the composite first $g$, then $f$.

---

D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SABCancelSt`

This defines a proposition. It has the same quantified data as D3: a CM number field $E$, a host $H$, schemes $S,S',S''$, SAB structures $t,t',t''$, morphisms $f:S'\to S$ and $g:S''\to S'$, and an SAB map

$$
m:\mathrm{SABMap}(t',t,f).
$$

It also takes an SAB map

$$
n:\mathrm{SABMap}(t'',t,f\circ g)
$$

over the composite of $g$ followed by $f$. The proposition asserts that there exists an SAB map

$$
m':\mathrm{SABMap}(t'',t',g)
$$

such that

$$
n.\varphi=m.\varphi\circ m'.\varphi.
$$

---

D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.AbLocusOneSt`

This defines a proposition. For every scheme $S$ in universe $0$ and every group scheme $G$ over $S$, if $G$ is semiabelian, then for every field $K$ and every morphism

$$
t:\mathrm{Sp}(K)\to S,
$$

the properness of the second projection of the pullback of $G.hom$ along $t$ implies that the image of $t$ is contained in the set `abLocus G`. More precisely, the hypothesis is

$$
\mathrm{IsProper}(\mathrm{pullback.snd}(G.hom,t)),
$$

where this second projection is the morphism from the pullback of $G.hom$ and $t$ to $\mathrm{Sp}(K)$. The conclusion is

$$
\mathrm{Set.range}(t)\subseteq \mathrm{abLocus}(G).
$$

---

D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ProjProperSt`

This defines a proposition. For every commutative ring $R$, every scheme $X$ in universe $0$, and every morphism

$$
f:X\to \mathrm{Sp}(R),
$$

if $f$ is projective over $\mathrm{Sp}(R)$ in the sense of `IsProjOver f`, then $f$ is proper:

$$
\mathrm{IsProjOver}(f)\ \Longrightarrow\ \mathrm{IsProper}(f).
$$

---

D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.OneArcSt`

This defines a proposition. It quantifies over the following data, in order:

- a type $E$ with field, number-field, and CM-number-field structures;
- a host $H$ for $E$;
- a datum $D$ for $H$;
- a level $l$ for $H$;
- a moduli object $Xo$ for $D$ and $l$;
- a coefficient field $c$ for $l$;
- a field $k$;
- a ring homomorphism $bF:c.F\to k$;
- an arc input
  

$$
a:\mathrm{ArcIn}(D,l,\mathrm{id}_{c.F},k,bF);
$$

- types $O_0,O,O'$ with commutative-ring structures;
- ring homomorphisms
  

$$
\beta_0:O_0\to c.F,\qquad
  \beta:O\to c.F,\qquad
  \beta':O'\to c.F,
$$

  

$$
b:O_0\to O,\qquad
  b':O_0\to O';
$$

- models
  

$$
Yg:\mathrm{Model}(Xo,c,\beta_0),\qquad
  Y:\mathrm{Model}(Xo,c,\beta),\qquad
  Y':\mathrm{Model}(Xo,c,\beta').
$$

Assume the following five hypotheses:

$$
\beta\circ b=\beta_0,\qquad
\beta'\circ b'=\beta_0,\qquad
\mathrm{Mono}(\mathrm{spMap}(\beta')),
$$

$$
\mathrm{Dominates}(Yg,Y,b),\qquad
\mathrm{Dominates}(Yg,Y',b').
$$

Then for every morphism

$$
\chi:\mathrm{Sp}(\mathrm{PowerSeries}(k))\to Y.X,
$$

every arc witness

$$
W:\mathrm{ArcWit}\bigl(Y,\ a|_\beta,\ (X),\ C,\ X,\ \chi\bigr),
$$

where $a|_\beta$ is the restriction of $a$ along $\beta$, $(X)$ is the ideal generated by the power series variable $X$, $C$ is the constant-coefficient map, and $X$ is the formal variable, and every morphism

$$
y:\mathrm{Sp}(\mathrm{FractionRing}(\mathrm{PowerSeries}(k)))\to Xo.XF(c),
$$

if the following three equations hold:

$$
Y.s\circ \chi
  =\mathrm{spMap}(bF\circ\beta)\circ \mathrm{spMap}(C),
$$

$$
Y.j\circ y
  =\chi\circ \mathrm{Out.jK}(\mathrm{PowerSeries}(k)),
$$

$$
\mathrm{snd}\circ y
  =\mathrm{spMap}(bF)\circ \mathrm{spMap}(C)\circ
    \mathrm{Out.jK}(\mathrm{PowerSeries}(k)),
$$

where $\mathrm{snd}$ is the second projection of the pullback defining $Xo.XF(c)$, then there exist

$$
\chi':\mathrm{Sp}(\mathrm{PowerSeries}(k))\to Y'.X
$$

and an arc witness

$$
W':\mathrm{ArcWit}\bigl(Y',\ a|_{\beta'},\ (X),\ C,\ X,\ \chi'\bigr)
$$

such that the following conditions hold:

1. 

$$
Y'.s\circ \chi'
  =\mathrm{spMap}(bF\circ\beta')\circ \mathrm{spMap}(C).
$$

2. 

$$
Y'.j\circ y
  =\chi'\circ \mathrm{Out.jK}(\mathrm{PowerSeries}(k)).
$$

3. For every point $x$ of $\mathrm{Sp}(\mathrm{PowerSeries}(k))$,

$$
\chi'(x)\in \mathrm{abLocus}(Y'.t.G)
\quad\Longleftrightarrow\quad
\chi(x)\in \mathrm{abLocus}(Y.t.G).
$$

4. 

$$
W'.t=W.t.
$$

5. The fields $P$, $\varphi$, $w$, and $e$ of the arc witnesses $W'$ and $W$ are heterogeneously equal, in that order:

$$
\mathrm{HEq}(W'.P,W.P),\qquad
\mathrm{HEq}(W'.\varphi,W.\varphi),\qquad
\mathrm{HEq}(W'.w,W.w),\qquad
\mathrm{HEq}(W'.e,W.e).
$$

6. Finally, for every scheme $T$ in universe $0$, every morphism

$$
g:T\to W.t.G.\mathrm{left},
$$

every morphism

$$
g':T\to W'.t.G.\mathrm{left},
$$

every morphism

$$
g_1:T\to Y.oF.t.G.\mathrm{left},
$$

every morphism

$$
g_2:T\to Y'.oF.t.G.\mathrm{left},
$$

and every morphism

$$
\tau:T\to \mathrm{Sp}(\mathrm{FractionRing}(\mathrm{PowerSeries}(k))),
$$

if $g'$ is heterogeneously equal to $g$, and

$$
W.t.G.hom\circ g
  =\mathrm{Out.jK}(\mathrm{PowerSeries}(k))\circ \tau,
$$

$$
Y.oF.t.G.hom\circ g_1
  =y\circ \tau,
$$

$$
W.m.\varphi\circ g
  =Y.m.\varphi\circ g_1,
$$

$$
Y.m0.\mathrm{toSABMap}.\varphi\circ g_1
  =Y'.m0.\mathrm{toSABMap}.\varphi\circ g_2,
$$

$$
Y.oF.t.G.hom\circ g_1
  =Y'.oF.t.G.hom\circ g_2,
$$

then

$$
W'.m.\varphi\circ g'
  =Y'.m.\varphi\circ g_2.
$$

Here $Y.m0.\mathrm{toSABMap}.\varphi$ denotes the $\varphi$-component of the SAB map underlying $Y.m0$, and similarly for $Y'$.
