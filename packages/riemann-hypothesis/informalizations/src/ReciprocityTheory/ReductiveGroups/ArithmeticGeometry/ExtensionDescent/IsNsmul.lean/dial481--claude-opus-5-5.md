---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/IsNsmul.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.DegPre.cT", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.zeroT", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.gtφT", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.cubAtT", "ReciprocityTheory.ChartRestriction.G.Out.GtPt", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsZero", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsAdd", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsNsmul", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPull", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPullF", "ReciprocityTheory.ChartRestriction.G.Out.TW", "ReciprocityTheory.ChartRestriction.G.Out.overW", "ReciprocityTheory.ChartRestriction.G.Out.PsiOn", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigW", "ReciprocityTheory.ChartRestriction.G.Out.PsiOn.tau", "ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsIotaW", "ReciprocityTheory.ChartRestriction.G.Out.QkPtW", "ReciprocityTheory.ChartRestriction.G.Out.QkPtW.Equiv", "ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsAdd", "ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPull", "ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPullF"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e2da62408a798e8daaa3e44e54aa599c5de4bfe4a0db651fa9b54480f1dc3559", "reformalizer": "gpt-6.2-sol", "total": 21, "undecided": 0, "verified": 21, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file sets `autoImplicit` to false and starts a `noncomputable section`. It opens `CategoryTheory`, `CategoryTheory.Limits`, `AlgebraicGeometry`, `MonoidalCategory`, `CartesianMonoidalCategory` and `MonObj`, and makes `Over.cartesianMonoidalCategory` a local instance. All targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, where `Semi` is opened. `Semi` provides the cocycle line bundles `LB`, `LB.Gen`, `LB.LinComb`, `LB.pullGen`, `LB.mulGen`, `LB.invGen`, `LB.oneGen`, `LB.Gen.Corr`, `padd`, `thφ`, `thε`, `x3` and `eSec`.

Write $\mathrm{Sp}$ for `Spec (CommRingCat.of R)`.

Context:
* `DegPre R` is degeneration pre-data over a domain $R$. Its fields used here are:
    * `P`, a polarized abelian scheme over $\mathrm{Sp}$, with group object `P.A` and line bundle `P.L`;
    * `rig`, a rigidification generator;
    * `cub`, a cubical structure with theta generator `cub.t`;
    * `X`, a free finite abelian group of characters;
    * `c`, giving points $1 \to$ `P.A` for each `χ : X`;
    * `psi`, generators for each `χ`.
* `DegPre.gtε` is the exponent vector $(-1, 1, 1, -1)$ on `Fin 4`.
* `GtPtF D F` is the analogous point structure over a field $F$ (with fields `b` and `s`).
* `QkPt D F k` has fields `y` and `g`.
* `jK R` is the map $\operatorname{Spec}\operatorname{Frac}R \to \mathrm{Sp}$.

`toUnit`, `lift` and `η[·]` are the cartesian-monoidal and monoid-object operations.

Abbreviations used below: $\mathbb A$ stands for the group object `D.P.A` (an object of `Over Sp`), and $\mathbb L$ for its line bundle `D.P.L`. "`Corr`" means `LB.Gen.Corr` applied to $\mathbb L$ with four placeholder arguments `_`. "`mulGen`" means `LB.mulGen` applied to $\mathbb L$ with four placeholders, and "pull of $t$ along $m$" means `LB.pullGen` applied to $\mathbb L$, two placeholders, the generator $t$ and the morphism $m$.

Section variables (Lean 4: definitions and structures take only the variables they use; taken variables come first, in `variable` order):
* `section GtPoints`, in order:
    * implicit `{R : Type}` with `[CommRing R]` and `[IsDomain R]`;
    * explicit `(D : DegPre R)`;
    * explicit `(T : Over Sp)`.
  Inside `namespace GtPt` these become implicit (`variable {D T}`), and later explicit `(F : Type)`, `[Field F]` and `[Algebra (FractionRing R) F]` are added.
* `section OnW`, in order:
    * the same `{R}`, `[CommRing R]`, `[IsDomain R]` and `(D : DegPre R)`;
    * explicit `(W : Sp.Opens)`, an open of $\mathrm{Sp}$.
  Inside `namespace PsiOn` the variables `D` and `W` become implicit. Inside `namespace QkPtW` they become implicit too, together with `{ψW : PsiOn D W}`, `{k : ℕ}` and `{T : Over W.toScheme}`.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.cT`

An abbrev. Arguments: `{R}`, `[CommRing R]`, `[IsDomain R]`, explicit `D`, explicit `T`, explicit `χ : D.X`. Its type is morphisms `T ⟶ D.P.A`. Value: `toUnit T ≫ D.c χ`, the constant point $c(\chi)$ over $T$.

## D2. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.zeroT`

An abbrev. Arguments: `{R}` with its two instances, explicit `D`, explicit `T`. Its type is morphisms `T ⟶ D.P.A`. Value: `toUnit T` followed by the unit `η[·]` of $\mathbb A$, the zero point.

## D3. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.gtφT`

A def. Arguments: `{R}` with instances, explicit `D` and `T`, explicit `b : T ⟶ D.P.A`, explicit `χ : D.X`. Its type is functions from `Fin 4` to morphisms from `T.left` to the underlying scheme of $\mathbb A$. Value: the vector with entries
* the `.left` of the sum (`padd` on $\mathbb A$) of `cT D T χ` and `b`;
* the `.left` of `cT D T χ`;
* `b.left`;
* the `.left` of `zeroT D T`.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.cubAtT`

A def with no written result type. Arguments: `{R}` with instances, explicit `D` and `T`, explicit points `x`, `x'` and `y` of $\mathbb A$ with source `T`. Value: `LB.pullGen` with these arguments, in order:
* the bundle `D.P.L`;
* the family `thφ` of $\mathbb A$ at the projections `x3` of $\mathbb A$;
* the exponents `thε`;
* the cubical theta generator `D.cub.t`;
* the morphism `.left` of `lift x (lift x' y)`.

Its inferred type is the generators of the corresponding pulled-back `LinComb`.

## D5. `ReciprocityTheory.ChartRestriction.G.Out.GtPt`

A structure with section variables `{R}`, `[CommRing R]`, `[IsDomain R]`, explicit `D`, explicit `T`. Fields:
1. `b : T ⟶ D.P.A`.
2. `s`: for every `χ : D.X`, an `LB.Gen` of `LB.LinComb D.P.L` with family `DegPre.gtφT D T b χ` and exponents `DegPre.gtε`.
3. `isGen`: every `s χ` satisfies `IsGen`.
4. `s_zero`: `Corr` holds between `s 0` and the trivial generator `LB.oneGen` of $\mathbb L$.
5. `mult`: for all `χ χ'`, `Corr` holds between two `mulGen` products:
    * the first is of `s (χ + χ')` and `DegPre.cubAtT D T` applied to `cT D T χ`, `cT D T χ'` and `b`;
    * the second is of `s χ` and `s χ'`.

## D6. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsZero`

A def (`Prop`). Arguments: `{R}` with instances, implicit `{D}` and `{T}`, explicit `g : GtPt D T`. Value: `g.b` equals `DegPre.zeroT D T`, and for every `χ`, `Corr` holds between `g.s χ` and `LB.oneGen D.P.L`.

## D7. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsAdd`

A def (`Prop`). Arguments: `{R}` with instances, `{D} {T}`, explicit `g g' g'' : GtPt D T`. Value: the conjunction of
* the point of `g''` (field `b`) is the `padd` on $\mathbb A$ of the points of `g` and `g'`;
* for every `χ`, `Corr` holds between two `mulGen` products:
    * the first is of `g''.s χ` and `DegPre.cubAtT D T` applied to `cT D T χ`, `g.b` and `g'.b`;
    * the second is of `g.s χ` and `g'.s χ`.

## D8. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsNsmul`

A def (`Prop`). Arguments: `{R}` with instances, `{D} {T}`, explicit `k : ℕ`, explicit `g h : GtPt D T`. Value: there exists a family `gs` of `GtPt D T`, indexed by `Fin (k + 1)`, such that
* `(gs 0).IsZero`;
* for every `i : Fin k`, `IsAdd` holds for `gs i.castSucc`, `g` and `gs i.succ`;
* `gs (Fin.last k) = h`.

So $h = k\cdot g$.

## D9. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPull`

A def (`Prop`). Arguments:
* `{R}` with instances, `{D} {T}`;
* implicit `{T' : Over Sp}`;
* explicit `h : T'.left ⟶ T.left`;
* explicit `g : GtPt D T` and `g' : GtPt D T'`.

Value: the underlying morphism (`.left`) of the point `g'.b` equals `h` followed by the underlying morphism of `g.b`, and for every `χ`, `Corr` holds between `g'.s χ` and the pull of `g.s χ` along `h`.

## D10. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsPullF`

A def (`Prop`). Arguments:
* `{R}` with instances, `{D} {T}`;
* explicit `F : Type` with `[Field F]` and `[Algebra (FractionRing R) F]`;
* explicit `x`, a morphism from `Spec (CommRingCat.of F)` to `T.left`;
* explicit `g : GtPt D T` and `g' : GtPtF D F`.

Value: the underlying morphism of the point `g'.b` equals `x` followed by the underlying morphism of `g.b`, and for every `χ`, `Corr` holds between `g'.s χ` and the pull of `g.s χ` along `x`.

## D11. `ReciprocityTheory.ChartRestriction.G.Out.TW`

An abbrev in `section OnW`. Arguments: `{R}`, `[CommRing R]` (the `IsDomain` instance and `D` are unused, so not taken), explicit `W`. Its type is `Over Sp`. Value: `Over.mk W.ι`, the open immersion of $W$ as an object over $\mathrm{Sp}$.

## D12. `ReciprocityTheory.ChartRestriction.G.Out.overW`

An abbrev. Arguments: `{R}`, `[CommRing R]`, explicit `W`, explicit `T : Over W.toScheme`. Its type is `Over Sp`. Value: the functor `Over.map` of `W.ι`, applied (`.obj`) to `T`, i.e. $T$ viewed over $\mathrm{Sp}$.

## D13. `ReciprocityTheory.ChartRestriction.G.Out.PsiOn`

A structure. Arguments: `{R}`, `[CommRing R]`, `[IsDomain R]`, explicit `D`, explicit `W`. Fields:
1. `psi`: for every `χ : D.X`, an `LB.Gen` of `LB.LinComb D.P.L` with `(K := PUnit)`. The family is the constant `.left` of `toUnit (TW W) ≫ D.c χ`, and the exponent is the constant $-1$.
2. `psi_gen`: every `psi χ` is `IsGen`.
3. `psi_eq`: for every `χ`, `Corr` holds between two pulled-back generators:
    * the pull of `psi χ` along the restriction `jK R ∣_ W` of `jK R` to $W$;
    * the pull of the datum `D.psi χ` along the open immersion `.ι` of the preimage open `jK R ⁻¹ᵁ W`.

## D14. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigW`

A def (in `namespace DegPre` within `section OnW`; no written type). Arguments: `{R}` with both instances, explicit `D`, explicit `W`. Value: the pull of the rigidification generator `D.rig` along the morphism `(toUnit (TW W)).left`, the rigidification generator spread over $W$.

## D15. `ReciprocityTheory.ChartRestriction.G.Out.PsiOn.tau`

A def (no written type). Arguments: `{R}` with both instances, implicit `{D}` and `{W}`, explicit `ψW : PsiOn D W`, explicit `a b : D.X`. Value: a product of four generators, nested to the left. Each product is a `mulGen` and each inverse is `LB.invGen` on $\mathbb L$ with two placeholders:
1. start with `ψW.psi (a + b)`;
2. multiply by the inverse of `ψW.psi a`;
3. then by the inverse of `ψW.psi b`;
4. then by the inverse of `D.rigW W`.

## D16. `ReciprocityTheory.ChartRestriction.G.Out.GtPt.IsIotaW`

A def (`Prop`), at the level of `section OnW` (outside the `PsiOn` namespace). Arguments:
* section variables `{R}`, `[CommRing R]`, `[IsDomain R]`;
* its own implicit `{D : DegPre R}` and `{W : Sp.Opens}`, which shadow the section ones;
* explicit `ψW : PsiOn D W`;
* implicit `{T : Over W.toScheme}`;
* explicit `y : D.X`;
* explicit `g : GtPt D (overW W T)`.

Value: `g.b` equals `DegPre.cT D (overW W T) y`, and for every `χ`, `Corr` holds between `g.s χ` and the pull of `ψW.tau y χ` along the structure morphism `T.hom`.

## D17. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW`

A structure. Arguments: `{R}` with both instances, explicit `D`, explicit `W`, explicit `ψW : PsiOn D W`, explicit `k : ℕ`, explicit `T : Over W.toScheme`. Fields:
1. `y : D.X`.
2. `g : GtPt D (overW W T)`.
3. `eq`: there is `h : GtPt D (overW W T)` with `GtPt.IsNsmul k g h` and `GtPt.IsIotaW ψW y h`.

## D18. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.Equiv`

A def (`Prop`). Arguments: `{R}` with instances, then implicit `{D}`, `{W}`, `{ψW}`, `{k}` and `{T}`, then explicit `p p'` of type `QkPtW D W ψW k T`. Value: there exists `z : D.X` such that
* `p'.y` equals `p.y + k • z`;
* there is `h : GtPt D (overW W T)` with `GtPt.IsIotaW ψW z h`, and `GtPt.IsAdd` holds for `p.g`, `h` and `p'.g` (in that order).

## D19. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsAdd`

A def (`Prop`). Arguments: as in D18, with three explicit points `p p' p''`. Value: the character `y` of `p''` is the sum of those of `p` and `p'`, and `GtPt.IsAdd` holds for the three `g` fields of `p`, `p'`, `p''` in that order.

## D20. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPull`

A def (`Prop`). Arguments:
* as in D18 up to `{T}`;
* implicit `{T' : Over W.toScheme}`;
* explicit `h : T' ⟶ T`;
* explicit `p`, a `QkPtW` over `T`, and `p'`, a `QkPtW` over `T'` (same `D W ψW k`).

Value: `p'.y = p.y`, and `GtPt.IsPull` holds for `h.left`, then the `g` fields of `p` and of `p'`.

## D21. `ReciprocityTheory.ChartRestriction.G.Out.QkPtW.IsPullF`

A def (`Prop`). Arguments:
* as in D18 up to `{T}`;
* explicit `F : Type` with `[Field F]` and `[Algebra (FractionRing R) F]`;
* explicit `x`, a morphism to `T.left` from the spectrum of `CommRingCat.of F`;
* explicit `p : QkPtW D W ψW k T`;
* explicit `p' : QkPt D F k`.

Value: `p'.y = p.y`, and `GtPt.IsPullF` holds for `F`, `x`, then the `g` fields of `p` and of `p'`.
