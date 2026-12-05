---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/PushInvertible.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.zeta", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.KA", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.baseKA", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum.dim", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.constPt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Moduli", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Coeff", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Moduli.XF", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.j", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.LevelActs", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.Extends", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTransition", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Dominates"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3d596c3a0cab8f44ba8fc036ddc9068c2ce0826bb5fde2e776e368c6ff24260d", "reformalizer": "gpt-6.2-sol", "total": 16, "undecided": 1, "verified": 14, "wrong": 1}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`, namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. Opened namespaces: `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi` (the context's line-bundle library, providing `LB` with fields `ι`, `U`, `g`). All schemes are in `Scheme.{0}` and all quantified types are in `Type`.

Section variables, declared at the top in this order: an implicit type $E$ with instances `Field E`, `NumberField E`, `IsCMField E`; an implicit `H : Host E`. After the structure `Coeff` (D7) two more section variables are declared: an implicit `D : Datum H` and an implicit `l : Level H`. Inside the sub-namespace `Model` (D10–D13) there are further section variables: implicit `Xo : Moduli D l`, implicit `c : Coeff l`, an implicit type $O$ with `[CommRing O]`, an implicit ring homomorphism `β : O →+* c.F`, and an **explicit** `Y : Model Xo c β`. A declaration includes exactly the section variables it mentions (together with everything those depend on), in declaration order, before its own binders.

Context notions used: `Host` (fields `rt0 : ℂ`, `d`, and the proof `sqrt_neg_disc_sq` saying that `rt0` squared is $-d$), `Datum` (fields `La`, `p`, `q`), `Level` (natural numbers `M`, `A`, the proof `A_pos` that $0 < A$, and the derived `Level.M'`), `Base l B` (a structure with fields `unit`, `ρ`, `ρ_sq`, `ζ`, `ζ_prim`), `Obj` and `ObjMap` (objects and morphisms of the moduli problem; `ObjMap` extends `SABMap`, so it has a projection `toSABMap`), `SAB` (field `G`, an object of `Over` the base with a group-object instance; field `t` in `Obj`; `eta`, `etaA` in `Obj`), `SABMap` and its abbreviation `SABMap.φ` (the underlying morphism of group schemes), `IsQProjOver`, `IsProjOver`, `IsNormalScheme`, `abLocus`, `IsGrpPullback`, `secOn`, `resG`, `Sp R` (`Spec` of `CommRingCat.of R`) and `spMap f` (the morphism `Sp R' ⟶ Sp R` induced by `f : R →+* R'`). From Mathlib: `pullback` with projections `pullback.fst`, `pullback.snd`; `IsPullback`; `IsOpenImmersion`; `IsFinite`; `Flat`; `SmoothOfRelativeDimension`; `IntermediateField.adjoin`, `IntermediateField.inclusion`; `DualNumber`, `TrivSqZeroExt.fstHom`. "$a$ then $b$" means the categorical composite $a ≫ b$; Mathlib's `≫` associates to the right.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.zeta`

Takes one explicit natural number $n$ (no section variables) and returns the complex number $\exp\bigl(2\pi i/n\bigr)$: precisely `Complex.exp` applied to ((two times `Real.pi`, times `Complex.I`) divided by $n$ cast to $\mathbb{C}$).

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.KA`

Arguments: implicit $E$ with its three instances, implicit $H$, explicit `l : Level H`. Value: the intermediate field of $\mathbb{C}$ over $\mathbb{Q}$ generated (`IntermediateField.adjoin ℚ`) by the two-element set consisting of `H.rt0` and `zeta` of `l.A` (set literal with `H.rt0` first).

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.baseKA`

Arguments: implicit $E$ with its three instances, implicit $H$, explicit `l : Level H`. Value: an element of `Base l` for the ring `KA l` (the intermediate field coerced to a type), given by the structure instance with:

* `unit` : for $n$ and a proof $hn$ of $0<n$, the unit proof `IsUnit.mk0` applied to the cast of $n$, using that the cast is nonzero (`Nat.cast_ne_zero.mpr` of the proof $n \ne 0$ obtained from $hn$ via `ne'`); this works since `KA l` is a field of characteristic zero;
* `ρ` : the element `H.rt0`, packaged as an element of `KA l` with membership proof `IntermediateField.subset_adjoin` (the remaining membership in the generating set closed by `simp`);
* `ρ_sq` : by subtype extensionality (`Subtype.ext`), reduced by `simpa` to the host field `H.sqrt_neg_disc_sq`;
* `ζ` : the element `zeta l.A`, packaged likewise with `IntermediateField.subset_adjoin` and `simp`;
* `ζ_prim` : primitivity of order `l.A`, obtained from Mathlib's fact `Complex.isPrimitiveRoot_exp` (for `l.A` and the nonvanishing `l.A_pos.ne'`) by transporting it back along the injective ring homomorphism from `KA l` to $\mathbb{C}$ (the field's `val` as a ring homomorphism, named argument `f`), using `IsPrimitiveRoot.of_map_of_injective` and `Subtype.val_injective`.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Datum.dim`

Arguments: implicit $E$ with its three instances, implicit $H$, explicit `D : Datum H`. Value: the natural number $\bigl(\lfloor [E:\mathbb{Q}]/2 \rfloor\cdot p\bigr)\cdot q$, i.e. `Module.finrank ℚ E` divided (natural division) by $2$, times `D.p`, times `D.q`, associated from the left.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.constPt`

Arguments (no section variables): implicit field $k$ (type with `[Field k]`), implicit scheme $X$, explicit morphism $x$ from `Sp` of `DualNumber k` to $X$. Value: the morphism from `Sp (DualNumber k)` to $X$ obtained by composing, right-nested, `spMap` of `algebraMap k (DualNumber k)` (from the dual-number spectrum down to `Sp k`), then `spMap` of the ring homomorphism underlying `TrivSqZeroExt.fstHom k k k` (from `Sp k` back to the dual-number spectrum), then $x$. It is the "constant" tangent vector at the closed point of $x$.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Moduli`

A `structure` with parameters: implicit $E$ with its three instances, implicit $H$, explicit `D : Datum H`, explicit `l : Level H`. Fields in order:

* `X` : a scheme;
* `s` : a morphism from `X` to `Sp (KA l)`;
* `qproj` : `IsQProjOver s`;
* `smooth` : `s` is smooth of relative dimension `D.dim` (`SmoothOfRelativeDimension`);
* `univ` : an `Obj` for $D$, $l$, the base `baseKA l`, over `s`;
* `rep` : representability on reduced schemes: for every scheme $S$ and morphism $s'$ from $S$ to `Sp (KA l)`, if $S$ is reduced (`IsReduced S`, an ordinary hypothesis), then for every `Obj` $o$ for $D$, $l$, `baseKA l` over $s'$ there is a unique morphism $f : S \to$ `X` with $f$ then `s` equal to $s'$ and the type `ObjMap o univ f` nonempty;
* `unram` : for every field $k$ (type with `[Field k]`), every morphism $x$ from the dual-number spectrum over $k$ to `X`, and every `Obj` $o$ for $D$, $l$, `baseKA l` over ($x$ then `s`): if `ObjMap o univ x` is nonempty and `ObjMap o univ (constPt x)` is nonempty, then $x$ equals `constPt x`.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Coeff`

A `structure` with parameters: implicit $E$ with its three instances, implicit $H$, explicit `l : Level H`. Fields:
* `F` : an intermediate field of $\mathbb{C}$ over $\mathbb{Q}$;
* `fin` : `F` is finite-dimensional over $\mathbb{Q}$;
* `conj` : for every ring homomorphism $\tau : E\to\mathbb{C}$ and every $a \in E$, $\tau(a)$ lies in `F`;
* `zeta_mem` : `zeta` of `l.M'` lies in `F`;
* `le` : `KA l` is contained in `F` (as intermediate fields, $\le$).

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Moduli.XF` (abbreviation)

An `abbrev`. Arguments: implicit $E$ with three instances, implicit $H$, implicit $D$, implicit $l$ (the section variables), explicit `Xo : Moduli D l`, explicit `c : Coeff l`. Value: the scheme `pullback` of `Xo.s` and of `spMap` of the ring homomorphism underlying the inclusion `IntermediateField.inclusion c.le` (from `KA l` into `c.F`). This is the base change of the moduli space to `Sp c.F`.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model`

A `structure` with parameters: implicit $E$ with three instances, implicit $H$, implicit $D$, implicit $l$, explicit `Xo : Moduli D l`, explicit `c : Coeff l`, implicit type $O$ with `[CommRing O]`, explicit ring homomorphism $\beta$ from $O$ to `c.F`. Let $\iota$ denote `spMap` of the ring homomorphism of `IntermediateField.inclusion c.le`. Fields in order:

* `X` : a scheme; `s` : a morphism from `X` to `Sp O`;
* `normal` : `IsNormalScheme X`; `proj` : `IsProjOver s`; `flat` : `Flat s`;
* `jQ` : a morphism from `Xo.XF c` to the pullback of `s` and `spMap β` (the generic fibre);
* `jQ_over` : `jQ` then the second pullback projection equals the second projection of `Xo.XF c` (both placeholders `pullback.snd _ _` with arguments inferred);
* `jQ_open` : `jQ` is an open immersion; `jQ_dense` : the range of `jQ` (as a set of points) is dense;
* `t` : an `SAB H X`;
* `oF` : an `Obj` for $D$, $l$, `baseKA l` over the morphism (first projection `pullback.fst` of `Xo.s` and $\iota$) then `Xo.s`;
* `m0` : an `ObjMap` from `oF` to `Xo.univ` over the first pullback projection (placeholders inferred);
* `m` : an `SABMap` from `oF.t` to `t` over `jQ` then the first pullback projection (of `s` and `spMap β`);
* `ab_gen` : the preimage, under the first projection of the pullback of `s` and `spMap β` (as a map of point sets, `Set.preimage`), of the set `abLocus t.G` equals the range of `jQ`.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.j`

Arguments: the section variables $E$ (with instances), $H$, $D$, $l$, `Xo`, `c`, $O$ (with `[CommRing O]`), $\beta$, all implicit, and the explicit `Y : Model Xo c β`. Value: the morphism from `Xo.XF c` to `Y.X` given by `Y.jQ` then the first pullback projection (`pullback.fst` with inferred arguments).

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.Descends`

Arguments: as for `Model.j` (all section variables implicit, `Y` explicit). Value: a proposition. Write $\iota$ for `spMap` of the inclusion `c.le` as in D9, and $Y_\eta$ for the pullback of `Y.s` and `spMap β`. It asserts the existence, in this order, of: a scheme `XK`; a morphism `sK` from `XK` to `Sp (KA l)`; an object `GK` of `Over XK`; a group-object structure on `GK` (an anonymous existential witness of `GrpObj GK`); a morphism `jK` from `Xo.X` to `XK`; a morphism `φK` from `Xo.univ.t.G.left` to `GK.left`; a morphism `e` from $Y_\eta$ to `XK`; an object `GQ` of `Over` $Y_\eta$; a group-object structure on `GQ` (anonymous); morphisms `φ₁` from `GQ.left` to `Y.t.G.left` and `φ₂` from `GQ.left` to `GK.left`; and a morphism `ψ` from `Y.oF.t.G.left` to `GQ.left`; such that all of the following hold (one conjunction, in this order):

1. `jK` is an open immersion;
2. `jK` then `sK` equals `Xo.s`;
3. `IsGrpPullback` holds for `Xo.univ.t.G`, `GK`, `jK`, `φK`;
4. the square `IsPullback` with arguments `e`, the second projection of $Y_\eta$, `sK`, and $\iota$;
5. `Y.jQ` then `e` equals the first projection of `Xo.XF c` then `jK`;
6. `IsGrpPullback` for `GQ`, `Y.t.G`, the first projection of $Y_\eta$, and `φ₁`;
7. `IsGrpPullback` for `GQ`, `GK`, `e`, and `φ₂`;
8. `ψ` then `φ₁` equals `Y.m.φ`;
9. `ψ` then `GQ.hom` equals `Y.oF.t.G.hom` then `Y.jQ`;
10. `ψ` then `φ₂` equals the morphism `φ` of `Y.m0.toSABMap`, then `φK`.

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.LevelActs`

Arguments: as for `Model.j`. Value: for every isomorphism $r$ of `Xo.XF c` with itself (categorical `≅`), every `SABMap` $\nu$ from `Y.oF.t` to itself over `r.hom`, and every two $\mathcal{O}_E$-linear endomorphisms $g_M$, $g_A$ of `D.La` (`𝓞 E` is the ring of integers): if
* `r.hom` then the second projection (to `Sp c.F`) equals the second projection,
* for all $a$, the underlying morphism (`.left`) of `Y.oF.eta` at $g_M(a)$, then `ν.φ`, equals `r.hom` then the underlying morphism of `Y.oF.eta a`,
* for all $a$, the same with `etaA` and $g_A$,

then there exist an automorphism $\rho$ of `Y.X` (`≅`) and an `SABMap` `mu` from `Y.t` to `Y.t` over `ρ.hom` such that: `ρ.hom` then `Y.s` equals `Y.s`; `Y.j` then `ρ.hom` equals `r.hom` then `Y.j`; and `Y.m.φ` then `mu.φ` equals `ν.φ` then `Y.m.φ`.

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.Extends`

Arguments: the section variables as for `Model.j` (with `Y` explicit), then explicit open $U$ of `Y.X`, then explicit $\sigma$, a morphism in `Over (Xo.XF c)` from the monoidal unit object (`𝟙_`) to `Y.oF.t.G` (a section of the generic group scheme). Value: there exists a morphism $\sigma'$ from the open subscheme $U$ (`U.toScheme`) to `Y.t.G.left` such that $\sigma'$ then `Y.t.G.hom` equals the open immersion `U.ι`, and for every morphism $j'$ from `Xo.XF c` to $U$ with $j'$ then `U.ι` equal to `Y.j`, we have $j'$ then $\sigma'$ equal to `σ.left` then `Y.m.φ`.

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PushInvertible`

Arguments (no section variables): implicit scheme $X$, explicit object $G$ of `Over X`, explicit line bundle $L$ on `G.left`. Value: for every point $x$ of $X$ there is an open $V$ of $X$ with $x\in V$ and a family $\theta$ belonging to `secOn L` on the preimage $G^{-1}V$ (preimage of $V$ under `G.hom`) such that both:

1. for every open $W$ of $X$ with a proof $hW$ of $W \le V$, every $s$ in `secOn L` on $G^{-1}W$ is a unique multiple of $\theta$: there is a unique $a\in\Gamma(X,W)$ such that for every chart index $i$ of $L$, $s_i$ equals the product of (the image of $a$ under the ring map underlying `G.hom.appLE` from $W$ to the open $G^{-1}W \sqcap L.U_i$, with inclusion proof `inf_le_left`) and (the restriction `resG` on the scheme `G.left`, along the inclusion of $G^{-1}W\sqcap L.U_i$ into $G^{-1}V\sqcap L.U_i$ given by `inf_le_inf_right` applied to a placeholder and to the monotonicity `G.hom.preimage_mono hW`, of $\theta_i$);
2. for every $y\in V$ there exist a point $g$ of `G.left` and a chart index $i$ such that `G.hom` maps $g$ to $y$ and $g$ lies in the basic open (`G.left.basicOpen`) of $\theta_i$.

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTransition`

Arguments: implicit $E$ with three instances, implicit $H$, implicit $D$, implicit $l$ (section variables); then implicit `l₂ : Level H`; implicit `Xo : Moduli D l` and `Xo₂ : Moduli D l₂`; implicit `c : Coeff l` and `c₂ : Coeff l₂`; implicit types $O$, $O_2$ with `[CommRing O]` and `[CommRing O₂]`; implicit $\beta$ from $O$ to `c.F` and $\beta_2$ from $O_2$ to `c₂.F`; explicit `Y : Model Xo c β`, explicit `Y₂ : Model Xo₂ c₂ β₂`, explicit ring homomorphism $b : O \to O_2$, explicit morphism $\pi$ from `Y₂.X` to `Y.X`.

Value: there exist a morphism $\pi'$ from `Y₂.X` to the pullback of `Y.s` and `spMap b`, an `SABMap` `mu` from `Y₂.t` to `Y.t` over $\pi$, and a morphism $r$ from `Xo₂.XF c₂` to `Xo.XF c`, such that (conjunction, in order):
1. $\pi'$ then the first projection equals $\pi$;
2. $\pi'$ then the second projection equals `Y₂.s`;
3. $\pi'$ is finite (`IsFinite`);
4. `Y₂.j` then $\pi$ equals $r$ then `Y.j`;
5. for every $a$, the underlying morphism of the power `Y₂.oF.eta a` raised to the natural number `l₂.M / l.M` (natural division; power in the group of morphisms into the group object), then `Y₂.m.φ`, then `mu.φ`, equals $r$, then the underlying morphism of `Y.oF.eta a`, then `Y.m.φ`;
6. the same statement with `etaA` in place of `eta` and exponent `l₂.A / l.A`.

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Dominates`

Arguments: implicit $E$ with three instances, implicit $H$, $D$, $l$ (section variables); implicit `Xo : Moduli D l`, implicit `c : Coeff l`; implicit types $O$, $O'$ with `[CommRing O]`, `[CommRing O']`; implicit $\beta$ from $O$ to `c.F` and $\beta'$ from $O'$ to `c.F`; explicit `Y : Model Xo c β`, explicit `Y' : Model Xo c β'`, explicit ring homomorphism $b : O\to O'$.

Write $P$ for the pullback of `Y.s` and `spMap b`. Value: there exist a morphism $f$ from $P$ to `Y'.X`, an `SAB H` $t$ over $P$, an `SABMap` $m_1$ from $t$ to `Y.t` over the first projection of $P$, and an `SABMap` $m_2$ from $t$ to `Y'.t` over $f$, such that (conjunction):
1. $f$ then `Y'.s` equals the second projection of $P$;
2. for every morphism $a$ from `Xo.XF c` to $P$ with $a$ then the first projection equal to `Y.j`, we have $a$ then $f$ equal to `Y'.j`;
3. for every scheme $T$ and morphisms $g$ from $T$ to `t.G.left`, $g_1$ from $T$ to `Y.oF.t.G.left`, $g_2$ from $T$ to `Y'.oF.t.G.left`: if $g$ then `m₁.φ` equals $g_1$ then `Y.m.φ`, and $g_1$ then the `φ` of `Y.m0.toSABMap` equals $g_2$ then the `φ` of `Y'.m0.toSABMap`, and $g_1$ then `Y.oF.t.G.hom` equals $g_2$ then `Y'.oF.t.G.hom` (three hypotheses in this order), then $g$ then `m₂.φ` equals $g_2$ then `Y'.m.φ`.
