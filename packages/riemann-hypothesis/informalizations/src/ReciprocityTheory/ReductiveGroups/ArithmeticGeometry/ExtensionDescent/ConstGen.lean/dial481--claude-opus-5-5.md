---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/ConstGen.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.translPt", "ReciprocityTheory.ChartRestriction.G.Out.translT", "ReciprocityTheory.ChartRestriction.G.Out.thetaLB", "ReciprocityTheory.ChartRestriction.G.Out.ThetaGrp", "ReciprocityTheory.ChartRestriction.G.Out.constGen", "ReciprocityTheory.ChartRestriction.G.Out.CommIsOf", "ReciprocityTheory.ChartRestriction.G.Out.overRes", "ReciprocityTheory.ChartRestriction.G.Out.overResι", "ReciprocityTheory.ChartRestriction.G.Out.unitRes", "ReciprocityTheory.ChartRestriction.G.Out.WeilIs"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2141854ed0aa7d104b64a526c3606e18f0f56a2e28ebc0383a1d4eace2c10e1f", "reformalizer": "gpt-6.2-sol", "total": 10, "undecided": 0, "verified": 10, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file sets `autoImplicit` to false and starts a `noncomputable section`. It opens `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj` and `AlgebraicGeometry`, and makes `Over.cartesianMonoidalCategory` a local instance. So `⊗` is the cartesian product in `Over S`, with projections `fst`, `snd` and pairing `lift`, and `μ[A]` is the multiplication of a group object $A$. All targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, where `Semi` is opened.

Context from `Semi`:
* `LB X` is a cocycle line bundle on a scheme $X$ (fields `ι`, `U`, `g`).
* `LB.Gen L` is a family of local generators (field `s`), with predicate `IsGen`.
* `LB.LinComb L φ ε` is the bundle $\bigotimes_k(\varphi_k^*L)^{\varepsilon_k}$.
* `LB.pullGen`, `LB.mulGen` and `LB.Gen.Corr` pull back, multiply and compare generators. Their explicit arguments are the bundle, the family/exponent data, the generators, and (for `pullGen`) a morphism.
* `res h` restricts units of sections along an inclusion `h : V ≤ U`.

Section variables, in order: implicit `{S : Scheme.{0}}`, explicit `(A : Over S)`, and `[GrpObj A]`. Following the Lean 4 rule for definitions, each declaration takes only those variables it actually uses, in this order.
* Declarations using the group law (D1–D4, D6, D10) take all three.
* `constGen` (D5) takes `{S}` and `(A)` but not `[GrpObj A]`.
* `overRes`, `overResι` and `unitRes` (D7–D9) take only `{S}`.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.translPt`

A def. Arguments: `{S}`, `(A)`, `[GrpObj A]`; implicit `{T : Over S}`; explicit `x : T ⟶ A`. Its type is morphisms from `T ⊗ A` to `A`. Value: the pairing `lift` of
* the first projection `fst T A` followed by `x`;
* the second projection `snd T A`;

and then the multiplication `μ[A]`. Pointwise, $(t, a) \mapsto x(t)\cdot a$.

## D2. `ReciprocityTheory.ChartRestriction.G.Out.translT`

A def. Arguments: `{S}`, `(A)`, `[GrpObj A]`, `{T}`, explicit `x : T ⟶ A`. Its type is endomorphisms of `T ⊗ A`. Value: `lift` of `fst T A` and `translPt A x`, i.e. $(t,a)\mapsto(t,\,x(t)a)$.

## D3. `ReciprocityTheory.ChartRestriction.G.Out.thetaLB`

A def. Arguments: `{S}`, `(A)`, `[GrpObj A]`, explicit `L : LB A.left`, explicit `k : ℤ`, `{T}`, explicit `x : T ⟶ A`. Its type is `LB` on the scheme `(T ⊗ A).left`. Value: `LB.LinComb L` with index type `Fin 2` (named argument `K`), and
* the family given by the vector of the underlying scheme maps (`.left`) of `snd T A` and of `translPt A x`;
* the exponent vector $(k, -k)$.

So it is $(\mathrm{pr}_2^*L)^{k}\otimes(\tau_x^*L)^{-k}$.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.ThetaGrp`

A structure. Parameters: `{S}`, `(A)`, `[GrpObj A]`, explicit `L : LB A.left`, explicit `k : ℤ`, explicit `T : Over S`. Fields:
1. `pt : T ⟶ A`.
2. `φ`, a generator `LB.Gen` of `thetaLB A L k pt`.
3. `isGen : φ.IsGen`.

## D5. `ReciprocityTheory.ChartRestriction.G.Out.constGen`

A def. Arguments: `{S}`, `(A)`, explicit `L : LB A.left`, implicit `{T : Over S}`, and explicit `c`, a unit of the global sections `Γ(T.left, ⊤)`.

Its type is the generators of an empty linear combination. That is `LB.LinComb L` with named arguments:
* `Y` the scheme `(T ⊗ A).left`;
* `K` the empty type `PEmpty`;
* both the family and the exponents `PEmpty.elim`.

Value (`where`): `s` sends every index to `res le_top` applied to the image of `c` under `Units.map` of the monoid hom `.hom.toMonoidHom` of `appTop` of `(fst T A).left`. In words, $c$ is pulled back along the first projection to a global unit on $T\times A$, then restricted to the (whole) chart.

## D6. `ReciprocityTheory.ChartRestriction.G.Out.CommIsOf`

A def (`Prop`). Arguments: `{S}`, `(A)`, `[GrpObj A]`, explicit `L`, explicit `k : ℤ`, `{T}`, explicit `θx θy : ThetaGrp A L k T`, explicit `c`, a unit of `Γ(T.left, ⊤)`.

Value: `LB.Gen.Corr L _ _ _ _` holds between two generators. Here "`mul`" is `LB.mulGen L` with four placeholders, and "the pull of $g$ along $m$" is `LB.pullGen L` with two placeholders, $g$ and $m$.
* First: `mul` of `θx.φ` and the pull of `θy.φ` along `.left` of `translT A θx.pt`.
* Second: `mul` of two things:
    * `mul` of `θy.φ` and the pull of `θx.φ` along `.left` of `translT A θy.pt`;
    * `constGen A L c`.

This says the commutator of the two theta-group elements is the scalar $c$.

## D7. `ReciprocityTheory.ChartRestriction.G.Out.overRes`

An abbrev. Arguments: `{S}`, implicit `{T : Over S}`, explicit open `V : T.left.Opens`. Its type is `Over S`. Value: `Over.mk` of the composite `V.ι ≫ T.hom`, the open $V$ viewed over $S$.

## D8. `ReciprocityTheory.ChartRestriction.G.Out.overResι`

A def. Arguments: `{S}`, `{T}`, explicit `V`. Its type is morphisms `overRes V ⟶ T` in `Over S`. Value: `Over.homMk V.ι rfl`, the inclusion.

## D9. `ReciprocityTheory.ChartRestriction.G.Out.unitRes`

A def. Arguments: `{S}`, `{T}`, explicit `V`, explicit `c`, a unit of `Γ(T.left, ⊤)`. Its type is the units of the global sections of `(overRes V).left`. Value: `Units.map` of `V.ι.appTop.hom.toMonoidHom`, applied to `c`. This is the restriction of $c$ to $V$.

## D10. `ReciprocityTheory.ChartRestriction.G.Out.WeilIs`

A def (`Prop`). Arguments: `{S}`, `(A)`, `[GrpObj A]`, explicit `L`, explicit `k : ℤ`, `{T}`, explicit `x y : T ⟶ A`, explicit unit `c` of `Γ(T.left, ⊤)`.

Value: for every point `p : T.left` there is an open `V : T.left.Opens` such that all three of the following hold. Write $\Theta_V$ for `ThetaGrp A L k (overRes V)`, and $x_V$, $y_V$ for `overResι V ≫ x` and `overResι V ≫ y`.
1. `p ∈ V`.
2. There exist `θx θy` in $\Theta_V$ with `θx.pt` $= x_V$ and `θy.pt` $= y_V$.
3. For all `θx θy` in $\Theta_V$ with `θx.pt` $= x_V$ and `θy.pt` $= y_V$, `CommIsOf` holds for `A`, `L`, `k`, the two lifts, and the restricted unit `unitRes V c`.

So, locally on $T$, lifts of $x$ and $y$ to the theta group exist, and every pair of lifts has commutator $c$ (the Weil pairing value).
