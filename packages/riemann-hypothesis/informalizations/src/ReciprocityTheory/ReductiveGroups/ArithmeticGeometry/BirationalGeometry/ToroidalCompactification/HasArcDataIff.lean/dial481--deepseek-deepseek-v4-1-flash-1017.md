---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/HasArcDataIff.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.valR", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsRigIso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.eTwoPi", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SumsAt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrameAt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.thetaCharOff", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsFnInRigFrame", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.chiVal", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTorusPt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4da48c5862a3eceb8bc271ee3978455b147790a31e7c17a1167c57ae840d5180", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 1, "verified": 9, "wrong": 4}
---

# Setting

This module is a `noncomputable section` in the namespace  
`ReciprocityTheory.ChartRestriction.G.Geo.Tor`.

It opens `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and uses the scoped namespaces `CategoryTheory.Obj` and `Classical`.

The ambient variables are:

- `E : Type` with `[Field E] [NumberField E] [IsCMField E]`;
- `H : Host E`;
- `D : Datum H`;
- `l : Level H`;
- `Xo : Moduli D l`;
- `c : Coeff l`;
- `O : Type` with `[CommRing O]`;
- `β : O →+* c.F`.

Here $E$ and all base rings such as $O$, $O'$, $R$, $A$, $F$ are in `Type`, not arbitrary universes. Schemes are written as `Scheme.{0}`. We use the notation

$$
Sp(A)=\operatorname{Spec}(\mathrm{CommRingCat.of}(A)),\qquad
spMap(f)=\operatorname{Spec}(\mathrm{CommRingCat.ofHom}(f)).
$$

For $H:\operatorname{Host}E$, $\mathcal O_E$ denotes the ring of integers of $E$, and the components $H.rt$, $H.bar$, $H.w0$, $H.rt0$, $H.d$ are used with their `Host` meanings.

For D11–D13 there is an additional section variable `[Algebra (FractionRing ℂ) ℂ]`. D14 has its own explicitly quantified algebra and scalar-tower assumptions.

The structures `ArcWit` and `HolArc` contain fields whose types are themselves in `Type 1` (`SAB`, `PELUnif`, `FamilyUnif`, etc.), so those structures live in `Type 1`; they are not small structures in `Type`.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcWit`

Fix $Y:\operatorname{Model}Xo\,c\,\beta$. Let $O'$ be a commutative ring with `[IsDomain O']`, let $b:O\to O'$ be a ring homomorphism, and let

$$
a:\operatorname{ArcIn}D\,l\,\beta\,O'\,b.
$$

Let $R$ be a commutative ring with `[IsDomain R]`, let $I$ be an ideal of $R$, let $f:O'\to R$, let $u:R$, and let

$$
\chi:Sp(R)\longrightarrow Y.X.
$$

Then

$$
\operatorname{ArcWit}Y\,a\,I\,f\,u\,\chi
$$

is a structure in `Type 1`. In the declaration, $Y$ is explicit; $O'$, $b$, and $R$ are implicit; the typeclass assumptions on $O'$ and $R$ are implicit; $a,I,f,u,\chi$ are explicit.

Its fields, in order, are:

1. `t`: an object of type $\operatorname{SAB}H(Sp(R))$.

2. `m`: an object of type $\operatorname{SABMap}t\,Y.t\,\chi$.

3. `P`: an object of type $\operatorname{PELUnif}I\,t$.

4. `φ`: a morphism
   

$$
P.D.toPre.P.A.left\longrightarrow a.D_0.P.A.left.
$$

5. `he`: an equality
   

$$
eSec(P.D.toPre.P.A)\circ φ
   =
   spMap(f)\circ eSec(a.D_0.P.A).
$$

6. `w`: an isomorphism of line bundles
   

$$
\operatorname{LB.Iso}\bigl(P.D.toPre.P.L,\; a.D_0.P.L.pull(φ)\bigr).
$$

7. `e`: an $\mathcal O_E$-linear equivalence
   

$$
a.D_0.X\simeq_{\mathcal O_E} P.D.toPre.X.
$$

8. `spec`: a proposition. Let $\operatorname{star}_H$ be the star-ring structure on $\mathcal O_E$ induced by $H$. Write $A_P=P.D.toPre.P.A$, $L_P=P.D.toPre.P.L$, $A_a=a.D_0.P.A$, $L_a=a.D_0.P.L$, and $X_a=a.D_0.X$. Then `spec` is the conjunction of the following clauses.

   (a)
   

$$
\operatorname{IsGrpPullback}(A_P,A_a,spMap(f),φ).
$$

   (b) $w$ is a generator:
   

$$
w.IsGen.
$$

   (c) With the one-point index type and constant coefficient $1$,
   

$$
\operatorname{LB.Gen.Maps}
   \bigl(
     \operatorname{LB.linCombIso}(w, PUnit, eSec(A_P), 1),
     P.D.toPre.rig,
     \operatorname{rigPullOf}(φ,spMap(f),he,L_a,a.D_0.rig)
   \bigr).
$$

   (d) For every $x:\mathcal O_E$,
   

$$
(P.oD.onB.act(x)).left\circ φ
   =
   φ\circ (a.oa.onB.act(x)).left.
$$

   (e) For every $y:X_a$,
   

$$
(P.D.toPre.c(e(y))).left\circ φ
   =
   spMap(f)\circ (a.D_0.c(y)).left.
$$

   (f) For every field $F$ with `[IsAlgClosed F]`, every $F$-algebra structure over $\operatorname{FractionRing}(R)$, every $F$-algebra structure over $\operatorname{FractionRing}(O')$, and every $uF:F$, if

   - for every $x:O'$,
     

$$
\operatorname{algebraMap}_{\operatorname{FractionRing}(O')\to F}
     \bigl(\operatorname{algebraMap}_{O'\to \operatorname{FractionRing}(O')}(x)\bigr)
     =
     \operatorname{algebraMap}_{\operatorname{FractionRing}(R)\to F}
     \bigl(\operatorname{algebraMap}_{R\to \operatorname{FractionRing}(R)}(f(x))\bigr),
$$

   - and
     

$$
uF
     =
     \operatorname{algebraMap}_{\operatorname{FractionRing}(R)\to F}
     \bigl(\operatorname{algebraMap}_{R\to \operatorname{FractionRing}(R)}(u)\bigr),
$$

   then the following two statements hold.

   (f1) For every $y:X_a$,
   

$$
\operatorname{GenRel}\Bigl(
     w,\;
     \operatorname{pullGen}(P.D.toPre.psi(e(y)), jFK_{R,F}),\;
     \operatorname{pullGen}(a.D_0.psi(y), jFK_{O',F}),\;
     uF^{\,a.be(y,y)/2}
   \Bigr).
$$

   (f2) For every
   

$$
yF:Sp(F)\longrightarrow Xo.XF(c)
$$

   such that
   

$$
yF\circ Y.j
   =
   jFK_{R,F}\circ jK_R\circ \chi,
$$

   for every $k:\mathbb N$, every
   

$$
p_0:\operatorname{QkPt}(a.D_0,\operatorname{FractionRing}(O'),k),
$$

   and every
   

$$
\sigma:\mathbf 1_{\operatorname{Over}(Xo.XF(c))}\longrightarrow Y.oF.t.G,
$$

   if either

   - $k=l.A$ and there exists $v$ with heterogeneous equality $p_0\equiv a.etaA(v)$ and $\sigma=Y.oF.etaA(v)$, or
   - $k=l.M$ and there exists
     

$$
v\in l.Mb.map(H.bar)\bullet \top
$$

     with heterogeneous equality $p_0\equiv a.eta(v)$ and $\sigma=Y.oF.eta(v)$,

   then for every
   

$$
q_0:\operatorname{QkPt}(a.D_0,F,k),\qquad
   q:\operatorname{QkPt}(P.D.toPre,F,k),\qquad
   x:\operatorname{TFK}_{R,F}\longrightarrow P.A.A,
$$

   if

   - $\operatorname{QkExt}(\operatorname{algebraMap}_{? \to F},p_0,q_0)$,
   - $q.y=e(q_0.y)$,
   - for every $z$,
     

$$
\operatorname{GenRel}\bigl(w,\;q.g.s(e(z)),\;q_0.g.s(z),\;uF^{a.be(q_0.y,z)/k}\bigr),
$$

   - and
     

$$
x.left\circ P.U.gen.inv.left\circ
     \operatorname{pullback.fst}(t.G.hom,jK_R)\circ m.φ
     =
     yF\circ \sigma.left\circ Y.m.φ,
$$

   then
   

$$
P.ToA(F,k,q,x).
$$

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.hasArcData_iff`

Let

$$
Y:\operatorname{Model}Xo\,c\,\beta,
$$

let $O'$ be a commutative ring with `[IsDomain O']`, let $b:O\to O'$, let

$$
a:\operatorname{ArcIn}D\,l\,\beta\,O'\,b,
$$

let $R$ be a commutative ring with `[IsDomain R]`, let $I$ be an ideal of $R$, let $f:O'\to R$, let $u:R$, and let

$$
\chi:Sp(R)\longrightarrow Y.X.
$$

Then

$$
Y.HasArcData(a,I,f,u,\chi)
\iff
\operatorname{Nonempty}\bigl(\operatorname{ArcWit}Y\,a\,I\,f\,u\,\chi\bigr).
$$

Proof: this is a direct unfolding of `Model.HasArcData` and `ArcWit`. The forward direction takes the existential witnesses $t,m,P,\phi,he,w,e$ and the conjunction supplied by `HasArcData` and packages them as the corresponding `ArcWit` structure. The reverse direction unpacks an `ArcWit` structure into the same witnesses and conjunction, giving the existential required by `HasArcData`. No earlier results other than the two definitions are used.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.valR`

Let $A$ be a commutative ring, let $X$ be a scheme, let

$$
x:Sp(A)\longrightarrow X,
$$

let $U$ be an open subscheme of $X$, and let

$$
f\in \Gamma(X,U).
$$

Then

$$
\operatorname{valR}(x,U,f):A
$$

is defined as follows. If

$$
\top\le x^{-1}(U),
$$

then

$$
\operatorname{valR}(x,U,f)
=
(\operatorname{ΓSpecIso}(\mathrm{CommRingCat.of}(A))).hom.hom
\bigl((x.appLE(U,\top,h))(f)\bigr),
$$

where $h$ is the proof of $\top\le x^{-1}(U)$. If the condition $\top\le x^{-1}(U)$ does not hold, the value is $0$.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRelR`

Let $A$ be a commutative ring, let $B$ and $B_0$ be schemes, let $M$ be a line bundle on $B$, let $M_0$ be a line bundle on $B_0$, let

$$
φ:B\longrightarrow B_0,
$$

and let

$$
w:\operatorname{LB.Iso}(M,M_0.pull(φ)).
$$

Let $K$ be a finite type, let

$$
pt:K\to (Sp(A)\longrightarrow B),\qquad
pt_0:K\to (Sp(A)\longrightarrow B_0),
$$

and let

$$
ε,ε_0:K\to \mathbb Z.
$$

Finally let

$$
t:\operatorname{LB.Gen}(\operatorname{LB.LinComb}M\,pt\,ε),
\qquad
t_0:\operatorname{LB.Gen}(\operatorname{LB.LinComb}M_0\,pt_0\,ε_0).
$$

Then

$$
\operatorname{GenRelR}(w,t,t_0)
$$

is the proposition consisting of:

1. for every $k:K$,
   

$$
pt(k)\circ φ=pt_0(k);
$$

2. for every $j:K\to M.ι$ and $j_0:K\to M_0.ι$, if for every $k:K$
   

$$
\top\le pt(k)^{-1}\Bigl(
     \operatorname{LB.div}(M_0.pull(φ),M).U(\lambda\mapsto (j_0(k),j(k)))
   \Bigr),
$$

   then
   

$$
\operatorname{valR}\bigl(Sp(A),\mathrm{id}, (t.s(j)).val\bigr)
   =
   \left(
     \prod_{k:K}
     \operatorname{valR}\bigl(
       pt(k),\,
       (w.s(\lambda\mapsto (j_0(k),j(k))))^{-ε(k)}
     \bigr)
   \right)
   \cdot
   \operatorname{valR}\bigl(Sp(A),\mathrm{id},(t_0.s(j_0)).val\bigr).
$$

   Here the product is over the finite type $K$, and the exponents are integers.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsRigIso`

Let $G'$ be an object over $S'$ and $G$ an object over $S$, both with group and commutative monoid structures as required. Let

$$
m:\operatorname{CubeMap}G'\,G,
$$

let

$$
L':\operatorname{RigLB}G',\qquad
L:\operatorname{RigLB}G,
$$

and let

$$
w:\operatorname{LB.Iso}(L'.L,L.L.pull(m.F)).
$$

Then

$$
\operatorname{IsRigIso}(m,L',L,w)
$$

is the conjunction:

1. $w.IsGen$;

2. with the one-point index type and coefficient $1$,
   

$$
\operatorname{LB.Gen.Maps}
   \bigl(
     \operatorname{LB.linCombIso}(w,PUnit,eSec(G'),1),
     L'.rig,
     m.rigPull(L.L,L.rig)
   \bigr).
$$

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.eTwoPi`

For $w:\mathbb C$,

$$
\operatorname{eTwoPi}(w)
=
\exp(2\pi i\,w).
$$

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SumsAt`

Let $s$ be a power series over $\mathbb C$, and let $w,x:\mathbb C$. Then

$$
\operatorname{SumsAt}(s,w,x)
$$

is the proposition

$$
\operatorname{HasSum}
\left(
  n\mapsto \operatorname{coeff}_n(s)\cdot \operatorname{eTwoPi}(w)^n,
  x
\right),
$$

where $n$ runs over $\mathbb N$.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrameAt`

Let $g:\mathbb N$, let $S$ be a scheme, let $G$ be an object over $S$ with a group structure, let

$$
L:\operatorname{RigLB}G,
$$

let

$$
y:Sp(\mathbb C)\longrightarrow S,
$$

let

$$
e:(\operatorname{Fin}g\to\mathbb C)\to (Sp(\mathbb C)\longrightarrow G.left),
$$

let

$$
θ:(\operatorname{Fin}g\to\mathbb C)\to\mathbb C,
$$

and let

$$
fr:L.L.ι\to (\operatorname{Fin}g\to\mathbb C)\to\mathbb C.
$$

Then

$$
\operatorname{IsThetaFrameAt}(L,y,e,θ,fr)
$$

is the conjunction:

1. For every $j:L.L.ι$,
   

$$
\operatorname{DifferentiableOn}_{\mathbb C}
   \bigl(fr_j,\{z\mid \top\le e(z)^{-1}(L.L.U_j)\}\bigr).
$$

2. For every $j$ and $z$, if
   

$$
\top\le e(z)^{-1}(L.L.U_j),
$$

   then
   

$$
fr_j(z)\ne 0.
$$

3. For every $j,j'$ and $z$, if
   

$$
\top\le e(z)^{-1}(L.L.U_j\sqcap L.L.U_{j'}),
$$

   then
   

$$
fr_j(z)
   =
   \operatorname{valAt}'(e(z),L.L.U_j\sqcap L.L.U_{j'},(L.L.g(j,j')).val)
   \cdot fr_{j'}(z).
$$

4. For every $j$, if
   

$$
\top\le e(0)^{-1}(L.L.U_j),
$$

   then
   

$$
fr_j(0)
   =
   \operatorname{valAt}'
   \bigl(
     y,
     (L.L.pull(eSec(G))).U(\lambda\mapsto j),
     (L.rig.s(\lambda\mapsto j)).val
   \bigr).
$$

5. There exists a section
   

$$
s\in (L.L.pull(\operatorname{pullback.fst}(G.hom,y))).Sec
$$

   such that for every $j$, $z$, and every
   

$$
x:Sp(\mathbb C)\longrightarrow \operatorname{pullback}(G.hom,y),
$$

   if
   

$$
x\circ \operatorname{pullback.fst}=e(z),\qquad
   x\circ \operatorname{pullback.snd}=\mathrm{id},
$$

   and
   

$$
\top\le e(z)^{-1}(L.L.U_j),
$$

   then
   

$$
\operatorname{valAt}'
   \bigl(
     x,
     (L.L.pull(\operatorname{pullback.fst}(G.hom,y))).U(\lambda\mapsto j),
     s.f(\lambda\mapsto j)
   \bigr)
   =
   θ(z)\cdot fr_j(z).
$$

---

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.thetaCharOff`

Let $g:\mathbb N$, let $S\subseteq \operatorname{Fin}g$ be a finite set, let $τ$ be a $g\times g$ complex matrix, let $a,b,z:\operatorname{Fin}g\to\mathbb C$. Then

$$
\operatorname{thetaCharOff}(S,τ,a,b,z)
$$

is the infinite sum

$$
\sum'_{n:\{n:\operatorname{Fin}g\to\mathbb Z \mid \forall k\in S,\ n(k)=0\}}
\exp\Bigl(
  \pi i\, ((n+a)\cdot τ(n+a))
  +
  2\pi i\, ((n+a)\cdot(z+b))
\Bigr),
$$

where $n+a$ denotes the vector with entries $n_i+a_i$, and the dot product is the usual finite sum over $i:\operatorname{Fin}g$.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsFnInRigFrame`

Let $g:\mathbb N$, let

$$
D_0:\operatorname{Out.DegPre}\mathbb C,
$$

let

$$
e:(\operatorname{Fin}g\to\mathbb C)\to (Sp(\mathbb C)\longrightarrow D_0.P.A.left),
$$

let

$$
th:D_0.P.L.Sec,
$$

and let

$$
θ:(\operatorname{Fin}g\to\mathbb C)\to\mathbb C.
$$

Then

$$
\operatorname{IsFnInRigFrame}(D_0,e,th,θ)
$$

means that there exists

$$
fr:D_0.P.L.ι\to(\operatorname{Fin}g\to\mathbb C)\to\mathbb C
$$

such that:

1. For every $j:D_0.P.L.ι$,
   

$$
\operatorname{DifferentiableOn}_{\mathbb C}
   \bigl(fr_j,\{z\mid \top\le e(z)^{-1}(D_0.P.L.U_j)\}\bigr).
$$

2. For every $j,z$, if
   

$$
\top\le e(z)^{-1}(D_0.P.L.U_j),
$$

   then $fr_j(z)\ne 0$.

3. For every $j,j',z$, if
   

$$
\top\le e(z)^{-1}(D_0.P.L.U_j\sqcap D_0.P.L.U_{j'}),
$$

   then
   

$$
fr_j(z)
   =
   \operatorname{valAt}'
   \bigl(
     e(z),
     D_0.P.L.U_j\sqcap D_0.P.L.U_{j'},
     (D_0.P.L.g(j,j')).val
   \bigr)
   \cdot fr_{j'}(z).
$$

4. For every $j$, if
   

$$
\top\le e(0)^{-1}(D_0.P.L.U_j),
$$

   then
   

$$
fr_j(0)
   =
   \operatorname{valAt}'
   \bigl(
     \mathrm{id}_{Sp(\mathbb C)},
     (D_0.P.L.pull(eSec(D_0.P.A))).U(\lambda\mapsto j),
     (D_0.rig.s(\lambda\mapsto j)).val
   \bigr).
$$

5. For every $j,z$, if
   

$$
\top\le e(z)^{-1}(D_0.P.L.U_j),
$$

   then
   

$$
\operatorname{valAt}'(e(z),D_0.P.L.U_j,th.f(j))
   =
   θ(z)\cdot fr_j(z).
$$

---

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chiVal`

This declaration is made under the additional section variable `[Algebra (FractionRing ℂ) ℂ]`.

Let

$$
D_0:\operatorname{Out.DegPre}\mathbb C,
$$

let

$$
g:\operatorname{Out.GtPtF}D_0\mathbb C,
$$

let

$$
χ:D_0.X,
$$

and let

$$
j:\operatorname{Fin}4\to D_0.P.L.ι.
$$

Then

$$
\operatorname{chiVal}(g,χ,j)
=
\operatorname{valR}\bigl(
  Sp(\mathbb C),\,
  \mathrm{id},\,
  (g.s(χ).s(j)).val
\bigr),
$$

where the open subscheme is the one indexed by $j$ in the line-bundle combination used to define $g.s(χ)$.

---

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTorusPt`

This declaration is under the same additional section variable `[Algebra (FractionRing ℂ) ℂ]`.

Let

$$
D_0:\operatorname{Out.DegPre}\mathbb C,
$$

let

$$
g:\operatorname{Out.GtPtF}D_0\mathbb C,
$$

and let

$$
x:D_0.X\to\mathbb C.
$$

Then

$$
\operatorname{IsTorusPt}(g,x)
$$

is the conjunction:

1. 

$$
g.b=\operatorname{Out.DegPre.zeroF}(D_0,\mathbb C).
$$

2. For every $χ:D_0.X$ and every $j:\operatorname{Fin}4\to D_0.P.L.ι$, if
   

$$
\operatorname{LB.Coh}(D_0.P.L,\operatorname{Out.DegPre.gtφ}(D_0,\mathbb C,g.b,χ),j)
$$

   and
   

$$
\top\le \operatorname{LB.wchart}
   \bigl(D_0.P.L,\operatorname{Out.DegPre.gtφ}(D_0,\mathbb C,g.b,χ),j\bigr),
$$

   then
   

$$
\operatorname{chiVal}(g,χ,j)=x(χ).
$$

---

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolArc`

This declaration is under the additional section variable `[Algebra (FractionRing ℂ) ℂ]`.

Let

$$
Y:\operatorname{Model}Xo\,c\,\beta,
$$

let

$$
bF:c.F\to\mathbb C,
$$

let

$$
a:\operatorname{ArcIn}D\,l\,\beta\,\mathbb C\,(bF\circ\beta),
$$

let

$$
χ:Sp(\operatorname{PowerSeries}\mathbb C)\longrightarrow Y.X,
$$

let

$$
W:\operatorname{ArcWit}Y\,a\,(\operatorname{Ideal.span}\{\operatorname{PowerSeries.X}\})\,
(\operatorname{PowerSeries.C}_{\mathbb C})\,\operatorname{PowerSeries.X}\,χ,
$$

let $g:\mathbb N$, let

$$
ty:\operatorname{Fin}g\to(E\to\mathbb C),
$$

and let

$$
Fu:\operatorname{FamilyUnif}Xo\,(bF\circ \iota)\,ty,
$$

where $\iota:KA(l)\to c.F$ is the inclusion.

Then

$$
\operatorname{HolArc}Y\,bF\,a\,χ\,W\,Fu
$$

is a structure in `Type 1`. Its parameters are: $Y,bF,a,χ,W$ explicit; $g,ty$ implicit; $Fu$ explicit.

Its fields, in order, are:

1. `i`: an element of $\operatorname{Fin}(Fu.n)$.

2. `T`: a real number.

3. `P₀`: an additive homomorphism
   

$$
(Fu.Di(i)).La\to_{+}(\operatorname{Fin}g\to\mathbb C).
$$

4. `N`: an additive homomorphism
   

$$
(Fu.Di(i)).La\to_{+}(\operatorname{Fin}g\to\mathbb C).
$$

5. `Pw`: a function
   

$$
\mathbb C\to\bigl((Fu.Di(i)).La\to_{+}(\operatorname{Fin}g\to\mathbb C)\bigr).
$$

6. `Pw_eq`: for every $w:\mathbb C$ and $v:(Fu.Di(i)).La$,
   

$$
Pw(w)(v)=P₀(v)+w\cdot N(v).
$$

7. `y`: an $\mathcal O_E$-linear map
   

$$
(Fu.Di(i)).La\to_{\mathcal O_E} a.D_0.X.
$$

8. `y_onto`: $y$ is surjective.

9. `ex₀`: a function
   

$$
(\operatorname{Fin}g\to\mathbb C)\to \operatorname{Out.GtPtF}(a.D_0,\mathbb C).
$$

10. `period`: for every $w:\mathbb C$, if $T<w.im$, then
    

$$
\operatorname{IsPeriod}(Fu.Di(i),ty,Pw(w)).
$$

11. `add`: for every $z,z':\operatorname{Fin}g\to\mathbb C$,
    

$$
(ex_0(z)).IsAdd\bigl(ex_0(z'),ex_0(z+z')\bigr).
$$

12. `onto`: $ex_0$ is surjective.

13. `lin`: using the star-ring structure from $H$, for every $x:\mathcal O_E$ and $z:\operatorname{Fin}g\to\mathbb C$,
    

$$
\operatorname{GtAct}\bigl(a.oa,x,ex_0(z),ex_0(k\mapsto ty_k(x)\cdot z_k)\bigr).
$$

14. `hol_b`: the map
    

$$
z\mapsto (ex_0(z).b.left)
$$

    from $\mathbb C^g$ to the underlying scheme of $a.D_0.P.A$ is holomorphic on all of $\mathbb C^g$ in the sense of `IsHolTo Set.univ`.

15. `hol_chi`: for every $x:D_0.X$ and $j:\operatorname{Fin}4\to D_0.P.L.ι$, the function
    

$$
z\mapsto \operatorname{chiVal}(ex_0(z),x,j)
$$

    is differentiable on
    

$$
\{z\mid \top\le
      \operatorname{LB.wchart}
      (a.D_0.P.L,\operatorname{Out.DegPre.gtφ}(a.D_0,\mathbb C,ex_0(z).b,x),j)\}.
$$

16. `ker`: for every $z$,
    

$$
(ex_0(z)).IsZero
    \iff
    \exists v,\ y(v)=0\ \text{and}\ z=P₀(v).
$$

17. `iota`: for every $v$,
    

$$
\operatorname{Out.GtPtF.IsIota}(y(v),ex_0(P₀(v))).
$$

18. `shift`: for every $w:\mathbb C$ and $v$,
    

$$
\operatorname{IsTorusPt}
    \bigl(
      ex_0(w\cdot N(v)),
      x\mapsto \operatorname{eTwoPi}(w\cdot a.be(y(v),x))
    \bigr).
$$

19. `levelA`: for every $v$, there exists
    

$$
q:\operatorname{Out.QkPt}(a.D_0,\mathbb C,l.A)
$$

    such that
    

$$
q.y=y(Fu.t(i,v)),\qquad
    q.g=ex_0((l.A:\mathbb C)^{-1}\cdot P₀(Fu.t(i,v))),
$$

    and for every $q'$,
    

$$
\operatorname{QkExt}(\operatorname{algebraMap}_{?\to\mathbb C},a.etaA(v),q')
    \implies
    \operatorname{Out.QkPt.Equiv}(a.D_0,\mathbb C,q,q').
$$

20. `levelM`: for every
    

$$
v\in l.Mb.map(H.bar)\bullet \top,
$$

    there exists
    

$$
q:\operatorname{Out.QkPt}(a.D_0,\mathbb C,l.M)
$$

    such that
    

$$
q.y=y(Fu.t(i,v)),\qquad
    q.g=ex_0((l.M:\mathbb C)^{-1}\cdot P₀(Fu.t(i,v))),
$$

    and for every $q'$,
    

$$
\operatorname{QkExt}(\operatorname{algebraMap}_{?\to\mathbb C},a.eta(v),q')
    \implies
    \operatorname{Out.QkPt.Equiv}(a.D_0,\mathbb C,q,q').
$$

21. `riemann`: for every $v$,
    

$$
\bigl(\forall v',\ y(v')=0\Rightarrow (Fu.Di(i)).EF(v,v')=0\bigr)
    \iff
    \Bigl(
      y(v)=0
      \ \text{and}\
      \forall s:\mathbb C,\ \exists x,\ 
      \operatorname{IsTorusPt}(ex_0(s\cdot P₀(v)),x)
      \ \text{and}\
      \forall v',\ x(y(v'))=\operatorname{eTwoPi}(-s\cdot (Fu.Di(i)).EF(v,v'))
    \Bigr).
$$

22. `point`: for every open $U$ of $Y.X$ and every $f\in\Gamma(Y.X,U)$, if
    

$$
\top\le χ^{-1}(U),
$$

    then there exists $T':\mathbb R$ such that for every $w:\mathbb C$ with $T'<w.im$, and every
    

$$
yF:Sp(\mathbb C)\longrightarrow Xo.XF(c),
$$

    if
    

$$
yF\circ \operatorname{pullback.fst}=Fu.u(i,Pw(w)),
    \qquad
    yF\circ \operatorname{pullback.snd}=spMap(bF),
$$

    then
    

$$
\top\le (yF\circ Y.j)^{-1}(U)
$$

    and
    

$$
\operatorname{SumsAt}\bigl(\operatorname{valR}(χ,U,f),w,
      \operatorname{valAt}'(yF\circ Y.j,U,f)\bigr).
$$

23. `diff`: for every
    

$$
z_0:\operatorname{Fin}g\to\mathbb C,\quad
    ν:\operatorname{Out.GtPt}(a.D_0,\operatorname{epsR}\mathbb C),\quad
    v:\operatorname{epsR}(\operatorname{PowerSeries}\mathbb C)\longrightarrow W.t.G,
$$

    every open $V$ of $Y.t.G.left$, and every $f\in\Gamma(Y.t.G.left,V)$, assume
    

$$
\operatorname{IsDerivAt0}
    \bigl(
      z\mapsto (ex_0(z).b.left), z_0, ν.b.left
    \bigr).
$$

    Also assume that for every $x$ and $j$, if
    

$$
\top\le
    \operatorname{LB.wchart}
    \bigl(a.D_0.P.L,\operatorname{Out.DegPre.gtφT}(a.D_0,\operatorname{epsR}\mathbb C,ν.b,x),j\bigr),
$$

    then
    

$$
\operatorname{valR}\bigl(
      \operatorname{DualNumber}\mathbb C,\mathrm{id},(ν.s(x).s(j)).val
    \bigr)
    =
    \operatorname{inl}(\operatorname{chiVal}(ex_0(0),x,j))
    +
    \operatorname{inr}\bigl(
      \operatorname{fderiv}_{\mathbb C}(z\mapsto \operatorname{chiVal}(ex_0(z),x,j),0,z_0)
    \bigr).
$$

    Also assume that for every $n:\mathbb N$, every
    

$$
ρ:\operatorname{DualNumber}(\operatorname{PowerSeries}\mathbb C)
    \to
    \operatorname{DualNumber}\bigl(
      \operatorname{PowerSeries}\mathbb C / (\operatorname{PowerSeries.X})^{n+1}
    \bigr),
$$

    every
    

$$
κ:\operatorname{DualNumber}\mathbb C
    \to
    \operatorname{DualNumber}\bigl(
      \operatorname{PowerSeries}\mathbb C / (\operatorname{PowerSeries.X})^{n+1}
    \bigr),
$$

    and every
    

$$
vn:Sp\bigl(\operatorname{DualNumber}(
      \operatorname{PowerSeries}\mathbb C / (\operatorname{PowerSeries.X})^{n+1}
    )\bigr)\longrightarrow
    \operatorname{Out.thickObj}
    (\operatorname{PowerSeries}\mathbb C,(\operatorname{PowerSeries.X}),n,W.t.G).left,
$$

    if the prescribed conditions on $ρ,κ$ hold and
    

$$
vn\circ \operatorname{Out.fstG}((\operatorname{PowerSeries.X}),n,W.t.G).left
    =
    spMap(ρ)\circ v.left,
$$

    then for every $x$,
    

$$
\operatorname{GenRelR}
    \bigl(
      W.w,\,
      \operatorname{LB.pullGen}((W.P.U.gt(n)).t(W.e(x)),vn),\,
      \operatorname{LB.pullGen}(ν.s(x),spMap(κ))
    \bigr).
$$

    Finally assume
    

$$
\top\le (v.left\circ W.m.φ)^{-1}(V).
$$

    Then there exists $T':\mathbb R$ such that for every $w:\mathbb C$ with $T'<w.im$, and every
    

$$
xF:(\operatorname{Fin}g\to\mathbb C)\to
    (Sp(\mathbb C)\longrightarrow Y.oF.t.G.left),
$$

    if for every $z$,
    

$$
xF(z)\circ Y.m0.toSABMap.φ=(Fu.ex(i,Pw(w))(z)).left,
$$

    and
    

$$
xF(z)\circ Y.oF.t.G.hom\circ \operatorname{pullback.snd}
    =
    spMap(bF),
$$

    then
    

$$
\operatorname{SumsAt}
    \bigl(
      \operatorname{snd}
      \bigl(
        \operatorname{valR}
        (\operatorname{DualNumber}(\operatorname{PowerSeries}\mathbb C),
         v.left\circ W.m.φ,V,f)
      \bigr),
      w,
      \operatorname{fderiv}_{\mathbb C}
      (z\mapsto \operatorname{valAt}'(xF(z)\circ Y.m.φ,V,f),0,z_0)
    \bigr).
$$

24. `theta`: for every
    

$$
th:a.D_0.P.L.Sec,\quad
    σ:\operatorname{Out.H0}(W.P.U.LG.L,1),\quad
    fam:\forall x,\ W.P.D.toPre.SecB(1,x),
$$

    every
    

$$
bas:(\operatorname{Fin}g\oplus\operatorname{Fin}g\to\mathbb Z)
    \simeq_{\mathbb Z}(Fu.Di(i)).La,
$$

    every finite $S\subseteq\operatorname{Fin}g$, every
    

$$
h:\operatorname{Matrix}(\operatorname{Fin}g,\operatorname{Fin}g,\mathbb C),
$$

    every
    

$$
τ:\mathbb C\to \operatorname{Matrix}(\operatorname{Fin}g,\operatorname{Fin}g,\mathbb C),
$$

    every $c_1,c_2:\operatorname{Fin}g\to\mathbb C$, and every line-bundle isomorphisms
    

$$
w_2:\operatorname{LB.Iso}(W.P.U.LG.L,Y.t.PP.L.pull(W.m.φ)),
$$

    

$$
w_1:\operatorname{LB.Iso}(Y.oF.t.PP.L,Y.t.PP.L.pull(Y.m.φ)),
$$

    

$$
w_0:\operatorname{LB.Iso}(Y.oF.t.PP.L,Xo.univ.t.PP.L.pull(Y.m0.toSABMap.φ)),
$$

    assume the following hypotheses:

    - $\exists j,\ th.f(j)\ne 0$;
    - for every $n$,
      

$$
W.P.U.toUnifPre.ExpandsAt(n,1,σ,fam);
$$

    - for every $j:\operatorname{Fin}4\to W.P.D.toPre.P.L.ι$, every $j_0:a.D_0.P.L.ι$, every open $V$ of $W.P.D.toPre.P.A.left$, and proofs of the three containments
      

$$
V\le \operatorname{LB.wchart}(W.P.D.toPre.P.L,W.P.D.toPre.famφB(0),j),
$$

      

$$
V\le \operatorname{LB.div}(a.D_0.P.L.pull(W.φ),W.P.D.toPre.P.L).U(\lambda\mapsto (j_0,j(1))),
$$

      

$$
V\le W.φ^{-1}(a.D_0.P.L.U_{j_0}),
$$

      if
      

$$
\operatorname{LB.Coh}(W.P.D.toPre.P.L,W.P.D.toPre.famφB(0),j),
$$

      then
      

$$
(W.φ.appLE(V,V,h_3))(th.f(j_0))
      =
      \operatorname{resG}(V,h_2,(W.w.s(\lambda\mapsto (j_0,j(1)))).val)
      \cdot
      \operatorname{resG}(V,h_1,(fam(0).f(j))).
$$

    - for every $u,v$,
      

$$
(Fu.Di(i)).EF(bas(u),bas(v))=-\operatorname{omegaStd}(u,v).
$$

    - for every $u$,
      

$$
y(bas(u))=0
      \iff
      \forall k\in S,\ u(\operatorname{inr}(k))=0.
$$

    - for every $w$ and $k$,
      

$$
h.mulVec(Pw(w)(bas(\operatorname{Pi.single}(\operatorname{inl}(k),1))))
      =
      \operatorname{Pi.single}(k,1),
$$

      and
      

$$
h.mulVec(Pw(w)(bas(\operatorname{Pi.single}(\operatorname{inr}(k),1))))
      =
      (τ(w)).mulVec(\operatorname{Pi.single}(k,1)).
$$

    - for every $k$, $c_1(k)=0$ or $c_1(k)=1/2$.
    - for every $k$, $c_2(k)=0$ or $c_2(k)=1/2$.
    - $\operatorname{IsRigIso}(W.m.cm,W.P.U.LG,Y.t.PP,w_2)$.
    - $\operatorname{IsRigIso}(Y.m.cm,Y.oF.t.PP,Y.t.PP,w_1)$.
    - $\operatorname{IsRigIso}(Y.m0.toSABMap.cm,Y.oF.t.PP,Xo.univ.t.PP,w_0)$.
    - There exist $w$ and $fr$ with $T<w.im$ and
      

$$
\operatorname{IsThetaFrameAt}
      \bigl(
        Xo.univ.t.PP,\,
        Fu.u(i,Pw(w)),\,
        z\mapsto (Fu.ex(i,Pw(w))(z)).left,\,
        z\mapsto \operatorname{thetaChar}(τ(w),c_1,c_2,h.mulVec(z)),\,
        fr
      \bigr).
$$

    Then the conclusion is that there exists $κ:\mathbb C$ such that:

    - $κ\ne 0$;
    - for every $k\in S$, $c_1(k)=0$;
    - for every $w:\mathbb C$ with $T<w.im$,
      

$$
\operatorname{IsFnInRigFrame}
      \bigl(
        a.D_0,\,
        z\mapsto (ex_0(z).b.left),\,
        th,\,
        z\mapsto κ\cdot \operatorname{thetaCharOff}(S,τ(w),c_1,c_2,h.mulVec(z))
      \bigr);
$$

    - for every open $U$ of $Y.X$, every
      

$$
s:\forall j,\ \Gamma(Y.t.G.left,Y.t.G.hom^{-1}(U)\sqcap Y.t.PP.L.U_j),
$$

      and every $r:\operatorname{PowerSeries}\mathbb C$, if
      

$$
\top\le χ^{-1}(U),\qquad
      s\in \operatorname{secOn}(Y.t.PP.L,Y.t.G.hom^{-1}(U)),
$$

      and for every $j:Y.t.PP.L.ι$, $k:W.P.U.LG.L.ι$, open $V$ of $W.t.G.left$, and proofs of
      

$$
V\le W.m.φ^{-1}(Y.t.G.hom^{-1}(U)\sqcap Y.t.PP.L.U_j),
$$

      

$$
V\le \operatorname{LB.div}(Y.t.PP.L.pull(W.m.φ),W.P.U.LG.L).U(\lambda\mapsto (j,k)),
$$

      

$$
V\le \operatorname{LB.wchart}(W.P.U.LG.L,\lambda\mapsto \mathrm{id}_{W.t.G.left},\lambda\mapsto k),
$$

      one has
      

$$
(W.m.φ.appLE(V,V,h_1))(s(j))
      =
      \operatorname{resG}(V,h_2,(w_2.s(\lambda\mapsto (j,k))).val)
      \cdot
      \operatorname{constFn}(W.t.G.hom,V,r)
      \cdot
      \operatorname{resG}(V,h_3,σ.f(\lambda\mapsto k)),
$$

      then there exists $T':\mathbb R$ such that for every $w:\mathbb C$ with $T'<w.im$, there exists $rw:\mathbb C$ with
      

$$
\operatorname{SumsAt}(r,w,rw),
$$

      and for every $fr$, if
      

$$
\operatorname{IsThetaFrameAt}
      \bigl(
        Xo.univ.t.PP,\,
        Fu.u(i,Pw(w)),\,
        z\mapsto (Fu.ex(i,Pw(w))(z)).left,\,
        z\mapsto \operatorname{thetaChar}(τ(w),c_1,c_2,h.mulVec(z)),\,
        fr
      \bigr),
$$

      then for every $z:\operatorname{Fin}g\to\mathbb C$, every
      

$$
x:Sp(\mathbb C)\longrightarrow Y.oF.t.G.left,
$$

      every $j:Y.t.PP.L.ι$, every $k:Y.oF.t.PP.L.ι$, and every $j_0:Xo.univ.t.PP.L.ι$, if
      

$$
x\circ Y.m0.toSABMap.φ=(Fu.ex(i,Pw(w))(z)).left,
$$

      

$$
x\circ Y.oF.t.G.hom\circ \operatorname{pullback.snd}=spMap(bF),
$$

      

$$
\top\le x^{-1}\bigl(
        \operatorname{LB.div}(Y.t.PP.L.pull(Y.m.φ),Y.oF.t.PP.L).U(\lambda\mapsto (j,k))
      \bigr),
$$

      and
      

$$
\top\le x^{-1}\bigl(
        \operatorname{LB.div}(Xo.univ.t.PP.L.pull(Y.m0.toSABMap.φ),Y.oF.t.PP.L)
        .U(\lambda\mapsto (j_0,k))
      \bigr),
$$

      then
      

$$
\operatorname{valAt}'(x,(w_0.s(\lambda\mapsto (j_0,k))).val)
      \cdot
      \operatorname{valAt}'(x\circ Y.m.φ,(s(j))).
$$

      equals
      

$$
\operatorname{valAt}'(x,(w_1.s(\lambda\mapsto (j,k))).val)
      \cdot
      \bigl(
        κ\cdot rw\cdot
        \operatorname{thetaChar}(τ(w),c_1,c_2,h.mulVec(z))
        \cdot fr_{j_0}(z)
      \bigr).
$$

---

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ToroidalArchimedeanCondition`

The proposition

$$
\operatorname{ToroidalArchimedeanCondition}
$$

is the following statement.

For every CM number field $E$, every host $H:\operatorname{Host}E$, every datum $D:\operatorname{Datum}H$, every level $l:\operatorname{Level}H$, every moduli object

$$
Xo:\operatorname{Moduli}D\,l,
$$

every coefficient field

$$
c:\operatorname{Coeff}l,
$$

every commutative ring $O$, every ring homomorphism

$$
β:O\to c.F,
$$

every model

$$
Y:\operatorname{Model}Xo\,c\,\beta,
$$

every ring homomorphism

$$
bF:c.F\to\mathbb C,
$$

with algebra structures

$$
[\operatorname{Algebra}(\operatorname{FractionRing}\mathbb C,\mathbb C)]
$$

and

$$
[\operatorname{IsScalarTower}(\mathbb C,\operatorname{FractionRing}\mathbb C,\mathbb C)],
$$

every arc

$$
a:\operatorname{ArcIn}D\,l\,\beta\,\mathbb C\,(bF\circ\beta),
$$

every

$$
χ:Sp(\operatorname{PowerSeries}\mathbb C)\longrightarrow Y.X,
$$

every

$$
W:\operatorname{ArcWit}Y\,a\,(\operatorname{Ideal.span}\{\operatorname{PowerSeries.X}\})
  (\operatorname{PowerSeries.C}_{\mathbb C})\,\operatorname{PowerSeries.X}\,χ,
$$

every $g:\mathbb N$, every

$$
ty:\operatorname{Fin}g\to(E\to\mathbb C),
$$

and every

$$
Fu:\operatorname{FamilyUnif}Xo\,(bF\circ \iota)\,ty,
$$

if

1. 

$$
bF\bigl(\iota((baseKA(l)).\rho)\bigr)=H.rt0,
$$

2. 

$$
\operatorname{IsTypeFn}(H,D.p,D.q,ty),
$$

3. there exist $r,z:O$ such that
   

$$
((\beta(r):c.F):\mathbb C)=H.rt0
   \quad\text{and}\quad
   ((\beta(z):c.F):\mathbb C)=\operatorname{zeta}(l.A),
$$

4. 

$$
χ\circ Y.s
   =
   spMap(\operatorname{PowerSeries.C}_{\mathbb C})\circ spMap(bF\circ\beta),
$$

5. for every $x:Sp(\operatorname{PowerSeries}\mathbb C)$, if
   

$$
\operatorname{PowerSeries.X}\notin x.asIdeal,
$$

   then
   

$$
χ(x)\in \operatorname{Set.range}(Y.j),
$$

then

$$
\operatorname{Nonempty}\bigl(\operatorname{HolArc}Y\,bF\,a\,χ\,W\,Fu\bigr).
$$
