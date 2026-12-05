---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/SabPull.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.ChartPull", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_div", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.chartPull", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_linComb", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull_g", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullPull", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullLinComb", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_hom", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.pushHom", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.preHom", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_push", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_pullback", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabPull"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7936fc7c6706d1fb2bcccdfdcea8141305956f4bcd5f19aa46b2913ce0cdcbe9", "reformalizer": "gpt-6.2-sol", "total": 14, "undecided": 1, "verified": 13, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, inside a `noncomputable section`. All targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. The file opens:
* `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj` and `NumberField`;
* `ReciprocityTheory.ChartRestriction.G.Semi`, the source of cocycle line bundles `LB`, `LB.div`, `LB.LinComb`, `LB.wchart`, `LB.pull`, `psum`, `x3`, `CubeMap`, `RigLB`, `CubicalStr`, `eSec`, `res` and `pullU`;
* scoped `CategoryTheory.Obj`.

Notation:
* `η[G]` and `μ[G]` are the unit and multiplication of a monoid object;
* morphisms into a group object form a group;
* `y ∈ U` for a point $y$ of a scheme and an open $U$.

An `LB X` has an index type `ι`, opens `U i` and unit transition sections `g i j` over `U i ⊓ U j`.

Context used from the same namespace:
* `gm f y U`, a monoid hom from the units of `Γ(X, U)` to the units of the stalk of $Y$ at $y$. It pulls back along `f : Y ⟶ X` and takes the germ at $y$ when $f(y)\in U$, and is $1$ otherwise.
* Lemmas `gm_res`, `gm_pull`, `mem_pull`, `pt_eq` and `unit_ext`.
* `LBIso L M`, the proposition that there is a generating cocycle isomorphism `w : LB.Iso L M` with `w.IsGen`.
* `IsGrpPullback G' G f φ`: $\varphi$ is a pullback square over $f$ that is compatible with multiplication of points.
* `pushPt w x`: given `w : φ ≫ G.hom = G'.hom ≫ f`, the point `x : T ⟶ G'` pushed to an `Over S` point of $G$ (`Over.homMk` of `x.left ≫ φ`).
* `SAB H S` (semi-abelian schemes with $\mathcal O_E$-action and cubical line bundle), `SABMap t' t f` and its `abbrev` `SABMap.φ` (the underlying map).
* `Host E`, `OAct.pullback`, `IsSemiAbelian.pullback`, and `Out.CubePullSt` (the statement that cubical structures pull back along `CubeMap`s).

Section variables:
* `section Chart`: four implicit schemes (in universe 0, `Scheme.{0}`), named in order `X`, `X'`, `Y`, `Y'`.
* `section Grp`, in this order:
    * two implicit schemes `S` and `S'` (universe 0);
    * implicit `{G : Over S}` and `{G' : Over S'}`;
    * instances `[GrpObj G]`, `[IsCommMonObj G]`, `[GrpObj G']`, `[IsCommMonObj G']`;
    * implicit `f`, a morphism from `S'` to `S`, and implicit `φ`, a morphism between the underlying schemes `G'.left` and `G.left`.
* At top level, after `end Grp`: `{E : Type}` with `[Field E]`, `[NumberField E]`, `[IsCMField E]`, then `{H : Host E}`.

Inclusion follows the Lean 4 rules:
* a theorem takes the variables its statement mentions, plus every instance whose variables are all taken;
* a definition takes only the variables it uses.

Variables come first, in `variable` order. Some declarations are prefixed by `omit … in`.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ChartPull`

A structure. Section variables: implicit `Y` then `Y'`. Explicit parameters: `A' : LB Y'`, `A : LB Y` and `h : Y' ⟶ Y`. It is a chart-level description of "$A'$ is the pullback of $A$ along $h$". Fields:
1. `idx`, a function from the index type of $A'$ to that of $A$.
2. `le`: for every `i`, the open `A'.U i` lies in the preimage `h ⁻¹ᵁ` of the open of $A$ at `idx i`.
3. `g`: for every point `y` of $Y'$ and indices `i` and `j` with $y$ in both `A'.U i` and `A'.U j`, two germs agree:
    * `gm` along the identity `𝟙 Y'` at $y$, on the intersection of the two opens of $A'$, of the transition `A'.g i j`;
    * `gm` along `h` at $y$, on the intersection of the opens of $A$ at `idx i` and `idx j`, of the transition of $A$ at those indices.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_div`

A theorem. Arguments:
* section variable `{Y}`;
* implicit `{Z : Scheme.{0}}`;
* explicit line bundles `A B : LB Y`;
* explicit `r : Z ⟶ Y`;
* explicit point `z` of $Z$;
* explicit `p q`, pairs in `B.ι × A.ι`;
* explicit `hm`: `r z` lies in the open $W$, defined as the infimum of two opens of the quotient bundle: the one at `p` (the open of `B` at `p.1` meet the open of `A` at `p.2`) and the one at `q` (likewise), grouped exactly so.

Statement: `gm r z W` applied to the transition of the quotient bundle `LB.div B A` at `p` and `q` equals a product of two germs, with the opens left as `_`:
* `gm r z _` of `B.g p.1 q.1`;
* the inverse of `gm r z _` of `A.g p.2 q.2`.

Proof (a term): `map_mul`, then `congrArg₂` of multiplication with `gm_res r z _ hm _` on the left. On the right, `map_inv` followed by `congrArg` of inversion with `gm_res` again.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.chartPull`

A theorem. Arguments:
* section variables `{Y}` then `{Y'}`;
* implicit `{A' B' : LB Y'}`, `{A B : LB Y}` and `{h : Y' ⟶ Y}`;
* explicit `a : ChartPull A' A h` and `b : ChartPull B' B h`;
* explicit `H : LBIso A B`.

Statement: `LBIso A' B'`. Isomorphic bundles have isomorphic chart-pullbacks.

Proof:
1. Destructure `H` into `w` and `hw`.
2. Show that each open of the quotient index pair $p$ (the opens of $B'$ and $A'$) maps into the preimage under `h` of the matching opens of $B$ and $A$ at `b.idx p.1` and `a.idx p.2`.
3. Define the new generator on $p$ by `res` of `pullU h _` applied to the component of `w` (field `s`) at the pair of indices given by `b.idx` of the first and `a.idx` of the second coordinate of $p$.
4. Prove the generator property with `unit_ext` pointwise. Compare germs using `gm_res`, `gm_pull`, `gm_div` (for both bundle pairs) and `map_mul`. Finish by rewriting with the compatibility fields `a.g` and `b.g`.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_linComb`

A theorem. Arguments:
* section variables `{X}` then `{Y}`;
* implicit `{Z : Scheme.{0}}`;
* explicit `L : LB X`;
* implicit `{K : Type}` with `[Fintype K]`;
* explicit `φ : K → (Y ⟶ X)` and `ε : K → ℤ`;
* explicit `r : Z ⟶ Y` and a point `z` of $Z$;
* explicit `j j' : K → L.ι`;
* explicit `hj` (`r z` lies in the chart `LB.wchart L φ j`) and `hj'` (the same for `j'`).

Statement: `gm r z`, on the intersection of the two charts, applied to the transition (field `g`, at `j` and `j'`) of the bundle `LB.LinComb L φ ε`, equals the finite product over `k` of
* `gm` along the composite `r ≫ φ k` at `z`, on the meet of the opens of `L` at `j k` and at `j' k`, of the transition of `L` at those two indices,
* raised to the integer power `ε k`.

Proof: `map_prod`, then `Finset.prod_congr` with `map_zpow` reducing to one factor. That factor follows from `gm_res` (membership in the intersection) and `gm_pull` (with membership from `Set.mem_iInter`).

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pull_g`

A theorem. Arguments:
* section variables `{X}` then `{X'}`;
* implicit `{Z : Scheme.{0}}`;
* explicit `L : LB X`, `F : X' ⟶ X` and `r : Z ⟶ X'`;
* explicit point `z` of $Z$;
* explicit `J J' : PUnit → L.ι`;
* explicit `hj` and `hj'`: `r z` lies in `(L.pull F).U J`, respectively in `(L.pull F).U J'`.

Statement: `gm r z` on the intersection of those two opens, applied to the transition of the pulled-back bundle `L.pull F` (its field `g`) at `J` and `J'`, equals `gm` along `r ≫ F` at `z` (open `_`) of the transition of `L` at the indices `J PUnit.unit` and `J' PUnit.unit`.

Proof: `gm_linComb` with the constant family `F` over `PUnit` and exponent $1$, followed by rewriting with `Fintype.prod_unique` and `zpow_one`.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullPull`

A def. Arguments: section variables `{X}` then `{X'}`; explicit `L : LB X`; explicit `F h : X' ⟶ X`; explicit `e : h = F`. Its type is `ChartPull (L.pull F) L h`. Fields (`where` syntax):
* `idx J` is `J PUnit.unit`;
* `le`: by `subst e` and `mem_pull.1`;
* `g`: by `subst e`, then the lemma `gm_pull_g` for `L` and `h` with `r` the identity `𝟙 _` (and the point and index hypotheses), and `Category.id_comp` to simplify the composite with the identity.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullLinComb`

A def. Arguments:
* section variables `{X} {X'} {Y} {Y'}`, in that order;
* explicit `L : LB X` and `F : X' ⟶ X`;
* implicit `{K : Type}` with `[Fintype K]`;
* explicit `φ'` (a `K`-family of morphisms from `Y'` to `X'`), explicit `φ` (a `K`-family of morphisms from `Y` to `X`) and explicit exponents `ε : K → ℤ`;
* explicit `h : Y' ⟶ Y`;
* explicit `hc`: for all `k`, the composite of `φ' k` then `F` equals the composite of `h` then `φ k`.

Its type is the `ChartPull` whose source is the `LB.LinComb` of the pullback `L.pull F` along `φ'` with exponents `ε`, whose target is `LB.LinComb L φ ε`, over `h`.

Body: first a `have le`. For every `j : K → PUnit → L.ι`, the chart `LB.wchart` of the bundle `L.pull F` along `φ'` at `j` lies in the preimage under `h` of the chart `LB.wchart L φ` at `fun k => j k PUnit.unit`. This is proved pointwise via `Set.mem_iInter`, `mem_pull` and `pt_eq hc`. Then the structure:
* `idx` is `fun j k => j k PUnit.unit`;
* `le` is `le`;
* `g` is proved by `gm_linComb` for the pulled-back bundle (with `r = 𝟙 Y'`), then `Finset.prod_congr`, then `gm_linComb` for `L` along `h` (symmetrized). Each factor uses `gm_pull_g` and the rewrites `Category.id_comp` and `hc`.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_hom`

A theorem in `section Grp`. Arguments:
* section variables `{S S'} {G} {G'}`, then `[GrpObj G]`, `[IsCommMonObj G]`, `[GrpObj G']`, `[IsCommMonObj G']`;
* implicit `{T : Over S}` and `{T' : Over S'}`;
* explicit `ρ`, a monoid hom from the point group `T' ⟶ G'` to `T ⟶ G`;
* implicit `{n : ℕ}`;
* explicit `x`, a `Fin n`-family of points of `G'` with source `T'`;
* explicit `I : Finset (Fin n)`.

Statement: `ρ (psum G' x I)` equals `psum G` of the family `fun i => ρ (x i)` over the same `I`.

Proof: `unfold psum`, then induction on the list obtained by filtering `List.finRange n` by membership in `I`. The `nil` case is `map_one ρ`; the `cons` case is `map_mul` followed by `congrArg` with the induction hypothesis.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pushHom`

A def, preceded by an `omit … in` that drops both commutativity instances (`IsCommMonObj` of `G` and of `G'`). Arguments:
* section variables `{S S'} {G} {G'} [GrpObj G] [GrpObj G'] {f} {φ}`;
* explicit `h : IsGrpPullback G' G f φ`;
* explicit `T : Over S'`.

Its type is the monoid homs from the points `T ⟶ G'` to the points of `G` with source the object `Over.mk` of the composite of `T.hom` and `f`. Value: `MonoidHom.mk'` with:
* the function `pushPt h.1.w`;
* multiplicativity: for `x` and `y`, `Over.OverMorphism.ext` applied to the symmetric (`.symm`) of `h.2 T x y _ _ rfl rfl`.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.preHom`

A def, preceded by `omit [IsCommMonObj G] in`. Arguments: section variables `{S} {G} [GrpObj G]`; implicit `{T T' : Over S}`; explicit `U : T' ⟶ T`. Its type is the monoid homs from `T ⟶ G` to `T' ⟶ G`. Value: `MonoidHom.mk'` of precomposition `(U ≫ ·)`, with multiplicativity `MonObj.comp_mul U x y`.

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.psum_push`

A theorem. Arguments:
* all section variables of `section Grp` in order: `{S S'} {G} {G'}`, the four instances, `{f} {φ}`;
* explicit `h : IsGrpPullback G' G f φ`;
* implicit `{T' : Over S'}`, `{T : Over S}` and `{n : ℕ}`;
* explicit families `x'` (indexed by `Fin n`, points of `G'` with source `T'`) and `x` (points of `G` with source `T`);
* explicit `U`, a morphism to `T` from the object `Over.mk` of the composite of `T'.hom` with `f`;
* explicit `hx`: for every `i`, pushing `x' i` along `pushPt h.1.w` gives `U ≫ x i`;
* explicit `I : Finset (Fin n)`.

Statement: the `.left` of `psum G' x' I`, followed by `φ`, equals `U.left` followed by the `.left` of `psum G x I`.

Proof: first show that `pushPt h.1.w` of `psum G' x' I` equals `U ≫ psum G x I`. This chains three steps:
1. `psum_hom` for `pushHom h T'`;
2. `congrArg` with `funext hx`;
3. `psum_hom` for `preHom U`, reversed.

Then apply `congrArg` of `.left`.

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.cubeMapOf`

A def. Arguments: all section variables of `section Grp` in order (`{S S'} {G} {G'}`, then the four instance variables, then `{f} {φ}`), then explicit `h : IsGrpPullback G' G f φ`. Its type is `CubeMap G' G`, with fields:
* `F := φ`.
* `F3`: the `.left` of the nested `lift` of three points. Its components are `pushPt h.1.w` applied to `x3 G' 0`, `x3 G' 1` and `x3 G' 2`, nested as `lift a (lift b c)`.
* `e := f`.
* `e_comm`, proved as follows. Take `congrArg .left` of `map_one` for `pushHom h (𝟙_ (Over S'))`. Rewrite the unit point $1$ as `η[G']`, using `Hom.one_def` and `simp`. Then use `show` to reduce to the `.left` of `toUnit _` followed by `η[G]` and finish by `simp [eSec]`.
* `psum_comm I`: `psum_push h _ _ _` with `fin_cases i <;> simp [x3]` for the pointwise hypothesis, applied to `I`.

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_pullback`

A theorem, preceded by `omit [IsCommMonObj G] in`. Its own binders `G` and `f` shadow the section ones, so the only section variables it takes are `{S S'}`. Arguments: `{S S'}`, explicit `G : Over S`, `[GrpObj G]`, explicit `f : S' ⟶ S`.

Statement: `IsGrpPullback` holds for
* the base change `(Over.pullback f).obj G`;
* `G`;
* `f`;
* the first projection `pullback.fst G.hom f`.

Proof:
1. Prove naturality of `pullback.fst` (via `pullback.lift_fst`).
2. Supply `IsPullback.of_hasPullback` for the square.
3. For the multiplicativity part, given `x y` and `x₀ y₀`, build `z`: the `lift x y` followed by the lax-monoidal structure map `Functor.LaxMonoidal.μ` of `Over.pullback f` at `(G, G)`. Check its projections with `simp`.
4. Show that the `lift` of `x₀ y₀` factors through `z` (via `pullback.hom_ext` and the two projections).
5. Write `x * y` as `z` composed with the pullback of `μ[G]`, using `Hom.mul_def` and `Functor.obj.μ_def`.
6. Rewrite and close with `rfl`.

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.sabPull`

A theorem (top level, after `end Grp`). Arguments:
* section variables `{E : Type}`, `[Field E]`, `[NumberField E]`, `[IsCMField E]`, `{H : Host E}`;
* explicit `hC : Out.CubePullSt`;
* implicit schemes `S` and `S'`;
* explicit `f : S' ⟶ S`;
* explicit `t : SAB H S`.

Statement: there exist, in order:
* `PP'`, a `RigLB` on the base change of `t.G` along `f` (`Over.pullback f` applied to `t.G` via `.obj`);
* `cub`, a `CubicalStr` (group argument `_`) for `PP'`;
* `sym : PP'.IsSymmetric`;
* `adj` and `prim`, whose types are left as `_` and inferred from the next item;
* `m`, a `SABMap` from the SAB built by the anonymous constructor to `t`, over `f`;

such that the underlying map `m.φ` equals the first projection `pullback.fst` of `t.G.hom` and `f`.

The anonymous constructor builds the SAB from:
* the base change of `t.G` along `f`;
* `IsSemiAbelian.pullback f t.G t.semi`;
* `OAct.pullback f t.G t.act`;
* `PP'`, `cub`, `sym`, `adj` and `prim`.

Proof:
1. Set `h := isGrpPullback_pullback t.G f`.
2. Obtain `hL`, `hr`, `c'`, `hc'` and `hs` from `hC`, applied to `S`, `S'`, `t.G`, a placeholder `_`, then `cubeMapOf h`, and the line bundle `t.PP` with its cubical structure `t.cub`.
3. Prove that the pulled-back action commutes with the projection (`pullback.lift_fst`), and that `pushPt` commutes with the actions.
4. Provide the witnesses:
    * `PP'` is `CubeMap.rigLB` of `cubeMapOf h`, applied to `t.PP`, `hL` and `hr`;
    * `cub` is `c'`;
    * `sym` is `hs t.sym`;
    * the adjoint isomorphisms come from `LBIso.chartPull` with `chartPullLinComb` on both sides and `t.adj a`. The $2\times$ case analysis uses `fin_cases` and `simp`;
    * `prim` comes from `LBIso.chartPull` with `chartPullPull` and `chartPullLinComb`, applied to `t.prim`;
    * `m` is the anonymous constructor with `cubeMapOf h`, then `h`, `rfl`, the action compatibility, and `hc'`;
    * the final equation is `rfl`.
