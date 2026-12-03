---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/UniformisationConclusion.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.toRingAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ofRingAct"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1e34157c28d5de0eb31cd1ec6771e1cf17f9aae928df0190faa907f7194f8058", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 20, "verified": 2, "wrong": 0}
---

# Setting

This module is a `noncomputable` section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and also opens the scoped notation `CategoryTheory.Obj` and `Classical`.

Throughout, there is an implicit small type $E$ in `Type` with `Field E`, `NumberField E`, and `NumberField.IsCMField E`; its ring of integers is denoted $\mathcal O_E$. Schemes are `Scheme.{0}`. Several auxiliary structures such as `Datum`, `Level`, `SAB`, `Out.DegData`, `Out.PolAV`, etc. live in `Type 1` as specified by their reference signatures. All ring and field parameters named $R,O,O',F,F'$ are small types in `Type` unless stated otherwise.

The module uses the following ambient variables in successive sections:

- For D5–D10: implicit $R$ with `CommRing R` and `IsDomain R`, implicit $O$ with `CommRing O` and `StarRing O` where used, implicit $D : \text{Out.DegPre }R$, and implicit $F$ with `Field F` and `Algebra (FractionRing R) F`.
- For D11–D13: an implicit host $H : \text{Host }E$.
- For D14–D16 and D20–D21: implicit $D : \text{Datum }H$, $l : \text{Level }H$, $Xo : \text{Moduli }D\,l$, $c : \text{Coeff }l$, $O$ with `CommRing O`, and $\beta : O \to c.F$.
- The star-ring structure `H.starRing` is installed locally with `letI` wherever needed.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host.starRing`

Implicit parameter: $E$ with the ambient field/number-field/CM assumptions. Explicit parameter: $H : \text{Host }E$.

This is a reducible definition of a `StarRing` structure on the ring of integers $\mathcal O_E$. Its star operation is the ring automorphism $H.\mathrm{bar}$. The structure proves:

- $\operatorname{star}(\operatorname{star} a)=a$ for all $a$, using `H.bar_eq` and the fact that complex conjugation is involutive.
- $\operatorname{star}(a+b)=\operatorname{star}a+\operatorname{star}b$, using that $H.\mathrm{bar}$ is additive.
- $\operatorname{star}(a b)=\operatorname{star}b\,\operatorname{star}a$, using multiplicativity of $H.\mathrm{bar}$ and commutativity of the ring of integers.

It is not globally registered as an instance; later definitions use it as a local star-ring structure.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.toRingAct`

Implicit parameters: $O$ with `CommRing O`, a scheme $S$ in `Scheme.{0}`, a group object $G$ over $S$ with `GrpObj G` and `IsCommMonObj G`. Explicit parameter: an object $a$ of type `OAct O G`.

It constructs an object of type `Out.RingAct G O`. Its underlying action is $a.\mathrm{act}$, its monomorphism proof is $a.\mathrm{hom}$, its one law is $a.\mathrm{one}$, its addition law is $a.\mathrm{add}$. Its multiplication law is the one required by `Out.RingAct`, namely $\mathrm{act}(x y)=\mathrm{act}(y)\gg\mathrm{act}(x)$; it is obtained from the `OAct` multiplication law $\mathrm{act}(x y)=\mathrm{act}(x)\gg\mathrm{act}(y)$ after commuting $x y$ in the commutative ring $O$.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ofRingAct`

Implicit parameters: $O$ with `CommRing O`, $S$ in `Scheme.{0}`, $G$ over $S$ with `GrpObj G` and `IsCommMonObj G`. Explicit parameter: an object $a$ of type `Out.RingAct G O`.

It constructs an object of type `OAct O G`. It copies the action, the monomorphism proof, and the one law from $a$. Its multiplication law is the `OAct` law $\mathrm{act}(x y)=\mathrm{act}(x)\gg\mathrm{act}(y)$, obtained from the reversed multiplication law of `Out.RingAct` after commuting $x y$. Its addition law is $a.\mathrm{map\_add}$.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.valF`

Implicit parameters: $F$ with `Field F`, and $X$ in `Scheme.{0}`. Explicit parameters: $x : \operatorname{Sp}F \to X$, an open $U$ of $X$, and a section $f\in \Gamma(X,U)$.

It defines a noncomputable element of $F$ as follows. If the whole scheme $\operatorname{Sp}F$ maps into $U$ under $x$, i.e. if $\top\le x^{-1}U$, then $valF(x,U,f)$ is the image of $f$ under the map

$$
\Gamma(X,U)\to \Gamma(\operatorname{Sp}F,\top)\cong F,
$$

where the last isomorphism is `Scheme.ΓSpecIso (CommRingCat.of F)`. If the containment fails, the value is $0$.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; $O$ with `CommRing O` and `StarRing O`. Explicit parameters: $D : \text{Out.DegPre }R$, an instance `Module O D.X`, an action $oa : D.\mathrm{OAct}\,O$, and an element $w_0:O$.

It defines a proposition: there exists a generator $u$ of the line-bundle combination

$$
D.P.L.\mathrm{LinComb}(\varphi,\varepsilon)
$$

with index set `Fin 4`, maps

$$
\varphi = \bigl(\mathrm{padd}_{D.P.A}(\mathrm{id},oa.onB.\mathrm{act}\,w_0),\ \mathrm{id},\ oa.onB.\mathrm{act}\,w_0,\ \eta_{D.P.A}\bigr)
$$

and exponents

$$
\varepsilon=(1,-2,-1,2),
$$

such that:

1. $u$ is a generator;
2. the pullback of $u$ along the identity section $eSec(D.P.A)$ is correlated with the one-generator;
3. for every $y:D.X$, the generator

$$
D.\tau(y,w_0\cdot y)\cdot \operatorname{pull}_{D.xK(y)}(u)
$$

is correlated with

$$
D.\psi(y)\cdot D.rigK.
$$

The correlation is expressed by the earlier `LB.Gen.Corr` relation.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PsiUnitOn`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`. Explicit parameters: $D : \text{Out.DegPre }R$, a point $\chi:D.X$, and a set $U\subseteq \operatorname{Sp}R$.

It asserts: for every index $j:\mathrm{PUnit}\to D.P.L.\iota$, every affine open $V\subseteq \operatorname{Sp}R$ with $V\subseteq U$, every containment

$$
V\le (D.c\,\chi)^{-1}D.P.L.U(j(\mathrm{unit})),
$$

and every containment

$$
jK_R^{-1}V\le \bigl(D.P.L.\mathrm{LinComb}(\lambda\_,D.xK(\chi),\lambda\_\mapsto -1)\bigr).U(j),
$$

there exists a unit $r\in\Gamma(\operatorname{Sp}R,V)$ such that the image of $r$ under the map induced by $jK_R:\operatorname{Sp}(\operatorname{FractionRing}R)\to \operatorname{Sp}R$ equals the restriction of the section component $(D.\psi(\chi)).s(j)$ to that open.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.GtAct`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; $O$ with `CommRing O` and `StarRing O`; $D:\text{Out.DegPre }R$; $F$ with `Field F` and `Algebra (FractionRing R) F`. Explicit parameters: an instance `Module O D.X`, an action $oa:D.\mathrm{OAct}\,O$, an element $a:O$, and two points $g,g':\text{Out.GtPtF }D\,F$.

It defines a proposition $GtAct(oa,a,g,g')$: first,

$$
g'.b = g.b \gg oa.onB.\mathrm{act}(a),
$$

and second, for every generator $u$ of

$$
D.P.L.\mathrm{LinComb}(\mathrm{rosati}\varphi_{D.P.A}(oa.onB.\mathrm{act}(\operatorname{star}a),oa.onB.\mathrm{act}(a)),\mathrm{rosati}\varepsilon),
$$

if $u$ is a generator and its pullback along the zero section is correlated with the one-generator, then for every $\chi:D.X$ the generator

$$
g.s(\operatorname{star}a\cdot \chi)\cdot \operatorname{pull}_{\mathrm{lift}(D.cF(\chi),g.b)}(u)
$$

is correlated with $g'.s(\chi)$.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAdd`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; $D:\text{Out.DegPre }R$; $F$ with `Field F` and `Algebra (FractionRing R) F`; and $k:\mathbb N$. Explicit parameters: $p,p',p'':\text{Out.QkPt }D\,F\,k$.

It asserts: there exists $q:\text{Out.QkPt }D\,F\,k$ such that

$$
q.y=p.y+p'.y,
$$

the $g$-parts satisfy $p.g.\mathrm{IsAdd}(p'.g,q.g)$, and $q$ is equivalent to $p''$ under `Out.QkPt.Equiv`.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAct`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; $O$ with `CommRing O` and `StarRing O`; $D:\text{Out.DegPre }R$; $F$ with `Field F` and `Algebra (FractionRing R) F`. Explicit parameters: an instance `Module O D.X`, an action $oa:D.\mathrm{OAct}\,O$, an element $a:O$, a natural $k$, and $p,p':\text{Out.QkPt }D\,F\,k$.

It asserts: there exists $q:\text{Out.QkPt }D\,F\,k$ such that

$$
q.y=a\cdot p.y,
$$

the $g$-parts satisfy $GtAct(oa,a,p.g,q.g)$, and $q$ is equivalent to $p'$.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkExt`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; $D:\text{Out.DegPre }R$; $F$ with `Field F` and `Algebra (FractionRing R) F`; $F'$ with `Field F'` and `Algebra (FractionRing R) F'`; and $k:\mathbb N$. Explicit parameters: a ring homomorphism $f:F\to F'$, and points $p:\text{Out.QkPt }D\,F\,k$, $p':\text{Out.QkPt }D\,F'\,k$.

It asserts:

$$
p'.y=p.y,\qquad
p'.g.b_{\mathrm{left}}=\operatorname{spMap}(f)\gg p.g.b_{\mathrm{left}},
$$

and for every $\chi$, the generator $p'.g.s(\chi)$ is correlated with the pullback of $p.g.s(\chi)$ along $\operatorname{spMap}(f)$.

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif`

Implicit parameters: $E$ with the ambient assumptions and $H:\text{Host }E$. Explicit parameters: $R$ with `CommRing R` and `IsDomain R`, an ideal $I$ of $R$, and $t:\text{SAB }H(\operatorname{Sp}R)$.

It is a structure with the following fields, in order:

1. `D` : an object of type `Out.DegData R I`.
2. `mod` : an instance `Module (𝓞 E) D.toPre.X`.
3. `oD` : after installing `H.starRing`, an object of type `D.toPre.OAct (𝓞 E)`.
4. `A` : an object of type `Out.PolAV (Sp (FractionRing R))`.
5. `oA` : after installing `H.starRing`, an object of type `A.OAct (𝓞 E)`.
6. `U` : an object of type `Out.Unif I D A t.G`.
7. `bundle` : an equality $U.LG=t.PP$ of rigid line bundles.
8. `lin` : after installing `H.starRing`, the condition
   

$$
U.toUnifPre.\mathrm{OLinear}(\mathcal O_E,oD,oA,t.act.toRingAct).
$$

9. `w0` : after installing `H.starRing`, an object of type
   

$$
\text{TraceFormTwistIso }D.toPre\,oD\,H.w0.
$$

The `mod` field is registered as an instance.

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.ToA`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; an ideal $I$ of $R$; $t:\text{SAB }H(\operatorname{Sp}R)$. Explicit parameters: a `PELUnif` object $P$ over $I,t$, a field $F$ with `Field F` and `Algebra (FractionRing R) F`, a natural $k$, a point $p:\text{Out.QkPt }P.D.toPre\,F\,k$, and a morphism

$$
x:\text{Out.TFK}_{R,F}\to P.A.A.
$$

It defines the predicate $P.\mathrm{ToA}(F,k,p,x)$ to be exactly

$$
\text{Out.QkToAkU}(P.U.toUnifPre,F,k,p,x).
$$

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.TorsionIso`

Implicit parameters: $R$ with `CommRing R` and `IsDomain R`; an ideal $I$ of $R$; $t:\text{SAB }H(\operatorname{Sp}R)$. Explicit parameter: $P:\text{PELUnif }I\,t$.

It defines a proposition. After installing `H.starRing`, for every field $F$ with `Field F`, `IsAlgClosed F`, and `Algebra (FractionRing R) F`, and every natural $k$ with $1\le k$, there exists a function

$$
f:\text{Out.QkPt }P.D.toPre\,F\,k\to
\bigl(\text{Out.TFK}_{R,F}\to P.A.A\bigr)
$$

such that:

1. for all $p,x$, $P.\mathrm{ToA}(F,k,p,x)$ holds iff $x=f(p)$;
2. every $x$ with $x^k=1$ is in the image of $f$;
3. for all $p,p'$, $f(p)=f(p')$ iff $p$ and $p'$ are equivalent under `Out.QkPt.Equiv`;
4. if $QkAdd(p,p',p'')$, then $f(p'')=f(p)f(p')$;
5. if $QkAct(P.oD,a,p,p')$, then $f(p')=f(p)\gg P.oA.\mathrm{act}(a)$;
6. for all $p,p'$ and $z:F^\times$,
   

$$
\text{Out.WeilQkIs}(P.D.toPre,F,k,p,p',z)
   \iff
   \text{Out.WeilIs}(P.A.A,P.A.L,k,f(p),f(p'),\mathrm{unitOn}(z)).
$$

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.SplitFibres`

Implicit parameters: $D:\text{Datum }H$, $l:\text{Level }H$, $Xo:\text{Moduli }D\,l$, $c:\text{Coeff }l$, $O$ with `CommRing O`, and $\beta:O\to c.F$. Explicit parameter: $Y:\text{Model }Xo\,c\,\beta$.

It asserts: for every point $x$ of $Y.X$, there exist a field $k$, a `Field k` instance, and an algebra structure over the residue field $Y.X.\mathrm{residueField}(x)$ such that $k$ is finite-dimensional and separable over that residue field, and there exists a split extension

$$
S:\text{SplitExt}(\operatorname{Sp}k)
$$

which is a $Gt$-datum for the pullback of $Y.t.G$ along the canonical morphism

$$
\operatorname{Sp}k\to \operatorname{Sp}(Y.X.\mathrm{residueField}(x))\to Y.X.
$$

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.UniformisationConclusion`

Implicit parameters: $E$ with the ambient assumptions and $H:\text{Host }E$. Explicit parameters: $R$ with `CommRing R`, `IsDomain R`, and `IsLocalRing R`; an object $t:\text{SAB }H(\operatorname{Sp}R)$; and a set $U\subseteq \operatorname{Sp}R$.

It asserts: there exists $P:\text{PELUnif}(\operatorname{maxIdeal}R,t)$ such that:

1. for every $y:P.D.toPre.X$, the predicate $PsiUnitOn(P.D.toPre,y,U)$ holds;
2. $P.\mathrm{TorsionIso}$ holds.

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N3`

Implicit parameters: $D:\text{Datum }H$, $l:\text{Level }H$, $Xo:\text{Moduli }D\,l$, $c:\text{Coeff }l$, $O$ with `CommRing O`, and $\beta:O\to c.F$. Explicit parameter: $Y:\text{Model }Xo\,c\,\beta$.

It asserts: for every $R$ with `CommRing R`, `IsDomain R`, `IsLocalRing R`, and `CharZero R`, if $R$ is Noetherian, integrally closed, and adically complete at its maximal ideal, then for every morphism $\xi:\operatorname{Sp}R\to Y.X$, every $t:\text{SAB }H(\operatorname{Sp}R)$, every `SABMap t Y.t ξ`, if the preimage

$$
\xi^{-1}(\mathrm{abLocus}(Y.t.G))
$$

is nonempty, and if there exists a split extension

$$
S:\text{SplitExt}(\operatorname{Sp}(\operatorname{ResidueField}R))
$$

which is a $Gt$-datum for the pullback of $t.G$ along the residue map, then

$$
\mathrm{UniformisationConclusion}(t,\xi^{-1}(\mathrm{abLocus}(Y.t.G)))
$$

holds.

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIsoQ`

Explicit parameters: $D:\text{Datum }H$, $R$ with `CommRing R` and `IsDomain R`, $D_0:\text{Out.DegPre }R$, an instance `Module (𝓞 E) D₀.X`, an action

$$
oa:D_0.\mathrm{OAct}(\mathcal O_E)
$$

after installing `H.starRing`, a field $F$ with `Field F`, and `Algebra (FractionRing R) F`.

It is a structure with the following fields, in order:

1. `ζ` : $\mathbb N\to F^\times$.
2. `ζ_prim` : for every $n>0$, $\zeta_n$ is a primitive $n$-th root of unity.
3. `ζ_pow` : for $n,m>0$, $\zeta_{nm}^{m}=\zeta_n$.
4. `ev` : for every $n:\mathbb N$, a map $D.La\to \text{Out.QkPt }D_0\,F\,n$.
5. `add` : for $n>0$ and $a,b:D.La$, $QkAdd(ev_n(a),ev_n(b),ev_n(a+b))$.
6. `lin` : after installing `H.starRing`, for $n>0$, $x:\mathcal O_E$, and $a:D.La$,
   

$$
QkAct(oa,x,ev_n(a),ev_n(x\cdot a)).
$$

7. `ker` : for $n>0$ and $a,b:D.La$,
   

$$
\text{Out.QkPt.Equiv}(D_0,F,ev_n(a),ev_n(b))
   \iff
   \exists e:D.La,\ a=b+n\cdot e.
$$

8. `onto` : for $n>0$, every $p:\text{Out.QkPt }D_0\,F\,n$ is equivalent to some $ev_n(a)$.
9. `tower` : for $n,m>0$ and $a:D.La$, there exists $q:\text{Out.QkPt }D_0\,F\,n$ such that
   

$$
q.y=(ev_{nm}(a)).y,\quad
   \text{Out.GtPtF.IsNsmul}(m,(ev_{nm}(a)).g,q.g),
$$

   and $q$ is equivalent to $ev_n(a)$.
10. `isom` : for $n>0$ and $a,b:D.La$,
    

$$
\text{Out.WeilQkIs}(D_0,F,n,ev_n(a),ev_n(b),((\zeta_n^{D.EF(a,b)}:F^\times):F)).
$$

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn`

Explicit parameters: $D:\text{Datum }H$, $l:\text{Level }H$, $c:\text{Coeff }l$ (implicit), $O$ with `CommRing O` (implicit), $\beta:O\to c.F$, $O'$ with `CommRing O'` and `IsDomain O'`, and $b:O\to O'$.

It is a structure with the following fields, in order:

1. `D₀` : an object of type `Out.DegPre O'`.
2. `mod` : an instance `Module (𝓞 E) D₀.X`.
3. `oa` : after installing `H.starRing`, an object of type `D₀.OAct (𝓞 E)`.
4. `nontriv` : `Nontrivial D₀.X`.
5. `even` : $D_0.\mathrm{PsiEven}$.
6. `bimult` : $D_0.\mathrm{TauBimult}$.
7. `gen` : for every $y:D_0.X$, $PsiUnitOn(D_0,y,\mathrm{Set.univ})$.
8. `w0` : after installing `H.starRing`, an object of type `TraceFormTwistIso D₀ oa H.w0`.
9. `be` : a $\mathbb Z$-bilinear form on $D_0.X$.
10. `be_symm` : for all $y,z$, $be(y,z)=be(z,y)$.
11. `be_pos` : for every $y\neq 0$, $0<be(y,y)$.
12. `be_adj` : for every $a:\mathcal O_E$ and $y,z:D_0.X$,
    

$$
be(a\cdot y,z)=be(y,H.\mathrm{bar}(a)\cdot z).
$$

13. `be_dvd` : for all $y,z$, $(2l.M':\mathbb Z)\mid be(y,z)$.
14. `eta` : a map $D.La\to \text{Out.QkPt }D_0(\operatorname{FractionRing}O')\,l.M$.
15. `etaA` : a map $D.La\to \text{Out.QkPt }D_0(\operatorname{FractionRing}O')\,l.A$.
16. `geom` : after installing `H.starRing`, for every field $F$ with `Field F`, `IsAlgClosed F`, and `Algebra (FractionRing O') F`, every $r,z:O$, if
    

$$
((\beta r:c.F):\mathbb C)=H.rt0,\qquad
    ((\beta z:c.F):\mathbb C)=\zeta(l.A),
$$

    and every ring homomorphism $f:O'\to F$ which equals the canonical map $O'\to \operatorname{FractionRing}O'\to F$, then:
    - for every $\tau:\mathcal O_E\to F$, there exists $n$ such that
      

$$
\mathrm{LieMult}(\mathrm{ofRingAct}(oa.onB.toRingAct),\operatorname{spMap}f,\tau,n)
$$

      and
      

$$
n+\operatorname{finrank}_{\mathcal O_E}D_0.X
      =
      \begin{cases}
      D.p,& \tau(H.rt)=f(b r),\\
      D.q,& \tau(H.rt)\ne f(b r);
      \end{cases}
$$

    - there exists $I:\text{TateIsoQ }D\,D_0\,oa\,F$ such that
      

$$
(I.\zeta(l.A):F)=f(b z),
$$

      and for every $a:D.La$ and every $q$,
      

$$
QkExt(\mathrm{algebraMap}_{(\operatorname{FractionRing}O')\to F},etaA(a),q)
      \Rightarrow
      \text{Out.QkPt.Equiv}(D_0,F,q,I.ev_{l.A}(a)),
$$

      and for every $a$ in the submodule
      

$$
l.Mb.\mathrm{map}(H.\mathrm{bar})\cdot \top\subseteq D.La
$$

      and every $q$,
      

$$
QkExt(\mathrm{algebraMap}_{(\operatorname{FractionRing}O')\to F},eta(a),q)
      \Rightarrow
      \text{Out.QkPt.Equiv}(D_0,F,q,I.ev_{l.M}(a)).
$$

The `mod` field is registered as an instance.

## D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRel`

Implicit parameters: $F$ with `Field F`; schemes $B,B_0$ in `Scheme.{0}`; line bundles $M:\text{LB }B$ and $M_0:\text{LB }B_0$; a morphism $\varphi:B\to B_0$; an isomorphism of line bundles

$$
w:\text{LB.Iso}(M,M_0.\mathrm{pull}(\varphi));
$$

an index type $K$ with `Fintype K`; maps $pt:K\to(\operatorname{Sp}F\to B)$, $pt_0:K\to(\operatorname{Sp}F\to B_0)$, and $\varepsilon:K\to\mathbb Z$. Explicit parameters: generators

$$
t:\text{LB.Gen}(M.\mathrm{LinComb}(pt,\varepsilon)),\qquad
t_0:\text{LB.Gen}(M_0.\mathrm{LinComb}(pt_0,\varepsilon)),
$$

and a scalar $x:F$.

It asserts:

1. For every $k:K$, $pt(k)\gg\varphi=pt_0(k)$.
2. For every choice of charts $j:K\to M.\iota$ and $j_0:K\to M_0.\iota$, if for every $k$ the whole $\operatorname{Sp}F$ maps into the relevant chart of the divisor
   

$$
\mathrm{LB.div}(M_0.\mathrm{pull}(\varphi),M),
$$

   then
   

$$
valF(\mathrm{id}_{\operatorname{Sp}F}, t.s(j))
   =
   x\cdot
   \prod_k valF(pt(k), w.s(j_0(k),j(k)))^{- \varepsilon(k)}
   \cdot
   valF(\mathrm{id}_{\operatorname{Sp}F}, t_0.s(j_0)).
$$

## D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.HasArcData`

Implicit parameters: $D:\text{Datum }H$, $l:\text{Level }H$, $Xo:\text{Moduli }D\,l$, $c:\text{Coeff }l$, $O$ with `CommRing O`, and $\beta:O\to c.F$. Explicit parameters: $Y:\text{Model }Xo\,c\,\beta$, a type $O'$ with `CommRing O'` and `IsDomain O'`, a map $b:O\to O'$, an arc object $a:\text{ArcIn }D\,l\,\beta\,O'\,b$, a type $R$ with `CommRing R` and `IsDomain R`, an ideal $I$ of $R$, a map $f:O'\to R$, an element $u:R$, and a morphism $\chi:\operatorname{Sp}R\to Y.X$.

It asserts the existence of:

- $t:\text{SAB }H(\operatorname{Sp}R)$;
- $m:\text{SABMap }t\,Y.t\,\chi$;
- $P:\text{PELUnif }I\,t$;
- a morphism
  

$$
\varphi:P.D.toPre.P.A_{\mathrm{left}}\to a.D_0.P.A_{\mathrm{left}};
$$

- an equality
  

$$
eSec(P.D.toPre.P.A)\gg\varphi
  =
  \operatorname{spMap}(f)\gg eSec(a.D_0.P.A);
$$

- an isomorphism of line bundles
  

$$
w:\text{LB.Iso}(P.D.toPre.P.L,a.D_0.P.L.\mathrm{pull}(\varphi));
$$

- an $\mathcal O_E$-linear equivalence
  

$$
e:a.D_0.X\simeq_{\mathcal O_E}P.D.toPre.X;
$$

such that, with the star-ring structure from `H.starRing` in force:

1. $\mathrm{IsGrpPullback}(P.D.toPre.P.A,a.D_0.P.A,\operatorname{spMap}f,\varphi)$.
2. $w$ is a generator.
3. The rigidifications are compatible under $w$ and $\varphi$: the image of $P.D.toPre.rig$ under the relevant `linCombIso` is correlated with the pullback of $a.D_0.rig$.
4. For every $x:\mathcal O_E$,
   

$$
(P.oD.onB.\mathrm{act}(x))_{\mathrm{left}}\gg\varphi
   =
   \varphi\gg (a.oa.onB.\mathrm{act}(x))_{\mathrm{left}}.
$$

5. For every $y:a.D_0.X$,
   

$$
(P.D.toPre.c(e(y)))_{\mathrm{left}}\gg\varphi
   =
   \operatorname{spMap}(f)\gg (a.D_0.c(y))_{\mathrm{left}}.
$$

6. For every field $F$ with `Field F`, `IsAlgClosed F`, `Algebra (FractionRing R) F`, and `Algebra (FractionRing O') F`, and every $u_F:F$, if the two evident algebra maps from $\operatorname{FractionRing}O'$ and $\operatorname{FractionRing}R$ agree on the images of $O'$ and $R$, and if
   

$$
u_F=\mathrm{algebraMap}(u),
$$

   then:
   - for every $y:a.D_0.X$,
     

$$
\mathrm{GenRel}\bigl(w,\operatorname{pull}(P.D.toPre.\psi(e(y))),
     \operatorname{pull}(a.D_0.\psi(y)),u_F^{a.be(y,y)/2}\bigr);
$$

   - for every $y_F:\operatorname{Sp}F\to Xo.XF(c)$ with
     

$$
y_F\gg Y.j = jFK_{R,F}\gg jK_R\gg\chi,
$$

     for every natural $k$, every $p_0:\text{Out.QkPt }a.D_0(\operatorname{FractionRing}O')\,k$, and every
     

$$
\sigma:\mathbf 1_{\mathrm{Over}(Xo.XF(c))}\to Y.oF.t.G,
$$

     assuming the level condition: either $k=l.A$ and there exists $v$ with $p_0$ heterogeneously equal to $a.etaA(v)$ and $\sigma=Y.oF.etaA(v)$, or $k=l.M$ and there exists $v\in l.Mb.\mathrm{map}(H.\mathrm{bar})\cdot\top\subseteq D.La$ with $p_0$ heterogeneously equal to $a.eta(v)$ and $\sigma=Y.oF.eta(v)$, then for every
     

$$
q_0:\text{Out.QkPt }a.D_0\,F\,k,\quad
     q:\text{Out.QkPt }P.D.toPre\,F\,k,\quad
     x:\text{Out.TFK}_{R,F}\to P.A.A,
$$

     if
     

$$
QkExt(\mathrm{algebraMap}_{(\operatorname{FractionRing}O')\to F},p_0,q_0),
     \quad q.y=e(q_0.y),
$$

     and for all $z$,
     

$$
\mathrm{GenRel}\bigl(w,q.g.s(e(z)),q_0.g.s(z),u_F^{a.be(q_0.y,z)/k}\bigr),
$$

     and if the compatibility equation
     

$$
x_{\mathrm{left}}\gg P.U.gen.\mathrm{inv}_{\mathrm{left}}\gg
     \operatorname{pullback.fst}(t.G.hom,jK_R)\gg m.\varphi
     =
     y_F\gg \sigma_{\mathrm{left}}\gg Y.m.\varphi
$$

     holds, then $P.\mathrm{ToA}(F,k,q,x)$ holds.

## D21. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N4`

Implicit parameters: $D:\text{Datum }H$, $l:\text{Level }H$, $Xo:\text{Moduli }D\,l$, $c:\text{Coeff }l$, $O$ with `CommRing O`, and $\beta:O\to c.F$. Explicit parameter: $Y:\text{Model }Xo\,c\,\beta$.

It asserts: for every $O'$ with `CommRing O'`, `IsDomain O'`, and `CharZero O'`, every $b:O\to O'$, every $\varpi:O'$, and every $a:\text{ArcIn }D\,l\,\beta\,O'\,b$, if either

- $O'$ is a field and $\varpi=1$, or
- $O'$ is a discrete valuation ring, $\varpi$ is irreducible, and $O'$ is adically complete at the ideal generated by $\varpi$,

then there exists a morphism

$$
\chi:\operatorname{Sp}(\mathrm{PowerSeries}\,O')\to Y.X
$$

such that:

1. For every $\chi':\operatorname{Sp}(\mathrm{PowerSeries}\,O')\to Y.X$, $\chi'=\chi$ iff all of the following hold:
   - $\chi'\gg Y.s = \operatorname{spMap}(\mathrm{PowerSeries}.C)\gg \operatorname{spMap}(b)$;
   - for every point $x:\operatorname{Sp}(\mathrm{PowerSeries}\,O')$,
     

$$
\chi'(x)\in \mathrm{abLocus}(Y.t.G)
     \iff
     \mathrm{PowerSeries}.X\notin x.asIdeal;
$$

   - for every $x$, if
     

$$
\mathrm{PowerSeries}.C(\varpi)\cdot \mathrm{PowerSeries}.X\notin x.asIdeal,
$$

     then $\chi'(x)\in \mathrm{range}(Y.j)$;
   - $Y.\mathrm{HasArcData}(a,(\mathrm{PowerSeries}.X),(\mathrm{PowerSeries}.C),\mathrm{PowerSeries}.X,\chi')$.
2. If $\varpi$ is irreducible, then for every $y':\operatorname{Sp}O'\to Y.X$ and every
   

$$
ev:\mathrm{PowerSeries}\,O'\to O',
$$

   if
   

$$
y'\gg Y.s=\operatorname{spMap}(b),
   \quad
   \mathrm{range}(jK_{O'}\gg y')\subseteq \mathrm{range}(Y.j),
$$

   and
   

$$
Y.\mathrm{HasArcData}(a,(\varpi),\mathrm{id}_{O'},\varpi,y'),
$$

   and if $ev$ fixes constants and sends the power-series variable to $\varpi$, then
   

$$
\operatorname{spMap}(ev)\gg\chi=y'.
$$

## D22. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PartI`

This is a proposition with no parameters. It asserts

$$
N_0
$$

and, for every small type $E$ with `Field E`, `NumberField E`, and `IsCMField E`, every host $H:\text{Host }E$, and every datum $D:\text{Datum }H$, if $1\le D.p+D.q$, then for every family

$$
Xo:\prod_{l:\text{Level }H}\text{Moduli }D\,l,
$$

there exists a family

$$
Y:\prod_{p:\mathbb N}\prod_{W:\text{ValuationSubring }\mathbb C}
(p\text{ prime})\to ((p:\mathbb C)\in W.\mathrm{nonunits})\to
\text{LocalSystem }Xo\,p\,W
$$

such that:

1. for every $p,W$, every proof $hp:p$ is prime, and every proof $hW:(p:\mathbb C)\in W.\mathrm{nonunits}$,
   

$$
N_2(Y(p,W,hp,hW)),
$$

   and for every index $i$,
   

$$
(Y(p,W,hp,hW,i)).\mathrm{SplitFibres},\qquad
   (Y(p,W,hp,hW,i)).N_3,\qquad
   (Y(p,W,hp,hW,i)).N_4;
$$

2. $N_6(Y)$ holds.
