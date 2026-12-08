---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/RigidArc.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn.restrict"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8c820afb61667570d85aa32aba6aa50ae3b1ad83b316314cfad96c2c13028a01", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 1, "wrong": 1}
---

# Setting

The module is a `noncomputable` section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`; it also uses scoped `CategoryTheory.Obj` and `Classical`.

The ambient variables declared once in the section are:

- $E:\mathrm{Type}$, with `[Field E]`, `[NumberField E]`, and `[IsCMField E]`;
- $H:\mathrm{Host}(E)$;
- $D:\mathrm{Datum}(H)$;
- $l:\mathrm{Level}(H)$;
- $Xo:\mathrm{Moduli}(D,l)$;
- $c:\mathrm{Coeff}(l)$.

These are implicit section variables. The first declaration uses $E,H,D,l,c$ but not $Xo$; the second uses all of them; the third rebinds all its variables inside its own quantifier and has no ambient parameters.

All type parameters named $E,k,O,O'$ in the declarations below lie in `Type` (universe $0$). The schemes denoted by $\operatorname{Sp} R$ are `Scheme.{0}`. I write composition in diagrammatic order, so $f\gg g$ means “first $f$, then $g$,” matching the Lean order. The notation $\mathcal O_E$ denotes the ring of integers of $E$.

The reference material supplies the ambient notions `Sp`, `spMap`, `PowerSeries`, `PowerSeries.X`, `PowerSeries.C`, `Ideal.span`, `Out.jK`, `Out.thick`, `Out.thickObj`, `Out.fstG`, `valR`, `LB`, `LB.Iso`, `LB.Gen`, `LB.pullGen`, `LB.linCombIso`, `LB.Gen.Maps`, `rigPullOf`, `ArcWit`, `Model`, `ArcIn`, `PELUnif`, `UnifPre`, `GtCoord`, `QkPt`, `QkExt`, `GenRelR`, and so on.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn.restrict`

This is a definition. Its ambient parameters are $E,H,D,l,c$ as above, with $Xo$ not involved. The additional parameters are:

- $k:\mathrm{Type}$ with `[CommRing k]` and `[IsDomain k]` (implicit);
- $bF:c.F\to k$ a ring homomorphism (implicit);
- $a:\mathrm{ArcIn}(D,l,\operatorname{id}_{c.F},k,bF)$ (explicit);
- $O:\mathrm{Type}$ with `[CommRing O]` (implicit);
- $\beta:O\to c.F$ a ring homomorphism (explicit).

It returns an element of

$$
\mathrm{ArcIn}(D,l,\beta,k,bF\circ\beta).
$$

The returned `ArcIn` is obtained from $a$ by keeping every field exactly the same, except that the field `geom` is changed. The new `geom` is obtained by evaluating the old `geom` at $\beta r$ and $\beta z$ in place of $r$ and $z$. More precisely, for every field $F$, algebra structure, and elements $r,z:O$, the new geometric condition is the old geometric condition of $a$ with the two $c.F$-arguments replaced by $\beta r$ and $\beta z$; all other hypotheses, including the equality involving $bF$, match because the old coefficient map is the identity on $c.F$. All other fields of the `ArcIn` structure, including the module instance, the polarization data, the bilinear form data, the maps `eta` and `etaA`, and their properties, are inherited unchanged.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcWit.Agree`

This is a definition of a proposition. Its ambient parameters are $E,H,D,l,Xo,c$ as in the setting. The additional parameters are:

- $k:\mathrm{Type}$ with `[Field k]` (implicit);
- $bF:c.F\to k$ a ring homomorphism (implicit);
- $a:\mathrm{ArcIn}(D,l,\operatorname{id}_{c.F},k,bF)$ (implicit);
- $O,O':\mathrm{Type}$ with `[CommRing O]` and `[CommRing O']` (implicit);
- $\beta:O\to c.F$ and $\beta':O'\to c.F$ ring homomorphisms (implicit);
- $Y:\mathrm{Model}(Xo,c,\beta)$ and $Y':\mathrm{Model}(Xo,c,\beta')$ (implicit);
- $\chi:\operatorname{Sp}(\operatorname{PowerSeries} k)\to Y.X$ and $\chi':\operatorname{Sp}(\operatorname{PowerSeries} k)\to Y'.X$ (implicit);
- $W:\mathrm{ArcWit}\bigl(Y,a.\mathrm{restrict}(\beta),(\operatorname{PowerSeries}.X),(\operatorname{PowerSeries}.C),\operatorname{PowerSeries}.X,\chi\bigr)$ (explicit);
- $W':\mathrm{ArcWit}\bigl(Y',a.\mathrm{restrict}(\beta'),(\operatorname{PowerSeries}.X),(\operatorname{PowerSeries}.C),\operatorname{PowerSeries}.X,\chi'\bigr)$ (explicit);
- $\psi:W.t.G\cong W'.t.G$ an isomorphism in the over-category over $\operatorname{Sp}(\operatorname{PowerSeries} k)$ (explicit).

Here the ideal in both `ArcWit` witnesses is

$$
I=\operatorname{Ideal.span}\{\operatorname{PowerSeries}.X\},
$$

and the map $f$ is the constant-coefficient map

$$
\operatorname{PowerSeries}.C:k\to \operatorname{PowerSeries} k.
$$

The variable $u$ in the `ArcWit` witnesses is $\operatorname{PowerSeries}.X$.

The proposition `ArcWit.Agree W W' ψ` asserts the conjunction of the following conditions.

1. The underlying morphism $\psi.hom$ is a monoid homomorphism.

2. For every $x:\mathcal O_E$,

$$
W.t.act.act(x)\gg \psi.hom
=
\psi.hom\gg W'.t.act.act(x)
$$

as morphisms $W.t.G\to W'.t.G$ in the over-category. Thus $\psi$ intertwines the two $\mathcal O_E$-actions.

3. For every scheme $T:\mathrm{Scheme}$, every morphism

$$
g:T\to W.t.G.left,
$$

and every pair of morphisms

$$
g_1:T\to Y.oF.t.G.left,\qquad g_2:T\to Y'.oF.t.G.left,
$$

if the three equations

$$
g\gg W.m.\varphi = g_1\gg Y.m.\varphi,
$$

$$
g_1\gg Y.m0.toSABMap.\varphi = g_2\gg Y'.m0.toSABMap.\varphi,
$$

$$
g_1\gg Y.oF.t.G.hom = g_2\gg Y'.oF.t.G.hom
$$

hold, then

$$
g\gg \psi.hom.left\gg W'.m.\varphi
=
g_2\gg Y'.m.\varphi.
$$

4. There exist a proof

$$
he:\operatorname{eSec}(W.t.G)\gg \psi.hom.left
=
\mathbf 1\gg \operatorname{eSec}(W'.t.G)
$$

(the identity morphism is the identity on the unit object) and an isomorphism of line bundles

$$
w_L:\mathrm{LB.Iso}\bigl(W.P.U.LG.L,\; W'.P.U.LG.L.\mathrm{pull}(\psi.hom.left)\bigr),
$$

such that all of the following hold.

   a. $w_L.\mathrm{IsGen}$.

   b. The linear-combination isomorphism induced by $w_L$ with one index $K=\mathrm{PUnit}$, family of sections $\lambda\_:\operatorname{eSec}(W.t.G)$, and weight $\lambda\_:1$, satisfies

$$
\mathrm{LB.Gen.Maps}
\bigl(
\mathrm{LB.linCombIso}(w_L,K=\mathrm{PUnit},
  \lambda\_.\operatorname{eSec}(W.t.G),
  \lambda\_.1),
\;
W.P.U.LG.rig,
\;
\operatorname{rigPullOf}(\psi.hom.left,\mathbf 1,he,W'.P.U.LG.L,W'.P.U.LG.rig)
\bigr).
$$

   c. For every natural number $n$ and every morphism

$$
\psi_n:
(\mathrm{Out.thickObj}(\operatorname{PowerSeries}k,I,n,W.t.G)).left
\to
(\mathrm{Out.thickObj}(\operatorname{PowerSeries}k,I,n,W'.t.G)).left,
$$

if

$$
\psi_n
=
\bigl((\mathrm{Over.pullback}
(\mathrm{Out.thick}(\operatorname{PowerSeries}k,I,n))).\mathrm{map}(\psi.hom)\bigr).left,
$$

then:

      i.

$$
(W.P.U.gt(n)).pG.left\gg W.\varphi
=
\psi_n\gg (W'.P.U.gt(n)).pG.left\gg W'.\varphi.
$$

      ii. For every type $A$ with `[CommRing A]` and `[IsLocalRing A]`, and every morphism

$$
v:\operatorname{Sp}A\to
(\mathrm{Out.thickObj}(\operatorname{PowerSeries}k,I,n,W.t.G)).left,
$$

the following two conditions hold.

          (α) For every $x:a.D_0.X$, every

$$
pt_0:\mathrm{Fin}\,4\to(\operatorname{Sp}A\to a.D_0.P.A.left),
$$

and every

$$
t_0:\mathrm{LB.Gen}\bigl(\mathrm{LB.LinComb}(a.D_0.P.L,pt_0,\mathrm{Out.Oinv}\varepsilon)\bigr),
$$

if $t_0.\mathrm{IsGen}$ and

$$
\mathrm{GenRelR}\bigl(
W.w,\;
\mathrm{LB.pullGen}(\cdots,((W.P.U.gt(n)).t(W.e(x))),v),\;
t_0
\bigr),
$$

then

$$
\mathrm{GenRelR}\bigl(
W'.w,\;
\mathrm{LB.pullGen}(\cdots,((W'.P.U.gt(n)).t(W'.e(x))),(v\gg \psi_n)),\;
t_0
\bigr).
$$

Here the suppressed arguments in `LB.pullGen` are the evident line bundle, family, and weights determined by the displayed generator and pullback morphism.

          (β) For all indices

$$
j_0:a.D_0.P.L.\iota,\quad
j_M:W.P.D.toPre.P.L.\iota,\quad
j_{M'}:W'.P.D.toPre.P.L.\iota,\quad
j_L:W.P.U.LG.L.\iota,\quad
j_{L'}:W'.P.U.LG.L.\iota,
$$

if the three openness conditions

$$
\top\le
(v\gg (W.P.U.gt(n)).pG.left)^{-1}
\bigl(
\mathrm{LB.div}(a.D_0.P.L.\mathrm{pull}(W.\varphi),W.P.D.toPre.P.L)
\bigr).U(\lambda\_,j_0,j_M),
$$

$$
\top\le
(v\gg \psi_n\gg (W'.P.U.gt(n)).pG.left)^{-1}
\bigl(
\mathrm{LB.div}(a.D_0.P.L.\mathrm{pull}(W'.\varphi),W'.P.D.toPre.P.L)
\bigr).U(\lambda\_,j_0,j_{M'}),
$$

$$
\top\le
(v\gg (\mathrm{Out.fstG}(I,n,W.t.G)).left)^{-1}
\bigl(
\mathrm{LB.div}(W'.P.U.LG.L.\mathrm{pull}(\psi.hom.left),W.P.U.LG.L)
\bigr).U(\lambda\_,j_{L'},j_L)
$$

hold, then

$$
\begin{aligned}
&\operatorname{valR}\bigl(
v\gg (W.P.U.gt(n)).pG.left;\,
\mathrm{LB.div}(a.D_0.P.L.\mathrm{pull}(W.\varphi),W.P.D.toPre.P.L).U(\lambda\_,j_0,j_M);\,
(W.w.s(\lambda\_,j_0,j_M)).val
\bigr)\\
&\quad\cdot
\operatorname{valR}\bigl(
v;\,
\mathrm{LB.div}(W.P.D.toPre.P.L.\mathrm{pull}((W.P.U.gt(n)).pG.left),
W.P.U.LG.L.\mathrm{pull}((\mathrm{Out.fstG}(I,n,W.t.G)).left)).U(\lambda\_,j_M,j_L);\,
(W.P.U.w(n)).s(\lambda\_,j_M,j_L).val
\bigr)\\
&=
\operatorname{valR}\bigl(
v\gg \psi_n\gg (W'.P.U.gt(n)).pG.left;\,
\mathrm{LB.div}(a.D_0.P.L.\mathrm{pull}(W'.\varphi),W'.P.D.toPre.P.L).U(\lambda\_,j_0,j_{M'});\,
(W'.w.s(\lambda\_,j_0,j_{M'})).val
\bigr)\\
&\quad\cdot
\operatorname{valR}\bigl(
v\gg \psi_n;\,
\mathrm{LB.div}(W'.P.D.toPre.P.L.\mathrm{pull}((W'.P.U.gt(n)).pG.left),
W'.P.U.LG.L.\mathrm{pull}((\mathrm{Out.fstG}(I,n,W'.t.G)).left)).U(\lambda\_,j_{M'},j_{L'});\,
(W'.P.U.w(n)).s(\lambda\_,j_{M'},j_{L'}).val
\bigr)\\
&\quad\cdot
\operatorname{valR}\bigl(
v\gg (\mathrm{Out.fstG}(I,n,W.t.G)).left;\,
\mathrm{LB.div}(W'.P.U.LG.L.\mathrm{pull}(\psi.hom.left),W.P.U.LG.L).U(\lambda\_,j_{L'},j_L);\,
(w_L.s(\lambda\_,j_{L'},j_L)).val
\bigr).
\end{aligned}
$$

This completes the definition of `ArcWit.Agree`.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.RigidArc`

This is a definition of a closed proposition, with no ambient parameters from the section. It asserts the following.

For every type $E:\mathrm{Type}$ with `[Field E]`, `[NumberField E]`, and `[IsCMField E]`; for every $H:\mathrm{Host}(E)$; every $D:\mathrm{Datum}(H)$; every $l:\mathrm{Level}(H)$; every $Xo:\mathrm{Moduli}(D,l)$; every $c:\mathrm{Coeff}(l)$; every type $k:\mathrm{Type}$ with `[Field k]`; every ring homomorphism $bF:c.F\to k$; every

$$
a:\mathrm{ArcIn}(D,l,\operatorname{id}_{c.F},k,bF);
$$

every pair of types $O,O':\mathrm{Type}$ with `[CommRing O]` and `[CommRing O']`; every pair of ring homomorphisms

$$
\beta:O\to c.F,\qquad \beta':O'\to c.F;
$$

every pair of models

$$
Y:\mathrm{Model}(Xo,c,\beta),\qquad Y':\mathrm{Model}(Xo,c,\beta');
$$

every pair of morphisms

$$
\chi:\operatorname{Sp}(\operatorname{PowerSeries}k)\to Y.X,\qquad
\chi':\operatorname{Sp}(\operatorname{PowerSeries}k)\to Y'.X;
$$

every pair of `ArcWit` witnesses

$$
W:\mathrm{ArcWit}\bigl(Y,a.\mathrm{restrict}(\beta),I,\operatorname{PowerSeries}.C,\operatorname{PowerSeries}.X,\chi\bigr),
$$

$$
W':\mathrm{ArcWit}\bigl(Y',a.\mathrm{restrict}(\beta'),I,\operatorname{PowerSeries}.C,\operatorname{PowerSeries}.X,\chi'\bigr),
$$

where $I=\operatorname{Ideal.span}\{\operatorname{PowerSeries}.X\}$; and every pair of morphisms

$$
y,y':\operatorname{Sp}(\operatorname{FractionRing}(\operatorname{PowerSeries}k))\to Xo.XF(c),
$$

if the four equations

$$
y\gg Y.j=\mathrm{Out.jK}(\operatorname{PowerSeries}k)\gg \chi,
$$

$$
y'\gg Y'.j=\mathrm{Out.jK}(\operatorname{PowerSeries}k)\gg \chi',
$$

$$
y\gg \mathrm{pullback.snd}
=
\mathrm{Out.jK}(\operatorname{PowerSeries}k)
\gg \operatorname{spMap}(\operatorname{PowerSeries}.C)
\gg \operatorname{spMap}(bF),
$$

$$
y'\gg \mathrm{pullback.snd}
=
\mathrm{Out.jK}(\operatorname{PowerSeries}k)
\gg \operatorname{spMap}(\operatorname{PowerSeries}.C)
\gg \operatorname{spMap}(bF)
$$

hold, where the `pullback.snd` is the second projection of the defining pullback of $Xo.XF(c)$, then

$$
y=y'
$$

and there exists an isomorphism

$$
\psi:W.t.G\cong W'.t.G
$$

in the over-category over $\operatorname{Sp}(\operatorname{PowerSeries}k)$ such that

$$
W.\mathrm{Agree}(W',\psi)
$$

holds, where `Agree` is the proposition defined in D2.
