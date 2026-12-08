---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/OLinBaseChangeSt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.PsiOnExistsSt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d126cb062d5b1925560e23ea933b5fecccd9212bf4d773d9528896cac4a21877", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 4, "verified": 1, "wrong": 0}
---

# Setting

The module is taken in a noncomputable section, with `autoImplicit` disabled. It lives in the namespace `ReciprocityTheory.ChartRestriction.G.Out`. The following namespaces are opened: `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `AlgebraicGeometry`; the scoped notation `CategoryTheory.Obj` is active, and the local instance `Over.cartesianMonoidalCategory` is installed. The namespace `Semi` is also opened.

Throughout the outer ambient variables are

$$
R,R' : \text{Type},\qquad [\mathrm{CommRing}\,R],\ [\mathrm{IsDomain}\,R],\ [\mathrm{CommRing}\,R'],\ [\mathrm{IsDomain}\,R'].
$$

Here `Type` means universe level $0$, not an arbitrary universe. Several declarations below rebind their own universal variables with the same names and assumptions. All type parameters explicitly written as `Type` in the declarations below are also at universe level $0$; in particular the field type `F` and the coefficient ring type `O` are not universe-polymorphic.

We write `Spec R` for `Spec (CommRingCat.of R)`, and `FractionRing R` for the total fraction ring of `R`. The canonical morphism `Spec (FractionRing R) → Spec R` is denoted `jK R`. For a ring homomorphism $\varphi : R \to R'$, `specOf φ` denotes the induced morphism `Spec R' → Spec R`. The projection morphisms of pullback objects are denoted by `pullback.fst`.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.IsPullGtF`

This is a definition taking the following parameters, in order:

- an explicit ring homomorphism $\varphi : R \to R'$;
- implicit objects $D : \mathrm{DegPre}\,R$ and $D' : \mathrm{DegPre}\,R'$;
- an explicit structure $hD : \mathrm{IsPullDeg}\,\varphi\,D\,D'$;
- an explicit type $F : \mathrm{Type}$, with implicit assumptions `[Field F]`, `[Algebra (FractionRing R) F]`, and `[Algebra (FractionRing R') F]`;
- an explicit point $g : \mathrm{GtPtF}\,D\,F$;
- an explicit point $g' : \mathrm{GtPtF}\,D'\,F$.

The definition produces a proposition $\mathrm{IsPullGtF}\,\varphi\,hD\,F\,g\,g'$, consisting of two conditions.

First, the underlying morphism of $g'$ after base change agrees with the underlying morphism of $g$:

$$
g'.b \circ hD.e.hom \circ \mathrm{pullback.fst}(D.P.A.hom,\ \mathrm{specOf}\,\varphi)
=
g.b,
$$

where all morphisms are taken on underlying schemes. Both sides are morphisms from the common underlying scheme `Spec F` to $D.P.A$.

Second, for every $\chi : D'.X$, there exists a family

$$
h\psi : \forall k : \mathrm{Fin}\,4,\ 
\mathrm{DegPre.gtφ}\,D'\,F\,g'.b\,\chi\,k
\circ hD.e.hom \circ \mathrm{pullback.fst}(D.P.A.hom,\mathrm{specOf}\,\varphi)
=
\mathrm{DegPre.gtφ}\,D\,F\,g.b\,(hD.xe\,\chi)\,k
$$

of equalities of underlying scheme morphisms, such that, using this family $h\psi$, the generator $g'.s\,\chi$ corresponds under the line-bundle isomorphism

$$
\mathrm{LB.linCombIso}\,hD.w\,(\mathrm{DegPre.gtφ}\,D'\,F\,g'.b\,\chi)\,\mathrm{DegPre.gtε}
$$

to the generator obtained by `GeneratorPullback.pullAlong` from $g.s\,(hD.xe\,\chi)$. More precisely, the required relation is

$$
\mathrm{LB.Gen.Maps}\bigl(
  \mathrm{LB.linCombIso}\,hD.w\,(\mathrm{DegPre.gtφ}\,D'\,F\,g'.b\,\chi)\,\mathrm{DegPre.gtε}
\bigr)
\,(g'.s\,\chi)\,
\bigl(
  \mathrm{GeneratorPullback.pullAlong}
    \,D.P.L\,
    (hD.e.hom \circ \mathrm{pullback.fst}(D.P.A.hom,\mathrm{specOf}\,\varphi))\,
    (\mathrm{id})\,
    (\mathrm{DegPre.gtφ}\,D'\,F\,g'.b\,\chi)\,
    \mathrm{DegPre.gtε}\,
    h\psi\,
    (g.s\,(hD.xe\,\chi))
\bigr).
$$

Here the identity morphism is on the common underlying scheme `Spec F`.

## D2. `ReciprocityTheory.ChartRestriction.G.Out.OLinBaseChangeSt`

This is a nullary definition whose value is a proposition. It states the following universal base-change statement.

For all types $R,R'$ in `Type` with commutative ring and domain structures, for all ideals $I \subseteq R$ and $I' \subseteq R'$, if

$$
\mathrm{AdmBase}\,R\,I
\quad\text{and}\quad
\mathrm{AdmBase}\,R'\,I',
$$

then for every ring homomorphism $\varphi : R \to R'$, every $D : \mathrm{DegData}\,R\,I$, every $A : \mathrm{PolAV}(\mathrm{Spec}(\mathrm{FractionRing}\,R))$, every group object $G$ over `Spec R` which is also a commutative monoid object, and every $U : \mathrm{Unif}\,I\,D\,A\,G$, the following holds.

For every group object $G'$ over `Spec R'` which is also a commutative monoid object, and every isomorphism

$$
bc : G' \cong (\mathrm{Over.pullback}(\mathrm{specOf}\,\varphi)).obj\,G,
$$

if $bc.hom$ satisfies `IsMonHom`, then for every $A' : \mathrm{PolAV}(\mathrm{Spec}(\mathrm{FractionRing}\,R'))$, every $D' : \mathrm{DegData}\,R'\,I'$, every

$$
hD : \mathrm{IsPullDeg}\,\varphi\,D.toPre\,D'.toPre,
$$

and every $U' : \mathrm{Unif}\,I'\,D'\,A'\,G'$, if

$$
\mathrm{IsPullUnif}\,\varphi\,hD\,bc\,U\,U',
$$

then the following holds.

For every type $O$ in `Type` with `[CommRing O]` and `[StarRing O]`, and every module structure `[Module O D.toPre.X]`, for every

$$
\iota_D : D.toPre.OAct\,O,\qquad
\iota_A : A.OAct\,O,\qquad
\iota_G : \mathrm{RingAct}\,G\,O,
$$

if $U$ is $O$-linear in the sense

$$
U.OLinear\,O\,\iota_D\,\iota_A\,\iota_G,
$$

then for every

$$
\iota_{G'} : \mathrm{RingAct}\,G'\,O
$$

satisfying

$$
\forall a : O,\quad
(\iota_{G'}.act\,a) \circ bc.hom
=
bc.hom \circ
(\mathrm{Over.pullback}(\mathrm{specOf}\,\varphi)).map(\iota_G.act\,a),
$$

and for every

$$
\iota_{A'} : A'.OAct\,O
$$

satisfying

$$
\forall a : O,\quad
(\mathrm{Over.pullback}(jK\,R')).map(\iota_{G'}.act\,a) \circ U'.gen.hom
=
U'.gen.hom \circ \iota_{A'}.act\,a,
$$

there exists a module structure `[Module O D'.toPre.X]` on $D'.toPre.X$ and an action

$$
\iota_{D'} : D'.toPre.OAct\,O
$$

for that module structure such that the following four conditions hold.

1. For all $a : O$ and $y : D'.toPre.X$,

$$
hD.xe\,(a \cdot y) = a \cdot hD.xe\,y,
$$

where the scalar on the left uses the newly chosen module structure on $D'.toPre.X$, and the scalar on the right uses the given module structure on $D.toPre.X$.

2. For all $a : O$,

$$
\iota_{D'}.onB.act\,a \circ hD.e.hom
=
hD.e.hom \circ
(\mathrm{Over.pullback}(\mathrm{specOf}\,\varphi)).map(\iota_D.onB.act\,a).
$$

3. The $O$-linearity condition $U'.OLinear\,O\,\iota_{D'}\,\iota_{A'}\,\iota_{G'}$ holds.

4. For every $w_0 : O$, if

$$
\mathrm{ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso}\,D.toPre\,\iota_D\,w_0
$$

holds, then

$$
\mathrm{ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso}\,D'.toPre\,\iota_{D'}\,w_0
$$

holds.

## D3. `ReciprocityTheory.ChartRestriction.G.Out.QkBaseChangeSt`

This is a nullary definition whose value is a proposition. Its initial hypotheses are exactly the same as in `OLinBaseChangeSt`: for all $R,R'$ commutative domains in `Type`, ideals $I,I'$, if `AdmBase R I` and `AdmBase R' I'`, then for every $\varphi : R \to R'$, $D : \mathrm{DegData}\,R\,I$, $A : \mathrm{PolAV}(\mathrm{Spec}(\mathrm{FractionRing}\,R))$, group and commutative monoid object $G$ over `Spec R`, $U : \mathrm{Unif}\,I\,D\,A\,G$, group and commutative monoid object $G'$ over `Spec R'`, isomorphism

$$
bc : G' \cong (\mathrm{Over.pullback}(\mathrm{specOf}\,\varphi)).obj\,G
$$

with `IsMonHom bc.hom`, object $A' : \mathrm{PolAV}(\mathrm{Spec}(\mathrm{FractionRing}\,R'))$, object $D' : \mathrm{DegData}\,R'\,I'$, morphism

$$
hD : \mathrm{IsPullDeg}\,\varphi\,D.toPre\,D'.toPre,
$$

and $U' : \mathrm{Unif}\,I'\,D'\,A'\,G'$, if

$$
\mathrm{IsPullUnif}\,\varphi\,hD\,bc\,U\,U',
$$

then the following holds.

For every field $F$ in `Type` with algebra structures over both `FractionRing R` and `FractionRing R'`, if the two algebra structures are compatible in the sense that for every $r : R$,

$$
\mathrm{algebraMap}(\mathrm{FractionRing}\,R,F)
  (\mathrm{algebraMap}(R,\mathrm{FractionRing}\,R)\,r)
=
\mathrm{algebraMap}(\mathrm{FractionRing}\,R',F)
  (\mathrm{algebraMap}(R',\mathrm{FractionRing}\,R')\,(\varphi\,r)),
$$

then for every natural number $k$ with $1 \le k$, for every

$$
p : \mathrm{QkPt}\,D.toPre\,F\,k,\qquad
x : \mathrm{TFK}(R := R,F) \to A.A,
$$

and every

$$
p' : \mathrm{QkPt}\,D'.toPre\,F\,k,\qquad
x' : \mathrm{TFK}(R := R',F) \to A'.A,
$$

if the following three conditions hold:

1. $p'.y = hD.xe.symm\,p.y$;

2. $\mathrm{IsPullGtF}\,\varphi\,hD\,F\,p.g\,p'.g$;

3. the underlying scheme morphisms satisfy

$$
x'.left \circ U'.gen.inv.left \circ
\mathrm{pullback.fst}(G'.hom,jK\,R') \circ bc.hom \circ
\mathrm{pullback.fst}(G.hom,\mathrm{specOf}\,\varphi)
=
x.left \circ U.gen.inv.left \circ
\mathrm{pullback.fst}(G.hom,jK\,R),
$$

then

$$
\mathrm{QkToAkU}\,U.toUnifPre\,F\,k\,p\,x
$$

implies

$$
\mathrm{QkToAkU}\,U'.toUnifPre\,F\,k\,p'\,x'.
$$

Here $U$ and $U'$ are regarded as `UnifPre` objects via their coercions `U.toUnifPre` and `U'.toUnifPre`.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.PsiOnExistsSt`

This is a nullary definition whose value is a proposition. It states: for every commutative domain $R$ in `Type`, for every ideal $I \subseteq R$, if

$$
\mathrm{AdmBase}\,R\,I,
$$

then for every

$$
D : \mathrm{DegData}\,R\,I
$$

there exists an open subset

$$
W \subseteq \mathrm{Spec}\,R
$$

such that the generic point of `Spec R` belongs to $W$, and the type

$$
\mathrm{PsiOn}\,D.toPre\,W
$$

is nonempty.

## D5. `ReciprocityTheory.ChartRestriction.G.Out.Laws5`

This is a structure whose type is `Prop`; it has no parameters. It has exactly three fields, in order:

1. `oLinBaseChange`, whose type is `OLinBaseChangeSt`;
2. `qkBaseChange`, whose type is `QkBaseChangeSt`;
3. `psiOnExists`, whose type is `PsiOnExistsSt`.

Thus a term of `Laws5` consists of proofs of the three propositions `OLinBaseChangeSt`, `QkBaseChangeSt`, and `PsiOnExistsSt`.
