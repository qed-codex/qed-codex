---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/ConstGen.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.translPt", "ReciprocityTheory.ChartRestriction.G.Out.translT"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d0acc6a829adabcbb628fbe3665265823ed2cfaa964243822b4951fbf26445de", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 7, "verified": 2, "wrong": 1}
---

# Setting

The module is a noncomputable section. It fixes a scheme `S` in universe 0, so `S : Scheme.{0}`. The category `Over S` is equipped with its cartesian monoidal structure via the local instance `Over.cartesianMonoidalCategory`. Also fixed are an object `A` of `Over S` and a group-object structure on `A`, denoted `[GrpObj A]`. Thus `A` has multiplication `μ_A : A ⊗ A ⟶ A`. For `T : Over S`, the product `T ⊗ A` is the product in `Over S`, with projections `fst T A : T ⊗ A ⟶ T` and `snd T A : T ⊗ A ⟶ A`.

For a scheme `X` and open `U`, `Γ(X,U)` denotes sections of the structure sheaf, and `Γ(X,U)ˣ` denotes its group of units. The module opens the namespaces `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `AlgebraicGeometry`, and `Semi`; it works in the namespace `ReciprocityTheory.ChartRestriction.G.Out`.

All declarations below are noncomputable. The parameters `S` are implicit, `A` is explicit, and `[GrpObj A]` is an implicit instance when used. Since `S` lies in universe 0, the `Semi.LB` objects used below live in `Type 1`, while their generators `Semi.LB.Gen` live in `Type`; the structure `ThetaGrp` below is also a type in `Type`.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Out.translPt`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `T : Over S` implicit; `x : T ⟶ A` explicit.

For `T : Over S` and a morphism `x : T ⟶ A`, the definition produces a morphism

$$
\operatorname{translPt}(A,x) : T \otimes A \longrightarrow A
$$

in `Over S`. It is the composite

$$
T \otimes A
\xrightarrow{\ \langle\, fst_{T,A} \gg x,\ snd_{T,A}\,\rangle\ }
A \otimes A
\xrightarrow{\ \mu_A\ }
A.
$$

In other words, it pairs the first projection composed with `x` and the second projection, then applies the group multiplication of `A`.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Out.translT`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `T : Over S` implicit; `x : T ⟶ A` explicit.

For `T : Over S` and `x : T ⟶ A`, the definition produces an endomorphism

$$
\operatorname{translT}(A,x) : T \otimes A \longrightarrow T \otimes A.
$$

It is the map into the product `T ⊗ A` given by

$$
\langle\, fst_{T,A},\ \operatorname{translPt}(A,x) \,\rangle.
$$

Thus it sends the first coordinate to itself and applies the translation `translPt(A,x)` in the second coordinate.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Out.thetaLB`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `L : Semi.LB A.left` explicit; `k : ℤ` explicit; `T : Over S` implicit; `x : T ⟶ A` explicit.

For an `LB` object `L` on the underlying scheme of `A`, an integer `k`, an object `T : Over S`, and a morphism `x : T ⟶ A`, the definition returns an `LB` object

$$
\operatorname{thetaLB}(A,L,k,x) : \operatorname{Semi.LB}((T \otimes A).left).
$$

It is defined as the `Semi.LB.LinComb` of `L` with index set `Fin 2`, morphism family

$$
\varphi_0 = (snd T A).left : (T \otimes A).left \longrightarrow A.left,
\qquad
\varphi_1 = (\operatorname{translPt}(A,x)).left : (T \otimes A).left \longrightarrow A.left,
$$

and integer coefficients

$$
\varepsilon_0 = k,\qquad \varepsilon_1 = -k.
$$

Equivalently, it is the line-combination object built from the two maps “second projection to `A`” and “translated projection to `A`,” with weights `k` and `-k`.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Out.ThetaGrp`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `L : Semi.LB A.left` explicit; `k : ℤ` explicit; `T : Over S` explicit.

This is a structure. For fixed `A`, `L`, `k`, and `T`, an element of `ThetaGrp A L k T` consists of three fields, in order:

1. `pt : T ⟶ A`, a morphism in `Over S`.
2. `φ : Semi.LB.Gen (thetaLB A L k pt)`, a generator for the `LB` object `thetaLB A L k pt`.
3. `isGen : φ.IsGen`, a proof that the generator `φ` satisfies the `IsGen` condition for that `LB` object.

The field `φ` depends on the preceding field `pt`; the field `isGen` depends on `φ`. Despite the name, this structure does not itself carry any group structure; it is a record of a point and a chosen generator for the associated theta `LB` object.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Out.constGen`

Parameters: `S` implicit; `A : Over S` explicit; `L : Semi.LB A.left` explicit; `T : Over S` implicit; `c : Γ(T.left, ⊤)ˣ` explicit. No group-object structure on `A` is used in this declaration.

For `L`, `T`, and a unit `c` of global sections on `T.left`, the definition produces a generator

$$
\operatorname{constGen}(A,L,c) :
\operatorname{Semi.LB.Gen}
\bigl(
\operatorname{Semi.LB.LinComb}
L
\ (Y := (T \otimes A).left)
\ (K := \mathrm{PEmpty})
\ \mathrm{PEmpty.elim}
\ \mathrm{PEmpty.elim}
\bigr).
$$

The index type of this `LinComb` is `PEmpty → L.ι`, which has a single element. The generator’s section field is constant on that unique index. Its value is obtained by pulling back the global unit `c` along the underlying first projection

$$
(fst T A).left : (T \otimes A).left \longrightarrow T.left
$$

on global sections, taking the induced map on units, and then restricting to the open set attached to the unique index via `res le_top`. Since the intersection defining the `wchart` for the empty index type is empty, that open set is the top open set.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Out.CommIsOf`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `L : Semi.LB A.left` explicit; `k : ℤ` explicit; `T : Over S` implicit; `θx θy : ThetaGrp A L k T` explicit; `c : Γ(T.left, ⊤)ˣ` explicit.

The definition produces a proposition

$$
\operatorname{CommIsOf}(A,L,k,\theta_x,\theta_y,c).
$$

It is the correlation predicate `Semi.LB.Gen.Corr L` applied to two generators of certain `LinComb` objects.

The left generator is

$$
\operatorname{mulGen}_L
\bigl(
\theta_x.\varphi,\ 
\operatorname{pullGen}_L(\theta_y.\varphi,\ (translT(A,\theta_x.pt)).left)
\bigr).
$$

Here `pullGen` pulls back the generator `θy.φ` along the underlying endomorphism

$$
(translT(A,\theta_x.pt)).left : (T \otimes A).left \longrightarrow (T \otimes A).left.
$$

The right generator is

$$
\operatorname{mulGen}_L
\Bigl(
\operatorname{mulGen}_L
\bigl(
\theta_y.\varphi,\ 
\operatorname{pullGen}_L(\theta_x.\varphi,\ (translT(A,\theta_y.pt)).left)
\bigr),
\ 
\operatorname{constGen}(A,L,c)
\Bigr).
$$

All omitted morphism families and coefficient families in the `mulGen` and `pullGen` calls are inferred from the `LinComb` types of the generator arguments. Thus the left generator lives over an index type `Fin 2 ⊕ Fin 2`, and the right generator lives over `(Fin 2 ⊕ Fin 2) ⊕ PEmpty`. The proposition asserts that these two generators are correlated in the sense of `Semi.LB.Gen.Corr`.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Out.overRes`

Parameters: `S` implicit; `T : Over S` implicit; `V : T.left.Opens` explicit. No group-object data is used.

This is an abbreviation. For an object `T : Over S` and an open subscheme `V` of `T.left`, it defines an object of `Over S` whose underlying scheme is the open subscheme corresponding to `V` and whose structure morphism to `S` is

$$
V.\iota \gg T.hom,
$$

where `V.ι : V ⟶ T.left` is the open immersion and `T.hom : T.left ⟶ S` is the structure morphism of `T`. It is definitionally transparent.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Out.overResι`

Parameters: `S` implicit; `T : Over S` implicit; `V : T.left.Opens` explicit. No group-object data is used.

For `T : Over S` and an open subscheme `V`, the definition gives a morphism in `Over S`

$$
\operatorname{overResι}(V) : \operatorname{overRes}(V) \longrightarrow T.
$$

Its underlying morphism of schemes is the open immersion `V.ι : V ⟶ T.left`. The compatibility with the structure morphisms to `S` is proved by `rfl`, because the structure morphism of `overRes V` is defined as `V.ι ≫ T.hom`.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Out.unitRes`

Parameters: `S` implicit; `T : Over S` implicit; `V : T.left.Opens` explicit; `c : Γ(T.left, ⊤)ˣ` explicit. No group-object data is used.

For an open subscheme `V` of `T.left` and a global unit `c` on `T.left`, the definition produces a global unit

$$
\operatorname{unitRes}(V,c) : Γ((\operatorname{overRes} V).left, ⊤)ˣ.
$$

The underlying scheme `(overRes V).left` is the open subscheme `V`. The unit is obtained by applying the map on global sections induced by the open immersion `V.ι : V ⟶ T.left` to `c`, then taking the induced map on units. Thus it is the restriction/pullback of the global unit `c` to the open subscheme `V`.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Out.WeilIs`

Parameters: `S` implicit; `A : Over S` explicit; `[GrpObj A]` implicit; `L : Semi.LB A.left` explicit; `k : ℤ` explicit; `T : Over S` implicit; `x y : T ⟶ A` explicit; `c : Γ(T.left, ⊤)ˣ` explicit.

The definition produces a proposition

$$
\operatorname{WeilIs}(A,L,k,x,y,c).
$$

It states that for every point `p` of the underlying scheme `T.left`, there exists an open subscheme `V` of `T.left` containing `p` such that:

1. There exist theta-group elements
   

$$
\theta_x,\theta_y : \operatorname{ThetaGrp} A L k (\operatorname{overRes} V)
$$

   whose point fields satisfy
   

$$
\theta_x.pt = \operatorname{overResι}(V) \gg x,
   \qquad
   \theta_y.pt = \operatorname{overResι}(V) \gg y.
$$

   Here the composites are in `Over S`, and `overResι(V) : overRes V ⟶ T`.

2. For every pair of theta-group elements
   

$$
\theta_x,\theta_y : \operatorname{ThetaGrp} A L k (\operatorname{overRes} V)
$$

   satisfying the same two point restrictions
   

$$
\theta_x.pt = \operatorname{overResι}(V) \gg x,
   \qquad
   \theta_y.pt = \operatorname{overResι}(V) \gg y,
$$

   the commutation condition
   

$$
\operatorname{CommIsOf}(A,L,k,\theta_x,\theta_y,\operatorname{unitRes}(V,c))
$$

   holds.

Thus `WeilIs` is a local condition: around every point of `T.left`, one can find a neighborhood where theta groups over the restrictions of `x` and `y` exist and where every such pair satisfies the commutation relation of D6 after restricting `c` to that neighborhood.
