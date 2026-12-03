---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/Clauses.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.omegaStd", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ZP", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.zetaZP", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsUnitBall", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Idx"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "49faab642a1a9ed3ecaca615573e2aaff37d5d565684b60b3971c8830df478c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 12, "verified": 5, "wrong": 3}
---

# Setting

The module is a `noncomputable` section in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`. All definitions below are therefore noncomputable.

Composition is written diagrammatically: $f\circ g$ means first $f$, then $g$.

In the Siegel section, there is an implicit ambient variable $S$ with $S:\mathrm{Scheme}_{\{0\}}$. All schemes denoted $\mathrm{Scheme}_{\{0\}}$ lie in universe $0$. The notation $\mathrm{Sp}(R)$ means $\operatorname{Spec}(R)$, and $\mathrm{spMap}(f)$ means the morphism of spectra induced by a ring homomorphism $f$. For an object $G$ over a base, $G_2$ denotes $G\otimes G$, $G_3$ denotes $G\otimes G\otimes G$, and $G_4$ denotes $G\otimes G\otimes G\otimes G$ in the category of objects over that base; $\mathrm{fst}$ and $\mathrm{snd}$ are the product projections. In a group object, $1$ denotes the unit morphism.

After the Siegel section, the ambient implicit variables are $E:\mathrm{Type}$ with field, number-field, and CM-field structures, $H:\mathrm{Host}(E)$, and $D:\mathrm{Datum}(H)$. For declarations D15–D17 there are further implicit variables $l:\mathrm{Level}(H)$, $Xo:\mathrm{Moduli}(D,l)$, $c:\mathrm{Coeff}(l)$, $O:\mathrm{Type}$ with a commutative ring structure, and $\beta:O\to c.F$.

Whenever a declaration writes a parameter as $:\mathrm{Type}$, that parameter is an ordinary type in Lean’s Type (universe $0$ unless a universe variable is in scope). Schemes written $\mathrm{Scheme}_{\{0\}}$ are schemes in universe $0$. The symbols $\mathbb N,\mathbb Z,\mathbb Q,\mathbb C$ denote naturals, integers, rationals, and complex numbers.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.omegaStd`

For an implicit natural number $h$ and explicit functions

$$
a,b:\operatorname{Fin}(h)\oplus \operatorname{Fin}(h)\to \mathbb Z,
$$

$\mathrm{omegaStd}(a,b)\in \mathbb Z$ is defined by

$$
\sum_{i\in \operatorname{Fin}(h)}
\bigl(a(\mathrm{inl}(i))\,b(\mathrm{inr}(i))
-a(\mathrm{inr}(i))\,b(\mathrm{inl}(i))\bigr).
$$

For $h=0$ this is the empty sum $0$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre`

This is a structure. Its parameters are an implicit scheme $S:\mathrm{Scheme}_{\{0\}}$, explicit natural numbers $h,M_1$, an implicit ordinary commutative ring $B$, an explicit element $\zeta:B$, and an explicit morphism $s:S\to \mathrm{Sp}(B)$.

The fields, in order, are:

1. `A`: an object of the category of schemes over $S$.
2. `grp`: an instance group-object structure on $A$.
3. `comm`: an instance commutative monoid-object structure on $A$.
4. `ab`: a proof that $A$ is an abelian scheme, $\mathrm{IsAbelianScheme}(A)$.
5. `P`: a line bundle $\mathrm{LB}((G_2 A).\mathrm{left})$ on the underlying scheme of $A\otimes A$.
6. `isLB`: a proof that $P$ satisfies $P.\mathrm{IsLB}$.
7. `rig₁`: there exists a generator $t$ of the line bundle obtained by pulling $P$ back along the underlying morphism of
   

$$
\langle 1_A,\mathrm{id}_A\rangle:A\to A\otimes A,
$$

   where $1_A:A\to A$ is the unit morphism of the group object. More precisely, a term $t$ of type
   

$$
\bigl(P.\mathrm{pull}(\langle 1_A,\mathrm{id}_A\rangle.\mathrm{left})\bigr).\mathrm{Gen}
$$

   with $t.\mathrm{IsGen}$.
8. `rig₂`: the analogous existence of a generator for the pullback along
   

$$
\langle \mathrm{id}_A,1_A\rangle:A\to A\otimes A.
$$

9. `symm`: an isomorphism of line bundles
   

$$
\mathrm{LBIso}\bigl(P,\;P.\mathrm{pull}(\langle \mathrm{snd}_{A,A},\mathrm{fst}_{A,A}\rangle.\mathrm{left})\bigr),
$$

   i.e. symmetry of $P$ under swapping the two factors of $A\otimes A$.
10. `lev`: a function
    

$$
\mathrm{lev}:(\operatorname{Fin}(h)\oplus \operatorname{Fin}(h)\to \mathbb Z)
    \to (\mathbf 1_{/S}\to A),
$$

    where $\mathbf 1_{/S}$ is the terminal object over $S$.
11. `lev_add`: for all $a,b$,
    

$$
\mathrm{lev}(a+b)=\mathrm{lev}(a)\cdot \mathrm{lev}(b)
$$

    in the group object $A$.
12. `lev_tors`: for all $a$,
    

$$
\mathrm{lev}(a)^{M_1}=1.
$$

13. `geom`: for every ordinary type $k$ with field and algebraically closed field structures, every morphism $x:\mathrm{Sp}(k)\to S$, every ring homomorphism $\beta:B\to k$, and every unit $z\in k^\times$, if
    

$$
x\circ s=\mathrm{spMap}(\beta)
    \quad\text{and}\quad
    (z:k)=\beta(\zeta),
$$

    then the following three statements hold:
    - For every $a:\operatorname{Fin}(h)\oplus \operatorname{Fin}(h)\to \mathbb Z$,
      

$$
\mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \mathrm{lev}(a)=1
      \iff
      \exists b,\ a=M_1\cdot b.
$$

      Here $\mathrm{toUnit}(\mathrm{Over.mk}(x))$ is the canonical morphism from the object over $S$ represented by $x$ to the terminal object over $S$.
    - For every morphism $g:\mathrm{Over.mk}(x)\to A$, if $g^{M_1}=1$, then there exists $a$ such that
      

$$
\mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \mathrm{lev}(a)=g.
$$

    - For all $a,b:\operatorname{Fin}(h)\oplus \operatorname{Fin}(h)\to \mathbb Z$,
      

$$
\mathrm{Out.WeilIs}\Bigl(
        A,\;
        P.\mathrm{pull}(\langle \mathrm{id}_A,\mathrm{id}_A\rangle.\mathrm{left}),\;
        M_1,\;
        \mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \mathrm{lev}(a),\;
        \mathrm{toUnit}(\mathrm{Over.mk}(x))\circ \mathrm{lev}(b),\;
        \mathrm{unitOn}\bigl(z^{\,2\,\mathrm{omegaStd}(a,b)}\bigr)
      \Bigr).
$$

      The integer $M_1$ is used as the level in $\mathrm{Out.WeilIs}$, and $\mathrm{omegaStd}$ is the function from D1 with parameter $h$.

After the structure declaration, the fields `grp` and `comm` are registered as instances.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.diag`

For implicit $S,h,M_1,B,\zeta,s$ and explicit $o:\mathrm{SiegPre}(h,M_1,\zeta,s)$, `o.diag` is the line bundle on $o.A.\mathrm{left}$ obtained by pulling back $o.P$ along the underlying morphism of the diagonal

$$
\langle \mathrm{id}_{o.A},\mathrm{id}_{o.A}\rangle:o.A\to o.A\otimes o.A.
$$

Thus

$$
o.\mathrm{diag}
=
o.P.\mathrm{pull}\bigl(\langle \mathrm{id}_{o.A},\mathrm{id}_{o.A}\rangle.\mathrm{left}\bigr).
$$

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.Principal`

For $o:\mathrm{SiegPre}(h,M_1,\zeta,s)$, the proposition $o.\mathrm{Principal}$ is the conjunction of:

1. $\mathrm{Out.RelAmple}(o.A,o.\mathrm{diag})$.
2. For every object $T$ over $S$ and every morphism $x:T\to o.A$, if there exists a generator $t$ of the line bundle
   

$$
o.P.\mathrm{pull}\Bigl(
     \bigl\langle \mathrm{snd}_{o.A,T}\circ x,\ \mathrm{fst}_{o.A,T}\bigr\rangle.\mathrm{left}
   \Bigr)
$$

   on $(o.A\otimes T).\mathrm{left}$, with $t.\mathrm{IsGen}$, then $x=1$ in the group object $o.A$.

Here $\mathrm{fst}_{o.A,T}$ and $\mathrm{snd}_{o.A,T}$ are the two projections from $o.A\otimes T$.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsSquare`

Let $S'$ and $S$ be implicit schemes in universe $0$, let $G'$ be an implicit object over $S'$, and let $G$ be an implicit object over $S$. For explicit morphisms

$$
\varphi:G'.\mathrm{left}\to G.\mathrm{left},
\qquad
\varphi_2:(G'\otimes G').\mathrm{left}\to (G\otimes G).\mathrm{left},
$$

the proposition $\mathrm{IsSquare}(\varphi,\varphi_2)$ says

$$
\varphi_2\circ (\mathrm{fst}_{G,G}).\mathrm{left}
=
(\mathrm{fst}_{G',G'}).\mathrm{left}\circ \varphi
$$

and

$$
\varphi_2\circ (\mathrm{snd}_{G,G}).\mathrm{left}
=
(\mathrm{snd}_{G',G'}).\mathrm{left}\circ \varphi.
$$

No group-object or base-change condition is included.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPB`

The parameters are implicit $S,h,M_1,B,B',\zeta,\zeta',s$, an implicit scheme $S':\mathrm{Scheme}_{\{0\}}$, an implicit morphism $s':S'\to \mathrm{Sp}(B')$, and explicit

$$
o':\mathrm{SiegPre}(h,M_1,\zeta',s'),\qquad
o:\mathrm{SiegPre}(h,M_1,\zeta,s),\qquad
f:S'\to S.
$$

The proposition $\mathrm{SiegPB}(o',o,f)$ says that there exist

$$
\varphi:o'.A.\mathrm{left}\to o.A.\mathrm{left},
\qquad
\varphi_2:(G_2 o'.A).\mathrm{left}\to (G_2 o.A).\mathrm{left}
$$

such that:

1. $\mathrm{IsGrpPullback}(o'.A,o.A,f,\varphi)$.
2. $\mathrm{IsSquare}(\varphi,\varphi_2)$.
3. $\mathrm{LBIso}\bigl(o'.P,\;o.P.\mathrm{pull}(\varphi_2)\bigr)$.
4. For every $a:\operatorname{Fin}(h)\oplus \operatorname{Fin}(h)\to \mathbb Z$,
   

$$
(o'.\mathrm{lev}(a)).\mathrm{left}\circ \varphi
   =
   f\circ (o.\mathrm{lev}(a)).\mathrm{left}.
$$

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ZP`

For explicit natural numbers $p,M$, $\mathrm{ZP}(p,M)$ is the subring of $\mathbb C$ generated as a subring by

$$
\{\zeta_M\}\ \cup\ \{x\in \mathbb C\mid \exists n\in\mathbb N,\ \operatorname{Coprime}(n,p)\land x=n^{-1}\}.
$$

Here $\zeta_M$ is the complex number $\exp(2\pi i/M)$ from the reference material. Thus $\mathrm{ZP}(p,M):\mathrm{Subring}(\mathbb C)$.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.zetaZP`

For explicit $p,M:\mathbb N$, $\mathrm{zetaZP}(p,M)$ is the element of the subring $\mathrm{ZP}(p,M)$ represented by $\zeta_M$. The required membership proof is the one coming from the left summand of the generating union.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsUnitBall`

Let $O$ and $C$ be explicit ordinary types. Assume $O$ is a commutative ring, $C$ is a normed field, and $O$ is a $C$-algebra. The proposition $\mathrm{IsUnitBall}(O,C)$ says:

1. The algebra map $O\to C$ is injective.
2. For every $x\in C$,
   

$$
x\in \operatorname{range}(O\to C)
   \iff
   \|x\|\le 1.
$$

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegelFamily`

This is a structure with explicit parameters $h,p,M_1:\mathbb N$. It does not depend on the ambient $S$.

Its fields, in order, are:

1. `X`: a scheme in universe $0$.
2. `s`: a morphism $X\to \mathrm{Sp}(\mathrm{ZP}(p,M_1))$.
3. `smooth`: $\mathrm{SmoothOfRelativeDimension}(h(h+1)/2,s)$.
4. `qc`: $\mathrm{QuasiCompact}(s)$.
5. `univ`: a term of type $\mathrm{SiegPre}(h,M_1,\mathrm{zetaZP}(p,M_1),s)$.
6. `princ`: $\mathrm{univ}.\mathrm{Principal}$.
7. `points`: for every ordinary type $C$ with structures of nontrivially normed field, ultrametric space, complete space, algebraically closed field, and characteristic zero, and every ordinary type $O$ with commutative ring, local ring, and algebra over $C$, if
   

$$
\mathrm{IsUnitBall}(O,C)
   \quad\text{and}\quad
   \|(p:C)\|<1,
$$

   then for every ring homomorphism $\beta:\mathrm{ZP}(p,M_1)\to O$ and every
   

$$
o:\mathrm{SiegPre}(h,M_1,\mathrm{zetaZP}(p,M_1),\mathrm{spMap}(\beta)),
$$

   if there exists
   

$$
o':\mathrm{SiegPre}\bigl(h,M_1,\mathrm{zetaZP}(p,M_1),
   \mathrm{spMap}(\mathrm{algebraMap}(O,C))\circ \mathrm{spMap}(\beta)\bigr)
$$

   such that
   

$$
\mathrm{SiegPB}\bigl(o',o,\mathrm{spMap}(\mathrm{algebraMap}(O,C))\bigr)
   \quad\text{and}\quad
   o'.\mathrm{Principal},
$$

   and if
   

$$
\mathrm{Out.RelAmple}\Bigl(
     \mathrm{Over.mk}\bigl(\mathrm{pullback.snd}(o.A.\mathrm{hom},
       \mathrm{spMap}(\mathrm{IsLocalRing.residue}(O)))\bigr),
     o.\mathrm{diag}.\mathrm{pull}\bigl(
       \mathrm{pullback.fst}(o.A.\mathrm{hom},
       \mathrm{spMap}(\mathrm{IsLocalRing.residue}(O)))\bigr)
   \Bigr),
$$

   then there exists a morphism $x:\mathrm{Sp}(O)\to X$ such that
   

$$
x\circ s=\mathrm{spMap}(\beta)
   \quad\text{and}\quad
   \mathrm{SiegPB}(o,\mathrm{univ},x).
$$

8. `unram`: for every ordinary type $k$ with field structure, every morphism
   

$$
x:\mathrm{Sp}(\mathrm{DualNumber}(k))\to X,
$$

   and every
   

$$
o:\mathrm{SiegPre}(h,M_1,\mathrm{zetaZP}(p,M_1),x\circ s),
$$

   if
   

$$
\mathrm{SiegPB}(o,\mathrm{univ},x)
   \quad\text{and}\quad
   \mathrm{SiegPB}(o,\mathrm{univ},\mathrm{constPt}(x)),
$$

   then
   

$$
x=\mathrm{constPt}(x).
$$

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N0`

The proposition $\mathrm{N0}$ says: for all natural numbers $h,p,n$, if

$$
1\le h,\qquad p\text{ is prime},\qquad n\text{ is prime},\qquad n\text{ is odd},\qquad n\ne p,
$$

then there exists $j:\mathbb N$ such that

$$
3\le n^j
\quad\text{and}\quad
\mathrm{Nonempty}(\mathrm{SiegelFamily}(h,p,n^j)).
$$

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Idx`

This is a structure with explicit parameters $H:\mathrm{Host}(E)$ and $p:\mathbb N$. Its fields, in order, are:

1. `l`: a level, $l:\mathrm{Level}(H)$.
2. `c`: a coefficient field, $c:\mathrm{Coeff}(l)$.
3. `good`: a proof $l.\mathrm{GoodAt}(p)$.

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Coeff.V`

For an implicit level $l:\mathrm{Level}(H)$, an explicit coefficient $c:\mathrm{Coeff}(l)$, and an explicit valuation subring $W\subseteq \mathbb C$, $\mathrm{Coeff.V}(c,W)$ is the valuation subring of $c.F$ obtained by comap (preimage) of $W$ along the inclusion $c.F\to \mathbb C$. Thus

$$
c.V(W):\mathrm{ValuationSubring}(c.F).
$$

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LocalSystem`

This is an abbreviation with explicit parameters

$$
Xo:\forall l:\mathrm{Level}(H),\ \mathrm{Moduli}(D,l),\qquad
p:\mathbb N,\qquad
W:\mathrm{ValuationSubring}(\mathbb C).
$$

$\mathrm{LocalSystem}(Xo,p,W)$ is the type of functions assigning to every index $i:\mathrm{Idx}(H,p)$ a model

$$
\mathrm{Model}\bigl(Xo(i.l),\,i.c,\,(i.c.V(W)).\mathrm{subtype}\bigr).
$$

Here $(i.c.V(W)).\mathrm{subtype}$ is the inclusion of the valuation subring $i.c.V(W)$ into $i.c.F$.

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.GoodRedExt`

In the local context $l,Xo,c,O,\beta$, let $Y:\mathrm{Model}(Xo,c,\beta)$. For explicit ordinary types $V,K$, with $V$ a commutative ring, $K$ a field, and $K$ a $V$-algebra, the proposition $Y.\mathrm{GoodRedExt}(V,K)$ says:

For every ring homomorphism $b:O\to V$ and every morphism

$$
y:\mathrm{Sp}(K)\to Xo.XF(c),
$$

if

$$
y\circ Y.j\circ Y.s
=
\mathrm{spMap}(\mathrm{algebraMap}(V,K))\circ \mathrm{spMap}(b),
$$

then, whenever there exist

$$
\mathcal A:\mathrm{Over}(\mathrm{Sp}(V)),\quad
\text{a group-object structure on }\mathcal A,\quad
\mathcal L:\mathrm{LB}(\mathcal A.\mathrm{left}),
$$

$$
A:\mathrm{Over}(\mathrm{Sp}(K)),\quad
\text{a group-object structure on }A,\quad
\varphi_1:A.\mathrm{left}\to \mathcal A.\mathrm{left},\quad
\varphi_2:A.\mathrm{left}\to Y.oF.t.G.\mathrm{left}
$$

such that

$$
\mathrm{IsAbelianScheme}(\mathcal A),
$$

$$
\mathcal L.\mathrm{IsLB},
\qquad
\mathrm{Out.RelAmple}(\mathcal A,\mathcal L),
$$

$$
\mathrm{IsGrpPullback}\bigl(A,\mathcal A,
\mathrm{spMap}(\mathrm{algebraMap}(V,K)),\varphi_1\bigr),
$$

$$
\mathrm{IsGrpPullback}(A,Y.oF.t.G,y,\varphi_2),
$$

and

$$
\mathrm{LBIso}\bigl(\mathcal L.\mathrm{pull}(\varphi_1),
Y.oF.t.PP.L.\mathrm{pull}(\varphi_2)\bigr),
$$

there exists a morphism $y':\mathrm{Sp}(V)\to Y.X$ such that

$$
y'\circ Y.s=\mathrm{spMap}(b),
$$

$$
\mathrm{spMap}(\mathrm{algebraMap}(V,K))\circ y'
=
y\circ Y.j,
$$

and

$$
\operatorname{range}(y')\subseteq \mathrm{abLocus}(Y.t.G).
$$

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.LevelStructureConditions`

For $Y:\mathrm{Model}(Xo,c,\beta)$ and explicit $p:\mathbb N$, the proposition $Y.\mathrm{LevelStructureConditions}(p)$ is the conjunction, in order, of:

1. $Y.\mathrm{LevelActs}$.
2. If $l.A=1$, then $Y.\mathrm{Descends}$.
3. $\mathrm{PushInvertible}(Y.t.G,Y.t.PP.L)$.
4. There exists an open $U$ of $Y.X$ such that, as a set,
   

$$
U=\mathrm{abLocus}(Y.t.G),
$$

   and for every $a:D.La$ and every $n:\mathbb N$ with $n$ coprime to $p$,
   

$$
\bigl(Y.oF.\eta(a)^n=1\implies Y.\mathrm{Extends}(U,Y.oF.\eta(a))\bigr)
$$

   and
   

$$
\bigl(Y.oF.\eta A(a)^n=1\implies Y.\mathrm{Extends}(U,Y.oF.\eta A(a))\bigr).
$$

5. For every ordinary types $V,K$ with $V$ a commutative ring, a domain, a discrete valuation ring, and adically complete at its maximal ideal, and with $K$ a field, a $V$-algebra, and a fraction ring of $V$,
   

$$
Y.\mathrm{GoodRedExt}(V,K).
$$

6. For every ordinary types $V,C$ with $V$ a commutative ring, $C$ a nontrivially normed field, ultrametric, complete, algebraically closed, and of characteristic zero, and $C$ a $V$-algebra, if
   

$$
\mathrm{IsUnitBall}(V,C)
   \quad\text{and}\quad
   \|(p:C)\|<1,
$$

   then
   

$$
Y.\mathrm{GoodRedExt}(V,C).
$$

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegelCompare`

The parameters are the local context $l,Xo,c,O,\beta$, additional implicit data

$$
l_1:\mathrm{Level}(H),\quad
Xo_1:\mathrm{Moduli}(D,l_1),\quad
c_1:\mathrm{Coeff}(l_1),\quad
O_1:\mathrm{Type}\text{ with commutative ring},\quad
\beta_1:O_1\to c_1.F,
$$

and explicit

$$
Y:\mathrm{Model}(Xo,c,\beta),\quad
Y_1:\mathrm{Model}(Xo_1,c_1,\beta_1),\quad
b:O\to O_1,\quad
\pi:Y_1.X\to Y.X,
$$

implicit $g,p,M_1:\mathbb N$, and explicit

$$
Ag:\mathrm{SiegelFamily}(g,p,M_1),\qquad
z:\mathrm{ZP}(p,M_1)\to O_1.
$$

The proposition $\mathrm{SiegelCompare}(Y,Y_1,b,\pi,Ag,z)$ says:

For every open $U$ of $Y.X$ and every open $U_1$ of $Y_1.X$, if

$$
U=\mathrm{abLocus}(Y.t.G)
\quad\text{and}\quad
U_1=\mathrm{abLocus}(Y_1.t.G)
$$

as sets, then the following two statements hold.

1. There exists a morphism
   

$$
e:U_1.\mathrm{toScheme}\to
   \mathrm{pullback}(U.\iota\circ Y.s,\mathrm{spMap}(b))
$$

   such that
   

$$
e\circ \mathrm{pullback.fst}\circ U.\iota
   =
   U_1.\iota\circ \pi,
$$

   

$$
e\circ \mathrm{pullback.snd}
   =
   U_1.\iota\circ Y_1.s,
$$

   and
   

$$
\mathrm{IsFinite}(e),\qquad
   \mathrm{Etale}(e),\qquad
   \mathrm{Surjective}(e).
$$

2. There exist
   

$$
\mathrm{bas}:(\operatorname{Fin}(g)\oplus\operatorname{Fin}(g)\to\mathbb Z)
   \simeq_{\mathbb Z} D.La,
$$

   

$$
cl:U_1.\mathrm{toScheme}\to \mathrm{pullback}(Ag.s,\mathrm{spMap}(z)),
$$

   

$$
o:\mathrm{SiegPre}\bigl(g,M_1,\mathrm{zetaZP}(p,M_1),
   U_1.\iota\circ Y_1.s\circ \mathrm{spMap}(z)\bigr),
$$

   

$$
\varphi:o.A.\mathrm{left}\to Y_1.t.G.\mathrm{left},
   \qquad
   \varphi_2:(G_2 o.A).\mathrm{left}\to (G_2 Y_1.t.G).\mathrm{left},
$$

   such that the following hold, in order:
   - For all $u,v:\operatorname{Fin}(g)\oplus\operatorname{Fin}(g)\to\mathbb Z$,
     

$$
D.EF(\mathrm{bas}(u),\mathrm{bas}(v))=\mathrm{omegaStd}(u,v),
$$

     with the $h$-parameter of $\mathrm{omegaStd}$ equal to $g$.
   - $\mathrm{IsGrpPullback}(o.A,Y_1.t.G,U_1.\iota,\varphi)$.
   - $\mathrm{IsSquare}(\varphi,\varphi_2)$.
   - $\mathrm{LBIso}\bigl(o.P,(\mathrm{abelian}_2(Y_1.t.G,Y_1.t.PP.L)).\mathrm{pull}(\varphi_2)\bigr)$.
   - For every $u:\operatorname{Fin}(g)\oplus\operatorname{Fin}(g)\to\mathbb Z$ and every
     

$$
j':Xo_1.XF(c_1)\to U_1.\mathrm{toScheme},
$$

     if $j'\circ U_1.\iota=Y_1.j$, then
     

$$
j'\circ (o.\mathrm{lev}(u)).\mathrm{left}\circ \varphi
     =
     \bigl(Y_1.oF.\eta A(\mathrm{bas}(u))^{l_1.A/M_1}\bigr).\mathrm{left}\circ Y_1.m.\varphi.
$$

   - $cl\circ \mathrm{pullback.snd}=U_1.\iota\circ Y_1.s$.
   - $\mathrm{SiegPB}(o,Ag.\mathrm{univ},cl\circ \mathrm{pullback.fst})$.
   - $\mathrm{IsFinite}(cl)$.
   - If $p\nmid l.M'$ (where $l.M'$ is the level lcm from the reference material), then there exist
     

$$
XX:\mathrm{Scheme}_{\{0\}},\quad
     u:U_1.\mathrm{toScheme}\to XX,\quad
     w:XX\to \mathrm{pullback}(Ag.s,\mathrm{spMap}(z)),
$$

     

$$
W:XX.\mathrm{Opens},\quad
     t:\mathrm{SAB}(H,XX),\quad
     t_1:\mathrm{SAB}(H,U_1.\mathrm{toScheme}),
$$

     

$$
m_1:\mathrm{SABMap}(t_1,Y_1.t,U_1.\iota),\quad
     m_2:\mathrm{SABMap}(t_1,t,u),
$$

     

$$
\eta',\eta A':D.La\to (\mathbf 1_{/\mathrm{Over}(XX)}\to t.G),
$$

     such that
     

$$
u\circ w=cl,
$$

     

$$
\mathrm{IsFinite}(u),\quad
     \mathrm{Surjective}(u),\quad
     \mathrm{Dense}(W\subseteq XX),
$$

     

$$
\mathrm{IsIso}(u\mid_W),
     \qquad
     \mathrm{Dense}\bigl((u^{-1}W)\subseteq U_1.\mathrm{toScheme}\bigr),
$$

     

$$
\mathrm{IsAbelianScheme}(t.G),\quad
     \mathrm{IsReduced}(XX),\quad
     \mathrm{Flat}(w\circ \mathrm{pullback.snd}),
$$

     

$$
\mathrm{IsFinite}(w),\quad
     \mathrm{FormallyUnramified}(w),
$$

     and for every $a:D.La$, every
     

$$
j':Xo_1.XF(c_1)\to U_1.\mathrm{toScheme},
     \qquad
     g_1:Xo_1.XF(c_1)\to t_1.G.\mathrm{left},
$$

     if $j'\circ U_1.\iota=Y_1.j$, then
     

$$
\Bigl(
     g_1\circ m_1.\varphi=(Y_1.oF.\eta(a)).\mathrm{left}\circ Y_1.m.\varphi
     \implies
     g_1\circ m_2.\varphi=j'\circ u\circ (\eta'(a)).\mathrm{left}
     \Bigr)
$$

     and
     

$$
\Bigl(
     g_1\circ m_1.\varphi=(Y_1.oF.\eta A(a)).\mathrm{left}\circ Y_1.m.\varphi
     \implies
     g_1\circ m_2.\varphi=j'\circ u\circ (\eta A'(a)).\mathrm{left}
     \Bigr).
$$

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsIncl`

Let $l,l_2:\mathrm{Level}(H)$ be implicit, let $c:\mathrm{Coeff}(l)$ and $c_2:\mathrm{Coeff}(l_2)$ be implicit, let $W:\mathrm{ValuationSubring}(\mathbb C)$ be implicit, and let

$$
b:c.V(W)\to c_2.V(W)
$$

be explicit. The proposition $\mathrm{IsIncl}(b)$ says: for every $x:c.V(W)$,

$$
\bigl((b(x):c_2.V(W)):c_2.F\bigr):\mathbb C
=
(x:c.F):\mathbb C.
$$

Thus $b$ is compatible with the inclusions of the two valuation subrings into $\mathbb C$.

## D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N2`

Let $Xo:\forall l:\mathrm{Level}(H),\mathrm{Moduli}(D,l)$ be implicit, let $p:\mathbb N$ be implicit, let $W:\mathrm{ValuationSubring}(\mathbb C)$ be implicit, and let

$$
Y:\mathrm{LocalSystem}(Xo,p,W)
$$

be explicit. The proposition $\mathrm{N2}(Y)$ is the conjunction, in order, of:

1. For every $i:\mathrm{Idx}(H,p)$,
   

$$
(Y(i)).\mathrm{LevelStructureConditions}(p).
$$

2. There exists a function $\pi$ assigning to every $i,i_2:\mathrm{Idx}(H,p)$, every $hl:i.l.\mathrm{Dvd}(i_2.l)$, and every $hc:i.c.F\le i_2.c.F$, a morphism
   

$$
\pi(i,i_2,hl,hc):(Y(i_2)).X\to (Y(i)).X,
$$

   such that for every $i,i_2,hl,hc$ and every
   

$$
b:i.c.V(W)\to i_2.c.V(W),
$$

   if $\mathrm{IsIncl}(b)$, then
   

$$
\mathrm{IsTransition}\bigl(Y(i),Y(i_2),b,\pi(i,i_2,hl,hc)\bigr).
$$

3. There exist natural numbers $n,j$ and
   

$$
Ag:\mathrm{SiegelFamily}\Bigl(
     \mathrm{Module.finrank}_{\mathbb Q}(E)/2\cdot(D.p+D.q),
     p,\,
     n^j
   \Bigr)
$$

   such that:
   - $n$ is prime;
   - $n$ is odd;
   - $n\ne p$;
   - $3\le n^j$;
   - for every level $l:\mathrm{Level}(H)$, $n$ is coprime to $l.M$;
   - for every $i,i_1:\mathrm{Idx}(H,p)$, every $hl:i.l.\mathrm{Dvd}(i_1.l)$, every $hc:i.c.F\le i_1.c.F$, every
     

$$
b:i.c.V(W)\to i_1.c.V(W),
$$

     and every
     

$$
z:\mathrm{ZP}(p,n^j)\to i_1.c.V(W),
$$

     if $\mathrm{IsIncl}(b)$, and if for every $x$,
     

$$
\bigl((z(x):i_1.c.V(W)):i_1.c.F\bigr):\mathbb C=(x:\mathbb C),
$$

     and if
     

$$
i_1.l.M=i.l.M,\qquad
     i_1.l.Mb=i.l.Mb,\qquad
     i_1.l.A=\mathrm{Nat.lcm}(i.l.A,n^j),
$$

     

$$
i_1.c.F=i.c.F\sqcup
     \mathrm{IntermediateField.adjoin}_{\mathbb Q}\{\zeta_{n^j}\},
$$

     then
     

$$
\mathrm{SiegelCompare}\bigl(
       Y(i),Y(i_1),b,\pi(i,i_1,hl,hc),Ag,z
     \bigr).
$$

## D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N6`

Let $Xo:\forall l:\mathrm{Level}(H),\mathrm{Moduli}(D,l)$ be implicit, and let

$$
Y:\forall (p:\mathbb N)\ (W:\mathrm{ValuationSubring}(\mathbb C)),\
p.\mathrm{Prime}\to (p:\mathbb C)\in W.\mathrm{nonunits}\to
\mathrm{LocalSystem}(Xo,p,W)
$$

be explicit. The proposition $\mathrm{N6}(Y)$ says:

For every level $l:\mathrm{Level}(H)$, every coefficient $c:\mathrm{Coeff}(l)$, and every function

$$
hg:\forall p:\mathbb N,\ p.\mathrm{Prime}\to l.\mathrm{GoodAt}(p),
$$

if $l.A=1$, then there exists

$$
Ygl:\mathrm{Model}\bigl(Xo(l),c,\mathrm{algebraMap}(\mathcal O_{c.F},c.F)\bigr)
$$

such that:

1. $Ygl.\mathrm{Descends}$.
2. For every $p:\mathbb N$, every $W:\mathrm{ValuationSubring}(\mathbb C)$, every $hp:p.\mathrm{Prime}$, every
   

$$
hW:(p:\mathbb C)\in W.\mathrm{nonunits},
$$

   and every ring homomorphism
   

$$
b:\mathcal O_{c.F}\to c.V(W),
$$

   if for every $x$,
   

$$
\bigl((b(x):c.V(W)):c.F\bigr)=(x:c.F),
$$

   then
   

$$
\mathrm{Dominates}\Bigl(
     Ygl,\;
     Y(p,W,hp,hW,\langle l,c,hg(p,hp)\rangle),\;
     b
   \Bigr).
$$

Here $\langle l,c,hg(p,hp)\rangle$ is the index in $\mathrm{Idx}(H,p)$, and $\mathcal O_{c.F}$ denotes the ring of integers of $c.F$.
