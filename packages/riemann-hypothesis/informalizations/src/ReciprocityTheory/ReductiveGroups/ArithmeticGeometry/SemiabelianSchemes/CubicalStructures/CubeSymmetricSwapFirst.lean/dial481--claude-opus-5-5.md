---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/CubicalStructures/CubeSymmetricSwapFirst.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.LB", "ReciprocityTheory.ChartRestriction.G.Semi.LB.Gen", "ReciprocityTheory.ChartRestriction.G.Semi.LB.Sec", "ReciprocityTheory.ChartRestriction.G.Semi.LB.wchart", "ReciprocityTheory.ChartRestriction.G.Semi.LB.wchart_le", "ReciprocityTheory.ChartRestriction.G.Semi.LB.Coh", "ReciprocityTheory.ChartRestriction.G.Semi.LB.SameSum", "ReciprocityTheory.ChartRestriction.G.Semi.padd", "ReciprocityTheory.ChartRestriction.G.Semi.pzero", "ReciprocityTheory.ChartRestriction.G.Semi.psum", "ReciprocityTheory.ChartRestriction.G.Semi.G2", "ReciprocityTheory.ChartRestriction.G.Semi.G3", "ReciprocityTheory.ChartRestriction.G.Semi.G4", "ReciprocityTheory.ChartRestriction.G.Semi.x2", "ReciprocityTheory.ChartRestriction.G.Semi.x3", "ReciprocityTheory.ChartRestriction.G.Semi.x4", "ReciprocityTheory.ChartRestriction.G.Semi.eSec", "ReciprocityTheory.ChartRestriction.G.Semi.thK", "ReciprocityTheory.ChartRestriction.G.Semi.instFintypeThK", "ReciprocityTheory.ChartRestriction.G.Semi.thε", "ReciprocityTheory.ChartRestriction.G.Semi.faceMap"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c4fa6cbcb4786dc465fe173adfc3b2c1d25908fbeb4246d36434dfe77b12288", "reformalizer": "gpt-6.2-sol", "total": 40, "undecided": 19, "verified": 21, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file enters the namespace `ReciprocityTheory.ChartRestriction.G.Semi`, then a `noncomputable section`. It opens `CategoryTheory`, `Limits`, `AlgebraicGeometry`, `TopologicalSpace` and `Opposite`, and declares `universe u`. All schemes are `Scheme.{u}`, and the abstract index types $K$, $K'$ live in `Type u`.

The file builds a cocycle model of line bundles on schemes:
* a line bundle is a family of opens with unit-valued transition functions;
* `Gen` is a family of local generators;
* `Sec` is a section;
* `LinComb` is a tensor combination of pullbacks;
* the "cube" line bundles on a commutative group object, and cubical structures, are built from these.

`Γ(X, U)` denotes sections of the structure sheaf over $U$, `ˣ` units, `⊓`/`⊤`/`⨆` the lattice operations on opens, and `f ⁻¹ᵁ U` the preimage open.

Section variables (Lean 4 rules: definitions and structures take only the variables they use, theorems those mentioned in the statement plus instances on them; taken variables come first in `variable` order):
* In `namespace LB` (D5–D20):
    * first three implicit schemes `X`, `Y`, `Z` (each `Scheme.{u}`);
    * later (from D14 on) also explicit `(L : LB X)`, implicit `{K K' : Type u}`, `[Fintype K]` and `[Fintype K']`.
* In `section Group` (D21–D40): the file opens `MonoidalCategory`, `CartesianMonoidalCategory` and `MonObj`, and makes `Over.cartesianMonoidalCategory` a local instance. It declares implicit `{S : Scheme.{u}}`, explicit `(G : Over S)`, `[GrpObj G]` and `[IsCommMonObj G]`. No declaration of this section uses `IsCommMonObj`, so none takes it. `⊗` is the cartesian product in `Over S`; `lift`, `fst`, `snd` and `toUnit` are the cartesian-monoidal operations; `μ[G]` and `η[G]` are the multiplication and unit of $G$.

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.res`

A def. Arguments: implicit `{X : Scheme.{u}}`, implicit opens `{U V : X.Opens}`, explicit `h : V ≤ U`. Its type is the monoid homs from the units of `Γ(X, U)` to the units of `Γ(X, V)`. Value: `Units.map` of the ring hom `.hom` of the restriction map: the presheaf map of $X$ (`X.presheaf.map`) at the opposite (`.op`) of `homOfLE h`.

## D2. `ReciprocityTheory.ChartRestriction.G.Semi.pullU`

A def. Arguments: implicit `{X Y : Scheme.{u}}`, explicit `f : Y ⟶ X`, explicit `U : X.Opens`. Its type is the monoid homs from the units of `Γ(X, U)` to the units of `Γ(Y, f ⁻¹ᵁ U)`. Value: `Units.map` of `(f.app U).hom`.

## D3. `ReciprocityTheory.ChartRestriction.G.Semi.LB`

A structure with explicit parameter `(X : Scheme.{u})`. Fields:
1. `ι : Type u`.
2. `U`, a function from `ι` to `X.Opens`.
3. `g`: for all `i j`, a unit of the sections over `U i ⊓ U j`.

## D4. `ReciprocityTheory.ChartRestriction.G.Semi.LB.IsLB`

A structure in `Prop`. Arguments: implicit `{X : Scheme.{u}}`, explicit `L : LB X`. Fields:
1. `cover`: the supremum over `i` of `L.U i` is `⊤`.
2. `g_self`: for each `i`, restricting `L.g i i` along the inclusion of `L.U i` into `L.U i ⊓ L.U i` gives $1$. The inclusion is written `le_inf le_rfl le_rfl`, with a type ascription.
3. `cocycle`: for all `i j k`, write $W$ for the triple intersection of the opens at `i`, `j`, `k` (left-nested meets). The restriction (`res`) to $W$ of `L.g i j`, times the restriction to $W$ of `L.g j k`, equals the restriction to $W$ of `L.g i k`. The three inclusions are:
    * `inf_le_left` into the open for $(i,j)$;
    * `le_inf (inf_le_left.trans inf_le_right) inf_le_right` into the open for $(j,k)$;
    * `le_inf (inf_le_left.trans inf_le_left) inf_le_right` into the open for $(i,k)$.

  Each is given with a type ascription.

## D5. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Gen`

A structure in `namespace LB`. Arguments: section variable `{X}`, explicit `L : LB X`. Single field `s`: for every `i`, a unit of `Γ(X, L.U i)`.

## D6. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Gen.IsGen`

A def (`Prop`). Arguments: `{X}`, implicit `{L : LB X}`, explicit `t : Gen L`. Value: for all `i j`, two units on the open `L.U i ⊓ L.U j` are equal:
* `res` of `inf_le_left` applied to `t.s i`;
* `L.g i j` times `res` of `inf_le_right` applied to `t.s j`.

Both inclusions are written with type ascriptions.

## D7. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Sec`

A structure. Arguments: `{X}`, explicit `L : LB X`. Fields:
1. `f`: for every `i`, a section in `Γ(X, L.U i)` (not necessarily a unit).
2. `compat`: for all `i j`, applying the ring hom `.hom` of `X.presheaf.map (homOfLE inf_le_left).op` to `f i` gives the product of:
    * `L.g i j`, coerced to a section over `L.U i ⊓ L.U j`;
    * the same restriction with `inf_le_right`, applied to `f j`.

## D8. `ReciprocityTheory.ChartRestriction.G.Semi.LB.div`

A def. Arguments: `{X}`, explicit `M L : LB X`. Value: an `LB X` built with `where`:
* `ι` is the product `M.ι × L.ι`;
* `U` sends `p` to the meet of the open of `M` at `p.1` and the open of `L` at `p.2`;
* `g p q` is a product of two units on the open $W_{pq}$, the meet of the open at `p` with the open at `q` (as just defined, in that grouping):
    * `res` of `M.g p.1 q.1`, along the inclusion of $W_{pq}$ into the meet of the opens of `M` at `p.1` and `q.1`. The inclusion is `le_inf` of two proofs: `inf_le_left` composed (`.trans`) with `inf_le_left`, and `inf_le_right` composed with `inf_le_left`;
    * the inverse of `res` of `L.g p.2 q.2`, along the inclusion into the meet of the opens of `L` at `p.2` and `q.2`. The inclusion is `le_inf` of `inf_le_left` composed with `inf_le_right`, and `inf_le_right` composed with `inf_le_right`.

This is $M\otimes L^{-1}$.

## D9. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Iso`

An abbrev. Arguments: `{X}`, explicit `L M : LB X`. Value: `Gen (div M L)`, the generators of $M\otimes L^{-1}$ (note the order: `M` first).

## D10. `ReciprocityTheory.ChartRestriction.G.Semi.LB.wchart`

A def. Arguments:
* section variables `{X} {Y}`;
* explicit `L : LB X`;
* implicit `{K : Type u}` with `[Fintype K]`;
* explicit `φ : K → (Y ⟶ X)`;
* explicit `j : K → L.ι`.

Its type is `Y.Opens`. Value: the anonymous-constructor open whose carrier is the intersection `⋂ k` of the preimages under the maps `(φ k).base` of the sets of `L.U (j k)`. Openness is `isOpen_iInter_of_finite` of the preimages, each open by `isOpen.preimage` of the open of `L` at `j k`, using the continuity `(φ k).base.hom.continuous`.

## D11. `ReciprocityTheory.ChartRestriction.G.Semi.LB.wchart_le`

A theorem (declared with `lemma`). Arguments: `{X} {Y}`; explicit `L`; `{K : Type u}` with `[Fintype K]`; explicit `φ`, `j` and `k : K`. Statement: the chart `wchart L φ j` is contained in the preimage under `φ k` of the open of `L` at index `j k`. Proof: a lambda taking a point and its membership `hy`, returning `Set.mem_iInter.1` applied to `hy` and `k`.

## D12. `ReciprocityTheory.ChartRestriction.G.Semi.LB.LinComb`

A def. Arguments: `{X} {Y}`; explicit `L : LB X`; `{K : Type u}` with `[Fintype K]`; explicit `φ : K → (Y ⟶ X)` and `ε : K → ℤ`. Value: an `LB Y` with:
* `ι` the functions `K → L.ι`;
* `U` the chart map `wchart L φ`;
* transition `g j j'`: the product over `k` of the restriction (`res`) of the pullback `pullU (φ k) _` of the transition of `L` at `j k` and `j' k`, raised to the integer power `ε k`.

The restriction is along the inclusion of `wchart L φ j ⊓ wchart L φ j'` into the preimage under `φ k` of the meet of the opens of `L` at `j k` and `j' k`. That inclusion is `le_inf` of two proofs: `inf_le_left` followed (`.trans`) by `wchart_le L φ j k`, and `inf_le_right` followed by the same lemma at `j'` and `k`. It carries a type ascription.

This is $\bigotimes_k (\varphi_k^{*}L)^{\varepsilon_k}$.

## D13. `ReciprocityTheory.ChartRestriction.G.Semi.LB.pull`

An abbrev. Arguments: `{X} {Y}`, explicit `L : LB X`, explicit `f : Y ⟶ X`. Value: `LinComb L` with `(K := PUnit)`, the constant family `fun _ => f`, and the constant exponent `fun _ => 1`.

## D14. `ReciprocityTheory.ChartRestriction.G.Semi.LB.pullGen`

A def. Arguments:
* section variables `{X} {Y} {Z}`, `(L : LB X)`, `{K}` and `[Fintype K]`;
* explicit `φ : K → (Y ⟶ X)` and `ε : K → ℤ`;
* explicit `c : Gen (LinComb L φ ε)`;
* explicit `h : Z ⟶ Y`.

Its type is the generators of `LinComb L` for the family `fun k => h ≫ φ k` and exponents `ε`. Value (`where`): `s j` is `res` of `pullU h _ (c.s j)`, along the inclusion of the chart of `fun k => h ≫ φ k` at `j` into `h ⁻¹ᵁ wchart L φ j`. That inclusion is a lambda over a point and its membership proof `hy`: `Set.mem_iInter.2` of the function sending `k` to `Set.mem_iInter.1 hy k`. It carries a type ascription.

## D15. `ReciprocityTheory.ChartRestriction.G.Semi.LB.mulGen`

A def. Arguments:
* section variables `{X} {Y}`, `(L)`, `{K K'}`, `[Fintype K]` and `[Fintype K']`;
* explicit `φ` and `ε` (indexed by `K`, morphisms from `Y` to `X` and integers), then `φ'` and `ε'` (the same, indexed by `K'`);
* explicit generators `t` of `LinComb L φ ε` and `t'` of the primed combination.

Its type is the generators of `LinComb L` with `(K := K ⊕ K')`, family `Sum.elim φ φ'` and exponents `Sum.elim ε ε'`. Value: `s j` is the product of two restrictions:
* `res` of `t.s _`, along the inclusion of the chart of `Sum.elim φ φ'` at `j` into `wchart L φ (j ∘ Sum.inl)`, proved by `Set.mem_iInter` at `Sum.inl k`;
* `res` of `t'.s _`, along the inclusion into the chart of `φ'` at `j ∘ Sum.inr`, proved at `Sum.inr k`.

## D16. `ReciprocityTheory.ChartRestriction.G.Semi.LB.invGen`

A def. Arguments: `{X} {Y}`, `(L)`, `{K}`, `[Fintype K]`; explicit `φ`, `ε`, and `t : Gen (LinComb L φ ε)`. Its type is the generators of `LinComb L φ` with negated exponents `fun k => - ε k`. Value: `s j` is the inverse `(t.s j)⁻¹`.

## D17. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Coh`

A def (`Prop`). Arguments: `{X} {Y}`, `(L)`, `{K}` (the `Fintype K` instance is unused, hence not taken); explicit `φ : K → (Y ⟶ X)` and `j : K → L.ι`. Value: for all `k₁ k₂`, if `φ k₁ = φ k₂` then `j k₁ = j k₂`.

## D18. `ReciprocityTheory.ChartRestriction.G.Semi.LB.SameSum`

A def (`Prop`), declared under `open scoped Classical in`. Arguments: `{X} {Y}`, `{K K'}`, `[Fintype K]`, `[Fintype K']`. The bundle `L` is not used, so it is not taken. Then explicit `φ`, `ε`, `φ'`, `ε'` as in D15.

Value: for every morphism `ψ : Y ⟶ X`, two sums are equal:
* the sum over `k` of (`ε k` if `φ k = ψ`, else $0$);
* the sum over `k'` of (`ε' k'` if `φ' k' = ψ`, else $0$).

## D19. `ReciprocityTheory.ChartRestriction.G.Semi.LB.Gen.Corr`

A def (`Prop`). Arguments:
* `{X} {Y}`, `(L)`, `{K K'}`, `[Fintype K]`, `[Fintype K']`;
* explicit `φ`, `ε`, `φ'`, `ε'`;
* explicit generators `t` of `LinComb L φ ε` and `t'` of the combination of `L` along `φ'` with exponents `ε'`.

Value: for all `j : K → L.ι` and `j' : K' → L.ι` such that
* `Coh L φ j` and `Coh L φ' j'` hold;
* for all `k` and `k'` with `φ k = φ' k'`, `j k = j' k'`;

two units on the intersection of the charts `wchart L φ j` and `wchart L φ' j'` are equal:
* `res` of `inf_le_left` applied to `t.s j`;
* `res` of `inf_le_right` applied to `t'.s j'`.

Both inclusions have type ascriptions.

## D20. `ReciprocityTheory.ChartRestriction.G.Semi.LB.oneGen`

A def. Arguments: `{X} {Y}`, `(L)`. Its type is the generators of `LinComb L` with `(Y := Y)`, `(K := PEmpty)`, family `PEmpty.elim` and exponents `PEmpty.elim`. Value: `s` is the constant function $1$.

## D21. `ReciprocityTheory.ChartRestriction.G.Semi.padd`

A def in `section Group`. Arguments: `{S}`, `(G : Over S)`, `[GrpObj G]`; implicit `{T : Over S}`; explicit `a b : T ⟶ G`. Value: `lift a b ≫ μ[G]`, the sum of two points.

## D22. `ReciprocityTheory.ChartRestriction.G.Semi.pzero`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`, explicit `T : Over S`. Value: `toUnit T ≫ η[G]`.

## D23. `ReciprocityTheory.ChartRestriction.G.Semi.psum`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`; implicit `{T : Over S}` and `{n : ℕ}`; explicit `x : Fin n → (T ⟶ G)` and `I : Finset (Fin n)`. Value:
1. Filter `List.finRange n` by membership in `I`.
2. Fold the result from the right (`foldr`) with the function taking `k` and an accumulator `acc` to `padd G` of `x k` and `acc`.
3. Use the initial value `pzero G T`.

## D24. `ReciprocityTheory.ChartRestriction.G.Semi.G2`

An abbrev. Arguments: `{S}`, `(G)`. Value: `G ⊗ G` in `Over S`.

## D25. `ReciprocityTheory.ChartRestriction.G.Semi.G3`

An abbrev. Arguments: `{S}`, `(G)`. Value: `G ⊗ G ⊗ G`, which is right-nested: $G\otimes(G\otimes G)$.

## D26. `ReciprocityTheory.ChartRestriction.G.Semi.G4`

An abbrev. Arguments: `{S}`, `(G)`. Value: `G ⊗ G ⊗ G ⊗ G`, right-nested.

## D27. `ReciprocityTheory.ChartRestriction.G.Semi.x2`

A def. Arguments: `{S}`, `(G)` (no group instance needed). Its type is functions from `Fin 2` to morphisms `G2 G ⟶ G`. Value: the vector `![fst G G, snd G G]` of the two projections.

## D28. `ReciprocityTheory.ChartRestriction.G.Semi.x3`

A def. Arguments: `{S}`, `(G)`. Its type is functions from `Fin 3` to morphisms `G3 G ⟶ G`. Value: the vector of the three projections:
* `fst _ _`;
* `snd _ _ ≫ fst _ _`;
* `snd _ _ ≫ snd _ _`.

## D29. `ReciprocityTheory.ChartRestriction.G.Semi.x4`

A def. Arguments: `{S}`, `(G)`. Its type is functions from `Fin 4` to morphisms `G4 G ⟶ G`. Value: the vector of the four projections:
* `fst _ _`;
* `snd _ _` then `fst _ _`;
* `snd`, `snd`, then `fst`;
* `snd` three times.

The composites are written with `≫` and all arguments `_ _`.

## D30. `ReciprocityTheory.ChartRestriction.G.Semi.eSec`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`. Its type is morphisms from the underlying scheme of the monoidal unit `(𝟙_ (Over S)).left` to `G.left`. Value: `η[G].left`, the identity section.

## D31. `ReciprocityTheory.ChartRestriction.G.Semi.RigLB`

A structure. Arguments: `{S}`, `(G)`, `[GrpObj G]`. Fields:
1. `L : LB G.left`.
2. `rig`, an `LB.Gen` of the pullback of `L` (via `LB.pull`) along `eSec G`.
3. `isLB : L.IsLB`.
4. `rigGen : rig.IsGen`.

## D32. `ReciprocityTheory.ChartRestriction.G.Semi.cubeLB`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`; implicit `{T : Over S}` and `{n : ℕ}`; explicit `x : Fin n → (T ⟶ G)` and `L : LB G.left`. Its type is `LB T.left`. Value: `LB.LinComb L` with `K` the type `ULift.{u}` of finsets of `Fin n`, and:
* the family sending `I` to the `.left` of `psum G x I.down`;
* exponents sending `I` to $(-1)^{\,n - |I|}$, where $|I|$ is `I.down.card` and the subtraction is in ℕ.

## D33. `ReciprocityTheory.ChartRestriction.G.Semi.abelian₂`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`, explicit `L : LB G.left`. Its type is `LB (G2 G).left`. Value: `cubeLB G (x2 G) L`.

## D34. `ReciprocityTheory.ChartRestriction.G.Semi.Theta`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`, explicit `L`. Its type is `LB (G3 G).left`. Value: `cubeLB G (x3 G) L`.

## D35. `ReciprocityTheory.ChartRestriction.G.Semi.thK`

A def, with no section variables (only the universe `u`). Value: the `ULift.{u}` of the type of finsets of `Fin 3`.

## D36. `ReciprocityTheory.ChartRestriction.G.Semi.instFintypeThK`

An anonymous `instance` (auto-named `instFintypeThK`) of `Fintype thK`. Value: `inferInstanceAs` the `Fintype` instance of `ULift (Finset (Fin 3))`.

## D37. `ReciprocityTheory.ChartRestriction.G.Semi.thφ`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`; implicit `{T : Over S}`; explicit `x : Fin 3 → (T ⟶ G)`. Its type is functions from `thK` to morphisms `T.left ⟶ G.left`. Value: `I` is sent to `(psum G x I.down).left`.

## D38. `ReciprocityTheory.ChartRestriction.G.Semi.thε`

A def with no section variables. Its type is `thK → ℤ`. Value: `I` is sent to $(-1)^{3-|I|}$ (integer power of $-1$, exponent the natural subtraction of `I.down.card` from 3).

## D39. `ReciprocityTheory.ChartRestriction.G.Semi.faceMap`

A def. Arguments: `{S}`, `(G)`, `[GrpObj G]`, explicit `i : Fin 3`. Its type is morphisms `G2 G ⟶ G3 G`. Value: the `i`-th entry of a three-element vector `![…]`, whose entries insert the zero point in each slot. Write $p$ for `pzero G _` and $a, b$ for `x2 G 0` and `x2 G 1`:
* entry 0 is `lift` $p$ (`lift` $a$ $b$);
* entry 1 is `lift` $a$ (`lift` $p$ $b$);
* entry 2 is `lift` $a$ (`lift` $b$ $p$).

## D40. `ReciprocityTheory.ChartRestriction.G.Semi.CubicalStr`

A structure. Arguments: `{S}`, `(G)`, `[GrpObj G]`, explicit `L : RigLB G`.

Notation for the fields: for a morphism $m$ into `(G3 G).left`, let $P(m)$ be `LB.pullGen` for the bundle `L.L`, the family `thφ G (x3 G)`, the exponents `thε`, the generator `t` and the morphism $m$: the pullback of the theta generator `t` along $m$. All `Corr` statements are `LB.Gen.Corr L.L` with the four family/exponent arguments left as `_`. Write $y_i$ for `x3 G i` and $z_i$ for `x4 G i`.

Fields:
1. `t`, an `LB.Gen` of the bundle `Theta G L.L`.
2. `isGen : t.IsGen`.
3. `face`: for every `i : Fin 3`, `Corr` with the named argument `Y` set to the underlying scheme of `G2 G` holds between $P$((`faceMap G i`)`.left`) and `LB.oneGen L.L`. (The face restriction is trivial.)
4. `cubeSymmetric_swap_first`: `Corr` holds between `t` and $P$ applied to the `.left` of `lift` $y_1$ (`lift` $y_0$ $y_2$).
5. `cubeSymmetric_swap_last`: `Corr` holds between `t` and $P$ applied to the `.left` of `lift` $y_0$ (`lift` $y_2$ $y_1$).
6. `cocycle`: `Corr` holds between two `LB.mulGen L.L _ _ _ _` products.
    * The left product is of $P$(`.left` of `lift` (`padd G` $z_0$ $z_1$) (`lift` $z_2$ $z_3$)) and $P$(`.left` of `lift` $z_0$ (`lift` $z_1$ $z_3$)).
    * The right product is of $P$(`.left` of `lift` $z_0$ (`lift` (`padd G` $z_1$ $z_2$) $z_3$)) and $P$(`.left` of `lift` $z_1$ (`lift` $z_2$ $z_3$)).
