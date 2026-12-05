---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/ThickTransComp.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.CLND", "ReciprocityTheory.ChartRestriction.G.Out.AdmBase", "ReciprocityTheory.ChartRestriction.G.Out.PolAV.isCommMonObj", "ReciprocityTheory.ChartRestriction.G.Out.jK", "ReciprocityTheory.ChartRestriction.G.Out.TK", "ReciprocityTheory.ChartRestriction.G.Out.ptK", "ReciprocityTheory.ChartRestriction.G.Out.DegPre", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.instAddCommGroupX", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.instFreeIntX", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.instFiniteIntX", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.rank", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.xK", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigK", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.tau", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.io", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.pt3", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.PsiEven", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.TauBimult", "ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.powGen", "ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.SecRel", "ReciprocityTheory.ChartRestriction.G.Out.jFK", "ReciprocityTheory.ChartRestriction.G.Out.TF", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.BF", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.prB", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.trF", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.zF", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.famφ", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.famε", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.deltaφ", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.deltaε", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.famMult", "ReciprocityTheory.ChartRestriction.G.Out.DegPre.FamFE", "ReciprocityTheory.ChartRestriction.G.Out.Fam", "ReciprocityTheory.ChartRestriction.G.Out.thick", "ReciprocityTheory.ChartRestriction.G.Out.thickTrans", "ReciprocityTheory.ChartRestriction.G.Out.thickObj", "ReciprocityTheory.ChartRestriction.G.Out.thickTrans_comp", "ReciprocityTheory.ChartRestriction.G.Out.thickMap"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e07b399d2711406496224310e45d30dcc832d7626bff5c6d3c4d6c9474a038c9", "reformalizer": "gpt-6.2-sol", "total": 41, "undecided": 3, "verified": 38, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file sets `autoImplicit` to false and is one `noncomputable section`. It opens `CategoryTheory`, `CategoryTheory.Limits`, `AlgebraicGeometry`, `MonoidalCategory`, `CartesianMonoidalCategory` and `MonObj`, and makes `Over.cartesianMonoidalCategory` a local instance. So `⊗`, `lift`, `fst`, `snd` and `toUnit` are the cartesian-monoidal operations in `Over S`, and `η[·]` and `μ[·]` are the unit and multiplication of a monoid object.

All targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, where `Semi` (`ReciprocityTheory.ChartRestriction.G.Semi`) is opened. `Semi` supplies:
* the cocycle line bundles `LB` with `LB.Gen` (generators), `LB.Sec` (sections), `LB.LinComb`, `LB.pullGen`, `LB.mulGen`, `LB.invGen`, `LB.oneGen` and `LB.Gen.Corr`;
* the point operations `padd`, `pzero` and `psum`;
* the product objects `G2`/`G3`/`G4` with projections `x2`/`x3`/`x4`;
* `eSec`, `RigLB`, `CubicalStr`, `thφ` and `thε`.

`PolAV S` (context) is a polarized abelian scheme over $S$, with group object `A`, line bundle `L`, and the field `isAb`.

Sections and their variables (each entry states its full argument list):
* `section Points` (D4–D6);
* `namespace DegPre` (D8–D20);
* `namespace GeneratorPullback` (D22–D23);
* `section Fam` (D24–D36);
* `section Thick` (D37–D41), with explicit `(R : Type)`, `[CommRing R]` and explicit `(I : Ideal R)`.

Rule for section variables (Lean 4):
* Definitions, abbrevs, structures and instances take exactly the section variables used by their header or body.
* Theorems take the variables mentioned in their statement, plus instance variables whose variables are all included.
* Taken section variables come first, in `variable` order.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.CLND`

Definition with arguments: an explicit type `R : Type` and an instance `[CommRing R]`. It is a proposition (`Prop`), meaning "R is a complete local Noetherian normal domain". Its value is an existential over a witness of `IsLocalRing R` (the witness is anonymous, written with an underscore binder `_`, and serves as the local-ring instance used afterwards), of the right-nested conjunction of four statements, in this order:
1. `IsNoetherianRing R`;
2. `IsDomain R`;
3. `IsIntegrallyClosed R`;
4. `IsAdicComplete` with respect to the ideal `IsLocalRing.maximalIdeal R`, for the module `R` itself (i.e. the ideal argument first, then `R`).

## D2. `ReciprocityTheory.ChartRestriction.G.Out.AdmBase`

Definition with arguments `(R : Type)`, `[CommRing R]`, and an explicit ideal `(I : Ideal R)`; it is a `Prop`. Value: the right-nested conjunction, in order, of `IsNoetherianRing R`, `IsDomain R`, `IsIntegrallyClosed R`, and `IsAdicComplete I R` (R is $I$-adically complete as a module over itself).

## D3. `ReciprocityTheory.ChartRestriction.G.Out.PolAV.isCommMonObj`

A named instance. Arguments: an implicit scheme `{S : Scheme.{0}}` (universe level 0 written explicitly) and an explicit `(P : PolAV S)` (a polarized abelian scheme record over $S$, from the imported Semi layer; its field `A : Over S` is the group object and `isAb : IsAbelianScheme A`). The instance type is `IsCommMonObj P.A`, i.e. the underlying object of $P$ is a commutative monoid object. Its value is the `comm` field of the abelian-scheme proof, namely `P.isAb.comm`.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.jK`

(Begins `section Points`, which declares section variables: explicit `R : Type`, `[CommRing R]`, `[IsDomain R]`.) This abbrev uses only `R` and its commutative-ring instance (the domain hypothesis is not used, so it is not an argument). Arguments: `(R : Type) [CommRing R]`.

Type: a morphism of schemes from `Spec (CommRingCat.of (FractionRing R))` to `Spec (CommRingCat.of R)`. Value: `Spec.map` applied to `CommRingCat.ofHom` of the canonical algebra map `algebraMap R (FractionRing R)`. So $j_K : \operatorname{Spec} K \to \operatorname{Spec} R$ with $K$ the fraction field.

## D5. `ReciprocityTheory.ChartRestriction.G.Out.TK`

Abbrev with arguments `(R : Type) [CommRing R]` (again no domain instance). Type: the over-category `Over` of the scheme `Spec (CommRingCat.of R)`, i.e. an object of the over-category of $\operatorname{Spec} R$. Value: `Over.mk` of the morphism `jK R` from D4, i.e. $\operatorname{Spec} K$ regarded as an object over $\operatorname{Spec} R$.

## D6. `ReciprocityTheory.ChartRestriction.G.Out.ptK`

After `variable {R}` the ring becomes implicit. Arguments, in order: `{R : Type}`, `[CommRing R]` (no domain instance), an implicit object `B` of the over-category of $\operatorname{Spec} R$ (that is, `Over` applied to `Spec (CommRingCat.of R)`), and an explicit morphism `x` from the monoidal unit `𝟙_` of that same over-category to `B` (i.e. an $R$-point / section of $B$).

Type: a morphism of schemes from `(TK R).left` to `B.left`. Value: compose the unique map `toUnit (TK R)` (from `TK R` to the terminal/unit object) with `x`, and take `.left` of that composite in the over category. Thus it is the $K$-point obtained by restricting the $R$-point $x$ along $j_K$. (Ends `section Points`.)

## D7. `ReciprocityTheory.ChartRestriction.G.Out.DegPre`

A structure with parameters: explicit `R : Type`, then instance binders `CommRing R` and `IsDomain R` (all three binders of the structure itself; no section variables are active here). Throughout, write $S_R$ for `Spec (CommRingCat.of R)`. Fields, in order:

1. `P : PolAV` over $S_R$, i.e. of type `PolAV (Spec (CommRingCat.of R))`.
2. `rig`: a generator, of type `LB.Gen` of the line bundle obtained by `pull` of `P.L` along `eSec P.A` (dot-notation `P.L.pull`; the pullback of the cocycle line bundle `P.L` along the identity section `eSec P.A`).
3. `rig_gen : rig.IsGen` (the generator is nowhere vanishing / a genuine generator).
4. `cub`: of type `CubicalStr P.A` applied to the rigidified line bundle built with the anonymous constructor from four pieces, in order: the bundle `P.L`; the field `rig`; the proof `P.isLB`; and the field `rig_gen` (these fill the fields L, rig, isLB, rigGen of `RigLB`).
5. `sym`: a generator `LB.Gen` of the linear combination `LB.LinComb P.L` with index type given via the named argument `(K := Fin 2)`, family of maps given by the two-entry vector notation `![...]` whose entries are `(ι[P.A]).left` (the underlying scheme morphism of the inversion of the group object `P.A`) and the identity `𝟙 P.A.left`, and coefficient vector `![1, -1]`. So it trivializes $[-1]^*L\otimes L^{-1}$.
6. `sym_gen : sym.IsGen`.
7. `sym_rig`: the proposition `LB.Gen.Corr` with bundle `P.L`, four placeholder (underscore) arguments for the two map families and two coefficient families, and generators $g_1$, $g_2$; here $g_1$ is `LB.pullGen` with bundle `P.L`, two placeholders, generator `sym`, applied to the morphism `eSec P.A` (the generator `sym` pulled back along the identity section; two underscores for its map/coefficient family) and $g_2$ is `LB.oneGen P.L` (the trivial generator of the empty linear combination). It says `sym` restricts to $1$ at the origin.
8. `X : Type` (the character lattice).
9. `[addX : AddCommGroup X]` (instance-implicit field).
10. `[freeX : Module.Free ℤ X]` (instance-implicit field).
11. `[finX : Module.Finite ℤ X]` (instance-implicit field).
12. `c`: a function from `X` to morphisms in `Over (Spec (CommRingCat.of R))` from the monoidal unit `𝟙_` of that over-category to `P.A` (i.e. to $R$-points of the abelian scheme).
13. `c_add`: for all `a b` (in `X`, binder types implicit), `c (a + b)` equals `padd P.A` applied to `c a` and then `c b` (the group-law sum of points).
14. `psi`: for every `χ : X`, a generator `LB.Gen` of `LB.LinComb P.L` with index type `(K := PUnit)`, map family the constant function `fun _ => ptK (c χ)` (the $K$-point of `c χ`, D6), and coefficient family the constant function `fun _ => -1`. So $\psi(\chi)$ trivializes $x_K(\chi)^*L^{-1}$.
15. `psi_gen`: for every `χ : X`, `(psi χ).IsGen`.

## D8. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.instAddCommGroupX`

Inside `namespace DegPre` the section variables are: implicit `R : Type`, instances `CommRing R` and `IsDomain R`, and explicit `D : DegPre R`. Call these four, in this order, the *DegPre arguments*. Here all four are arguments (the domain instance is needed to form `DegPre R`). Anonymous instance, auto-named as in the heading, of type `AddCommGroup D.X`, with value the field `D.addX`.

## D9. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.instFreeIntX`

Arguments: the four DegPre arguments (see D8). Anonymous instance of type `Module.Free ℤ D.X` (the $\mathbb Z$-module structure coming from the additive group instance D8), with value `D.freeX`.

## D10. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.instFiniteIntX`

Arguments: the four DegPre arguments (see D8). Anonymous instance of type `Module.Finite ℤ D.X`, with value `D.finX`.

## D11. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.rank`

Abbrev with the four DegPre arguments (implicit R, two instances, explicit D). Type `ℕ`. Value: `Module.finrank ℤ D.X`, the rank of the lattice.

## D12. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.xK`

Abbrev with the four DegPre arguments (implicit R, two instances, explicit D) and an explicit `(χ : D.X)`. Type: morphism of schemes from `(TK R).left` to `D.P.A.left`. Value: `ptK (D.c χ)` (D6), the $K$-point attached to $\chi$.

## D13. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.rigK`

Definition with the four DegPre arguments (implicit R, two instances, explicit D); no explicit result type is written (it is inferred). Value: `LB.pullGen` with bundle `D.P.L`, two placeholder arguments, generator `D.rig`, and morphism `h`, where the two placeholders are the map and coefficient families (inferred from `D.rig`), and `h` is `(toUnit (TK R)).left`, the scheme map from $\operatorname{Spec} K$ to the base underlying the terminal arrow. So it is the rigidification generator restricted to the generic point; its type is a `Gen` of the linear combination of `P.L` with the single map `h ≫ eSec D.P.A` and coefficient $1$.

## D14. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.tau`

Definition with the four DegPre arguments (implicit R, two instances, explicit D) and explicit `(a b : D.X)`; result type inferred. Abbreviate $M(u,v)$ for `LB.mulGen` with bundle `D.P.L`, four placeholder arguments, then `u` and `v` (the placeholders stand for the two map families and two coefficient families) and $I(u)$ for `LB.invGen D.P.L _ _ u` (two underscores). The value is
$$M\Big(M\big(M(\psi(a+b),\, I(\psi(a))),\, I(\psi(b))\big),\, I(\mathrm{rigK})\Big),$$
where $\psi(\cdot)$ is `D.psi ·` and $\mathrm{rigK}$ is `D.rigK` (D13). Nesting is exactly as displayed: innermost product of `D.psi (a + b)` with the inverse of `D.psi a`; then times inverse of `D.psi b`; then times inverse of `D.rigK`.

## D15. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.io`

Definition with the four DegPre arguments (implicit R, two instances, explicit D) and explicit `(y χ : D.X)`; result type inferred. Value: `D.tau y χ` (an alias of D14).

## D16. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.pt3`

Definition with the four DegPre arguments (implicit R, two instances, explicit D) and explicit `(a a' b : D.X)`. Type: a scheme morphism from `(TK R).left` to `(G3 D.P.A).left` (G3 is the triple monoidal product of the group object). Write $t$ for `toUnit (TK R)` and $p(z)$ for the composite `t ≫ D.c z`. Value: `.left` of `lift (p a) (lift (p a') (p b))`, i.e. the over-category map into the right-nested triple product with components $p(a)$, $p(a')$, $p(b)$, then its underlying scheme morphism.

## D17. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.PsiEven`

Definition with the four DegPre arguments (implicit R, two instances, explicit D), of type `Prop`. Value: for all `χ : D.X`, the relation `LB.Gen.Corr` with bundle `D.P.L`, four placeholder arguments, and generators $g$, $g'$ holds, where
- $g$ is `LB.mulGen` (bundle `D.P.L`, four placeholders) applied to `D.psi (-χ)` and to the generator `LB.pullGen` (bundle `D.P.L`, two placeholders) of `D.sym` evaluated at the morphism `D.xK χ` (the symmetry generator pulled back along the $K$-point $x_K(\chi)$, D12);
- $g'$ is `D.psi χ`.

## D18. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.TauBimult`

Definition with the four DegPre arguments (implicit R, two instances, explicit D), of type `Prop`. Value: for all `a`, `a'`, `b` in `D.X`, the `Gen.Corr` relation of `D.P.L` (namespace `LB`, with four underscore placeholders) holds between generators $g$ and $g'$, where:
- $g$ is `LB.mulGen` (bundle `D.P.L`, four placeholders) applied to `D.tau (a + a') b` and to a generator $\theta$; here $\theta$ is `LB.pullGen` with arguments, in order: `D.P.L`, the map family `thφ` applied to the group object `D.P.A` and to the three projections `x3 D.P.A` (written explicitly, not as underscore), the coefficient family `thε`, the generator `D.cub.t` (the cubical-structure trivialization of Theta), and the map `D.pt3 a a' b` (D16);
- $g'$ is the product via `LB.mulGen D.P.L` (four underscores) of `D.tau a b` with `D.tau a' b`.

## D19. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.toOpen`

Abbrev inside `namespace DegPre`; it uses neither `D` nor the domain instance, so its arguments are `{R : Type} [CommRing R]` and an explicit `V`, an open subset (type `Opens`) of the scheme `Spec (CommRingCat.of R)`. Type: a ring homomorphism (`→+*`) from `R` to the sections `Γ` of $\operatorname{Spec} R$ over `V`. Value: the composite (`RingHom.comp`, written `f.comp g` with $f$ applied last) where
- $g$ is the `.hom` of the inverse of `Scheme.ΓSpecIso (CommRingCat.of R)` (from $R$ to global sections of $\operatorname{Spec} R$), and
- $f$ is the `.hom` of the restriction map of the structure presheaf of `Spec (CommRingCat.of R)` along `(homOfLE le_top).op` (restriction from the top open to $V$).

## D20. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.PsiIn`

Definition with the four DegPre arguments (implicit R, two instances, explicit D), then explicit `(χ : D.X)` and `(J : Ideal R)`; type `Prop`. Let $\mathcal L$ denote the linear-combination bundle `LB.LinComb` of `D.P.L` with named index argument `K := PUnit`, constant map family `fun _ => D.xK χ` and constant coefficient `fun _ => -1`. Value: for every function `j` from `PUnit` to the chart index type `ι` of `D.P.L`, and every open `V` (type `Opens`) of the scheme `Spec (CommRingCat.of R)`, if
1. `IsAffineOpen V`, and
2. `V` is contained in the preimage (`⁻¹ᵁ`) under the scheme map `(D.c χ).left` of the chart `U` of `D.P.L` at index `j` evaluated at `PUnit.unit`,

then for every `h` witnessing that the preimage of `V` under `jK R` is `≤` the chart `𝓛.U j` (this `h` is a ∀-bound proof binder), there exists `r` with membership `r ∈ J.map (toOpen V)` (the extension of $J$ along D19) such that two sections agree: the left side is the ring map `.hom` of the component `app V` of `jK R`, applied to `r` (pull $r$ back along $j_K$ to the preimage open); the right side is the structure-presheaf restriction of the scheme `(TK R).left` along the opposite of `homOfLE h`, taken `.hom`, applied to the value (`.val`) of the unit `s j` of the generator `D.psi χ`, i.e. the underlying section of the unit `(D.psi χ).s j`. In words: on each affine chart, the generic-fibre trivialization $\psi(\chi)$ is the image of an element of the extended ideal $J\,\Gamma(V)$.

## D21. `ReciprocityTheory.ChartRestriction.G.Out.DegData`

A structure (not using `extends`) with parameters, in this order: an explicit `(R : Type)`, instance arguments `[CommRing R]` and `[IsDomain R]`, and an explicit ideal `(I : Ideal R)`. It lives in `Type 1` (it contains a `DegPre R`). Its fields, in order:

1. `toPre : DegPre R` — the underlying degeneration pre-datum (an ordinary field named `toPre`).
2. `psi_even` : the proposition `DegPre.PsiEven` applied to `toPre` (written with dot notation on `toPre`).
3. `tau_bimult` : the proposition `DegPre.TauBimult` applied to `toPre`.
4. `psi_pos` : for every character $\chi$ of type `toPre.X` (the lattice field of `toPre`), if $\chi \neq 0$ then `DegPre.PsiIn` holds for `toPre`, $\chi$ and the ideal $I$ (i.e. `toPre.PsiIn χ I`).
5. `psi_tendsto` : for every natural number $n$, the set of those $\chi$ in `toPre.X` for which `toPre.PsiIn χ (I ^ n)` fails (a set-builder `{χ | ¬ ...}` of type `Set toPre.X`) is `Set.Finite`.

## D22. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.powGen`

Context: inside `namespace GeneratorPullback` there are section variables, in this order: implicit schemes $X$, $Y$, $Y'$ (all in `Scheme.{0}`), an explicit line-bundle datum `(L : LB X)`, implicit types `{K K₁ K₂ K₃ : Type}`, and instance arguments `[Fintype K]`, `[Fintype K₁]`, `[Fintype K₂]`, `[Fintype K₃]`.

`powGen` uses only $X$, $Y$, $L$, $K$ and `[Fintype K]`, so its full argument list is: implicit schemes $X$, $Y$ (universe 0); explicit `L : LB X`; implicit `K : Type`; instance `Fintype K`; then its own explicit arguments: a family $\varphi$ of morphisms $Y \to X$ indexed by $K$; exponents $\varepsilon : K \to \mathbb Z$; a generator $t$ of the line bundle $\mathrm{LinComb}(L,\varphi,\varepsilon)$ (type `LB.Gen` of `LB.LinComb` applied to L, φ, ε); and a natural number $n$.

Result type: a generator of the linear combination with the same maps $\varphi$ but with exponents multiplied by $n$, namely a generator (`LB.Gen`) of $\mathrm{LinComb}(L,\varphi,\varepsilon')$ where $\varepsilon'$ is the lambda sending $k$ to the product of the integer cast of $n$ with $\varepsilon_k$ (written with the cast on the left: $(n:\mathbb Z)\cdot\varepsilon_k$).

Value (structure-instance syntax `where`): the single field `s` is the function sending a chart index $j$ to the $n$-th power (in the unit group) of `t.s j`, i.e. $s_j = (t.s\ j)^n$. (This typechecks because the charts of a `LinComb` depend only on $\varphi$, not on the exponents.)

## D23. `ReciprocityTheory.ChartRestriction.G.Out.GeneratorPullback.SecRel`

A `def` returning `Prop`. It uses the section variables $X, Y, Y', L, K_1, K_2, K_3$ and the three instances `[Fintype K₁]`, `[Fintype K₂]`, `[Fintype K₃]` (not $K$). Full argument list in order: implicit schemes $X$, $Y$, $Y'$ (universe 0), explicit `L : LB X`, implicit types $K_1, K_2, K_3$, `[Fintype K₁]`, `[Fintype K₂]`, `[Fintype K₃]`, then the own explicit arguments:

- `φ₁` (a $K_1$-indexed family of morphisms $Y' \to X$), `ε₁` ($K_1 \to \mathbb Z$), and `s₁`, a section (`LB.Sec`) of $\mathrm{LinComb}(L,\varphi_1,\varepsilon_1)$ over $Y'$;
- `φ₂` (a $K_2$-indexed family of morphisms $Y \to X$), `ε₂` ($K_2 \to \mathbb Z$), and `s₂`, a section of $\mathrm{LinComb}(L,\varphi_2,\varepsilon_2)$ over $Y$;
- a morphism `h` from $Y'$ to $Y$;
- `φ₃` (a $K_3$-indexed family of morphisms $Y' \to X$), `ε₃` ($K_3 \to \mathbb Z$), and `u`, a generator (`LB.Gen`) of $\mathrm{LinComb}(L,\varphi_3,\varepsilon_3)$.

Statement. Write $\psi_2$ for the family `fun k => h ≫ φ₂ k` (maps $Y' \to X$). For all chart-index functions `j₁ : K₁ → L.ι`, `j₂ : K₂ → L.ι`, `j₃ : K₃ → L.ι`: if the coherence condition `LB.Coh L` holds for the combined family `Sum.elim φ₁ (Sum.elim ψ₂ φ₃)` (indexed by $K_1 \oplus (K_2 \oplus K_3)$) with the combined index function built the same way from $j_1$, $j_2$, $j_3$, then an equation of sections of `Y'.presheaf` holds on the open
$$W := \mathrm{wchart}(L,\varphi_1,j_1) \sqcap \mathrm{wchart}(L,\psi_2,j_2) \sqcap \mathrm{wchart}(L,\varphi_3,j_3)$$
(left-associated infimum; `LB.wchart L φ j` is the chart open of a family). Every restriction below is written as `(Y'.presheaf.map (homOfLE p).op).hom` for an inclusion proof $p$ (with a type ascription giving the inclusion):

- LHS: restrict `s₁.f j₁` from `LB.wchart L φ₁ j₁` to $W$, with $p$ = `inf_le_left.trans inf_le_left`.
- RHS is a product of two factors:
  (a) first push `s₂.f j₂` (a section of $Y$ over `LB.wchart L φ₂ j₂`) along $h$ using the ring map underlying `h.app` at the open $\mathrm{wchart}(L,\varphi_2,j_2)$, landing over the preimage `h ⁻¹ᵁ LB.wchart L φ₂ j₂`; then restrict to $W$ with the inclusion $p$ obtained as `(inf_le_left.trans inf_le_right).trans q`, where $q$ proves `wchart L ψ₂ j₂ ≤ h ⁻¹ᵁ wchart L φ₂ j₂` pointwise: given a point `_` and membership `hy` in the iterated intersection, apply `Set.mem_iInter.2` to the lambda which, at index $k$, returns `Set.mem_iInter.1` applied to `hy` and $k$;
  (b) restrict the underlying ring element `(u.s j₃).val` from `LB.wchart L φ₃ j₃` to $W$, with $p$ = `inf_le_right`.

So: $s_1|_W = (h^*s_2)|_W \cdot u_{j_3}|_W$ whenever the combined indices are coherent.

## D24. `ReciprocityTheory.ChartRestriction.G.Out.jFK`

Context: `section Fam` declares the variables, in order, `{R : Type}`, `[CommRing R]`, `[IsDomain R]`, `(D : DegPre R)` (line 143) and then `(F : Type)`, `[Field F]`, `[Algebra (FractionRing R) F]` (line 144). Definitions take only the section variables (including instances) that their header or body actually uses.

`jFK` is an `abbrev` (outside `namespace DegPre`, directly in `...Out`). It uses $R$ and $F$ but not $D$, and it does not need `IsDomain R`. Its arguments are `{R : Type}`, `[CommRing R]`, `(F : Type)`, `[Field F]`, `[Algebra (FractionRing R) F]`. (Since $R$ is implicit, later uses write `jFK (R := R) F`.)

Type: a morphism from `Spec (CommRingCat.of F)` to `(TK R).left` (which is `Spec` of the fraction field of $R$).
Value: `Spec.map` of `CommRingCat.ofHom` of the structure map `algebraMap (FractionRing R) F`.

## D25. `ReciprocityTheory.ChartRestriction.G.Out.TF`

An `abbrev` with the same argument list as `jFK`: `{R : Type}`, `[CommRing R]`, `(F : Type)`, `[Field F]`, `[Algebra (FractionRing R) F]`, with no `IsDomain R`.

Type: over-category of $\operatorname{Spec} R$ (as a `CommRingCat`). Value: `Over.mk` of the composite of `jFK F` (R passed by name) followed by `jK R`, i.e. $\operatorname{Spec} F$ viewed as an $R$-scheme via $\operatorname{Spec} F \to \operatorname{Spec}\operatorname{Frac}R \to \operatorname{Spec} R$.

## D26. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.BF`

From here through D35 the declarations are inside `namespace DegPre` (nested in `section Fam`). Unless stated otherwise each uses both $D$ and $F$, so the leading arguments are (in this order): `{R : Type}`, `[CommRing R]`, `[IsDomain R]`, `(D : DegPre R)`, `(F : Type)`, `[Field F]`, `[Algebra (FractionRing R) F]`. Call this the "standard prefix".

`BF` is an `abbrev` with exactly the standard prefix. Type: the over-category of $\operatorname{Spec} R$ (same type as `TK R`). Value: the monoidal tensor `⊗` (= cartesian product, via the local instance `Over.cartesianMonoidalCategory`) of the object `TF F` (with `R := R` given by name) on the left and the abelian scheme `D.P.A` on the right.

## D27. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.prB`

An `abbrev` with the standard prefix. Type: `BF D F ⟶ D.P.A`. Value: the second projection `snd _ _` of the cartesian monoidal structure.

## D28. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.trF`

A `def` with the standard prefix followed by `(mu : D.X)`. Type: an endomorphism `BF D F ⟶ BF D F`.
Value: `lift` of two components: first the projection `fst _ _`; second the group sum `padd D.P.A` of `prB D F` and the constant point `toUnit _ ≫ D.c mu` (the terminal map of `BF D F` followed by the point `D.c mu : 𝟙_ _ ⟶ D.P.A`). I.e. translation by $c(\mu)$ on the $A$-factor.

## D29. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.zF`

A `def` with the standard prefix (no further arguments). Type: a morphism from `TF F` (with R passed by name) to `BF D F`.
Value: `lift (𝟙 _) e`, where $e$ is the terminal map `toUnit _` composed with the unit `η` of `D.P.A` — the terminal map followed by the unit (identity section) of the monoid object `D.P.A`. I.e. the zero section over $T_F$.

## D30. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.famφ`

A `def` with the standard prefix followed by `(α : D.X)`. Type: functions from `Fin 4` to morphisms of schemes from the underlying scheme of `BF D F` to that of `D.P.A` (both `.left`).
Value: the vector notation `![m₀, m₁, m₂, m₃]` with (each the `.left` of a morphism in the over category):
- $m_0$ = `(prB D F).left`;
- $m_1$ = the `.left` of the sum `padd` (on `D.P.A`) of `prB D F` and the constant point $p_\alpha$, where $p_\alpha$ := `toUnit _` followed by `D.c α` (translate the projection by $c(\alpha)$);
- $m_2$ = the `.left` of $p_\alpha$ (the constant point $c(\alpha)$);
- $m_3$ = the `.left` of the terminal map followed by the unit `η` of `D.P.A` (the constant zero point).

## D31. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.famε`

A `def` that mentions no section variable, so its only argument is `(k : ℕ)` (no $R$, $D$, $F$). Type: `Fin 4 → ℤ`. Value: the four-entry vector literal (`![...]` notation) with entries: the integer cast of $k$ minus one, then $1$, then $-1$, then $1$; i.e. exponents $(k-1, 1, -1, 1)$ matching `famφ`.

## D32. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.deltaφ`

A `def` with the standard prefix followed by `(k : ℕ)` and `(α mu : D.X)` (in that order: $k$, then $\alpha$, then $\mu$). Type: same codomain as `famφ` but with domain the sum type of two copies of `Fin 4`.
Value: `Sum.elim` of two families: on the left summand, `famφ D F (α + k • mu)` (nat-scalar multiple $k\cdot\mu$); on the right summand, the lambda sending $i$ to the composite of `(trF D F mu).left` followed by the $i$-th map of `famφ D F α`, i.e. the family for $\alpha$ precomposed with the translation `trF D F mu`.

## D33. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.deltaε`

A `def` whose only argument is `(k : ℕ)` (no section variables used). Type: `Fin 4 ⊕ Fin 4 → ℤ`. Value: `Sum.elim` of `famε k` and the pointwise negation of `famε k` — the exponents of `famε k` on the left and their negatives on the right.

## D34. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.famMult`

A `def` with the standard prefix followed by `(k : ℕ)` and `(mu α : D.X)` (order: $k$, $\mu$, $\alpha$). No return type is written; it is inferred as a `LB.Gen` of a `LB.LinComb` of `D.P.L` over `Spec (CommRingCat.of F)`.

Value, built in steps (every `_` is an inferred map/exponent family argument of the generator operations):
1. $g_1$ := `GeneratorPullback.powGen` applied to `D.P.L`, two holes `_ _`, the generator `D.psi mu`, and $k$ — the $k$-th power of the generator `D.psi mu`.
2. $g_2$ := `LB.mulGen` applied to `D.P.L`, four holes, then $g_1$ and `D.tau mu α` — product with the generator `D.tau mu α`.
3. $g_3$ := `powGen` (same namespace) with `D.P.L`, two holes, `D.rigK`, and $k$ — $k$-th power of `D.rigK`.
4. $g_4$ := `LB.mulGen` with `D.P.L`, four holes, $g_2$, $g_3$.
5. Result: `LB.pullGen D.P.L _ _ g₄ (jFK (R := R) F)` — pull $g_4$ back along `jFK F` (from $\operatorname{Spec}\operatorname{Frac} R$ to $\operatorname{Spec} F$).

So informally famMult $= j_{F}^{*}\big(\psi_\mu^{k}\cdot\tau(\mu,\alpha)\cdot \mathrm{rig}_K^{k}\big)$.

## D35. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.FamFE`

A `def` returning `Prop`, with the standard prefix followed by `(k : ℕ)` and a family of sections `(s : ∀ α : D.X, S α)`, where $S\,\alpha$ is the type of sections (`LB.Sec`) of the `LB.LinComb` of `D.P.L` with maps `famφ D F α` and exponents `famε k`.

Statement: for all `mu α : D.X` (order $\mu$ then $\alpha$) and every generator `u` (`LB.Gen`) of the linear combination of `D.P.L` with maps `deltaφ D F k α mu` and exponents `deltaε k`, if `u.IsGen`, and if the correspondence relation `LB.Gen.Corr` (for `D.P.L`, with its four map/exponent arguments left as holes) holds between (i) the pullback of $u$ (via `LB.pullGen` with `D.P.L` and two holes) along `(zF D F).left`, the zero section, and (ii) `famMult D F k mu α`, then the relation `GeneratorPullback.SecRel D.P.L` holds with the following ten explicit arguments, in order:
- $\varphi_1$ = `famφ D F (α + k • mu)`, $\varepsilon_1$ = `famε k`, $s_1$ = `s (α + k • mu)`;
- $\varphi_2$ = `famφ D F α`, $\varepsilon_2$ = `famε k`, $s_2$ = `s α`;
- $h$ = `(trF D F mu).left`;
- $\varphi_3$ = `deltaφ D F k α mu`, $\varepsilon_3$ = `deltaε k`, and the generator `u`.

(This is the functional equation: $s_{\alpha+k\mu} = \mathrm{tr}_\mu^* s_\alpha \cdot u$ chartwise.)

## D36. `ReciprocityTheory.ChartRestriction.G.Out.Fam`

A structure declared in `section Fam` after `end DegPre` (so its full name is `...Out.Fam`, not in `DegPre`). Parameters: the standard prefix `{R : Type}`, `[CommRing R]`, `[IsDomain R]`, `(D : DegPre R)`, `(F : Type)`, `[Field F]`, `[Algebra (FractionRing R) F]`, followed by `(k : ℕ)`. Fields, in order:

1. `s` : for every `α : D.X`, a section (`LB.Sec`) of the `LB.LinComb` of `D.P.L` with maps `DegPre.famφ D F α` and exponents `DegPre.famε k`.
2. `fe` : the functional equation `DegPre.FamFE D F k s` for that family.

## D37. `ReciprocityTheory.ChartRestriction.G.Out.thick`

An abbrev in `section Thick`. Arguments: explicit `R : Type`, `[CommRing R]`, explicit `I : Ideal R`, explicit `e : ℕ`. Its type is morphisms from $\operatorname{Spec}(R/I^{e+1})$ to $\operatorname{Spec}R$. Both are written as `Spec` of `CommRingCat.of` of the ring, and the quotient is `R ⧸ I ^ (e + 1)`.

Value: `Spec.map` of `CommRingCat.ofHom` of the quotient map `Ideal.Quotient.mk` for the ideal $I^{e+1}$. This is the $e$-th infinitesimal thickening of $V(I)$, as a closed immersion.

## D38. `ReciprocityTheory.ChartRestriction.G.Out.thickTrans`

An abbrev. Arguments: `(R)`, `[CommRing R]`, `(I)`, explicit `e : ℕ`. Its type is morphisms from $\operatorname{Spec}(R/I^{e+1})$ to $\operatorname{Spec}(R/I^{e+2})$. The second exponent is written $e+1+1$.

Value: `Spec.map` of `CommRingCat.ofHom` of `Ideal.Quotient.factor`. The containment $I^{e+2}\le I^{e+1}$ it needs is given by `Ideal.pow_le_pow_right` applied to `Nat.le_succ (e + 1)`. The ring map is the natural surjection $R/I^{e+2}\to R/I^{e+1}$.

## D39. `ReciprocityTheory.ChartRestriction.G.Out.thickObj`

An abbrev. Arguments: `(R)`, `[CommRing R]`, `(I)`, explicit `e : ℕ`, explicit `G`, an object of `Over` $\operatorname{Spec}R$. Its type is `Over` $\operatorname{Spec}(R/I^{e+1})$. Value: the base change of `G` along `thick R I e`, i.e. the `.obj` of the functor `Over.pullback (thick R I e)` at `G`.

(The source then has an unnamed `example`, under `open scoped CategoryTheory.Obj in`. It checks that for `[GrpObj G]` the base change `thickObj R I e G` is again a group object, by `inferInstance`. It is not a target.)

## D40. `ReciprocityTheory.ChartRestriction.G.Out.thickTrans_comp`

A theorem (declared with `lemma`). Arguments: `(R)`, `[CommRing R]`, `(I)`, explicit `e : ℕ`. Statement: the composite of `thickTrans R I e` followed by `thick R I (e + 1)` equals `thick R I e`.

Proof: a single `simp only`. It unfolds `thick` and `thickTrans`, rewrites backwards with `Spec.map_comp` and `CommRingCat.ofHom_comp` to merge the composite into one `Spec.map` of a composite ring hom, and applies `Ideal.Quotient.factor_comp_mk` (factor after the quotient map is the quotient map).

## D41. `ReciprocityTheory.ChartRestriction.G.Out.thickMap`

An abbrev. Arguments: `(R)`, `[CommRing R]`, `(I)`, explicit `e : ℕ`, explicit `G : Over` $\operatorname{Spec}R$. Its type is morphisms from `(thickObj R I e G).left` to the underlying scheme of `thickObj` at level $e+1$ (same `R`, `I`, `G`).

Value: the induced map of pullbacks `pullback.map`. Its arguments, in order:
* the first cospan: `G.hom` and `thick R I e`;
* the second cospan: `G.hom` and the next thickening `thick R I (e + 1)`;
* the three component maps: `𝟙 _` on $G$, `thickTrans R I e` on the thickenings, and `𝟙 _` on $\operatorname{Spec}R$;
* the two commutativity proofs: `by simp`, and `by simp` with D40 (`thickTrans_comp`).
