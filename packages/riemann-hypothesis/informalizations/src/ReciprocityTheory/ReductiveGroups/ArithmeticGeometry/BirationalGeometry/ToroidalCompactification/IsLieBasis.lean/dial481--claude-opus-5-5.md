---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsLieBasis.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsR", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsScaleR", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTangent", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieComb", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieBasis", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.constFn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyIn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyPB", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.valAt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.valAt'", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsFn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsRig", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsDiff", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsAH", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.thetaChar", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyFormula"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "982fa8dfe2c0cf54f64db99965c98fc676965a486bd2831a277f18faf55e507d", "reformalizer": "gpt-6.2-sol", "total": 17, "undecided": 0, "verified": 17, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`. Everything lives in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. The file opens
* `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj` and `MeasureTheory`;
* `ReciprocityTheory.ChartRestriction.G.Semi`, the source of `LB`, `LB.Gen`, `LB.Sec`, `LB.Iso`, `LB.pull`, `LB.linCombIso`, `LB.Gen.Maps`, `eSec` and `rigPullOf`.

Thanks to these opens, `η[G]` is the unit morphism of a group object $G$, and morphisms into a group object form a group, so they can be multiplied and compared with $1$.

From the same namespace (context) we use:
* `Sp R`, the scheme $\operatorname{Spec} R$ for a commutative ring $R$ in `Type`;
* `spMap f : Sp R' ⟶ Sp R` for a ring map $f : R \to R'$;
* `resG`, restriction of sections along an inclusion of opens;
* `IsGrpPullback`.

From `ReciprocityTheory.ChartRestriction.G.Out` we use `PolAV S`, a polarized abelian scheme over $S$. Its fields include an object `A` of `Over S` with a group-object instance, a relative dimension `g`, and a line bundle `L : LB A.left`. We also use `Out.nonzeroLocus`, the open where a section of a line bundle is nonzero.

An `LB X` is given by cocycle data: an index type `ι`, opens `U i`, and unit transition functions `g i j`. A section `s : L.Sec` has local components `s.f i`. A generator `t : L.Gen` has unit components `t.s i`.

`DualNumber R` is $R[\varepsilon]/(\varepsilon^2)$ (Mathlib's `TrivSqZeroExt R R`).

Variables:
* Section `Lie` (D1–D5) has implicit `{R : Type}` with `[CommRing R]`.
* Section `Complex` (D9–D16) has implicit `{X : Scheme.{0}}`.
* Inside `namespace HolUnif` (D12–D15) the variables are implicit `{A : Over (Sp ℂ)}`, `[GrpObj A]`, implicit `{L : LB A.left}`, implicit `{g : ℕ}`, and the explicit `(u : HolUnif A L g)`.

A declaration takes only the variables it mentions (an instance comes along with its type), in that order, and before its own binders. A binder of the declaration with the same name shadows the section variable.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsR`

An `abbrev` with its own explicit binders `(R : Type)` and `[CommRing R]`. These shadow the section variable, so no section variables are used. Its type is `Over (Sp R)`. Value: `Over.mk` of the morphism `spMap` applied to `algebraMap R (DualNumber R)`. This is $\operatorname{Spec} R[\varepsilon]$ viewed as an object over $\operatorname{Spec} R$ via the structure map.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.epsScaleR`

A def. Arguments: the section variables implicit $R$ and `[CommRing R]`, then explicit `c : R`. Its type is ring homomorphisms from `DualNumber R` to itself. Value: start from the $R$-linear map $c$ times the identity (`c •` applied to `LinearMap.id` on $R$ as an $R$-module). Take Mathlib's `TrivSqZeroExt.map` of it, which is an algebra map on the trivial square-zero extension acting on the second coordinate. Finally take `.toRingHom`. So it sends $a + b\varepsilon$ to $a + cb\,\varepsilon$.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTangent`

A def. Arguments:
* the section variables implicit $R$ and `[CommRing R]`;
* implicit `G : Over (Sp R)` with `[GrpObj G]`;
* explicit `v`, a morphism from `epsR R` to `G` in `Over (Sp R)`.

Value: the proposition that the composite of the following two morphisms equals the underlying morphism `η[G].left` of the unit of $G$:
* first, `spMap` of the ring map `(TrivSqZeroExt.fstHom R R R).toRingHom` (the projection $R[\varepsilon]\to R$, $\varepsilon\mapsto0$);
* then `v.left`.

The composite is written with `≫`. So $v$ restricts to the identity section at $\varepsilon = 0$; it is a tangent vector at the origin.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieComb`

A def. Arguments:
* implicit $R$ and `[CommRing R]` (section);
* implicit `G : Over (Sp R)`, `[GrpObj G]`;
* implicit `n : ℕ`;
* explicit coefficient vector `c : Fin n → R`;
* explicit family `v`, indexed by `Fin n`, of morphisms from `epsR R` to `G`;
* explicit `w : epsR R ⟶ G`.

Value: there exists a family `u`, indexed by `Fin n`, of morphisms from `epsR R` to `G`, such that
* for every $i$, `(u i).left` equals the composite of `spMap (epsScaleR (c i))` followed by `(v i).left`, i.e. $u_i$ is $v_i$ rescaled by $c_i$;
* $w$ is the product, in the group of morphisms into $G$, of the list `List.ofFn u` (via `.prod`).

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsLieBasis`

A def. Arguments: implicit $R$, `[CommRing R]`, implicit `G : Over (Sp R)` with `[GrpObj G]`, implicit `n`, explicit `v` (a `Fin n`-indexed family of morphisms from `epsR R` to `G`). Value: the conjunction of
* every `v i` is `IsTangent`;
* for every `w` with `IsTangent w` there exists a unique (`∃!`) coefficient vector `c : Fin n → R` with `IsLieComb c v w`.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.constFn`

A def outside any section. Arguments:
* implicit `{R : Type}` with `[CommRing R]`;
* implicit `{X : Scheme.{0}}`;
* explicit `f : X ⟶ Sp R`;
* explicit `U : X.Opens`;
* explicit `a : R`.

Its type is `Γ(X, U)`. Value:
1. Take $a$ and push it through the inverse of `Scheme.ΓSpecIso (CommRingCat.of R)`, applied with `.inv.hom`. This gives a global section of `Sp R`.
2. Apply the ring map `(f.appLE ⊤ U _).hom` to the result.

In step 2, the proof that $U$ lies in the preimage of the top open is the function `fun _ _ => trivial`. So the result is the constant function $a$ pulled back to $U$.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyIn`

A structure with explicit parameters `(R : Type)` and `[CommRing R]`. Its fields, in order:
1. `P : Out.PolAV (Sp R)`, a polarized abelian scheme over $\operatorname{Spec}R$.
2. `g_pos`: $1 \le$ `P.g`.
3. `rig`: a generator (`LB.Gen`) of the pullback of the line bundle `P.L` (via `LB.pull`) along `eSec` of `P.A`, i.e. along the identity section.
4. `rig_gen : rig.IsGen`.
5. `th : P.L.Sec`, a section of the line bundle.
6. `th_ne`: for every point `s` of `Sp R` there is a point `x` of `P.A.left` with `P.A.hom x = s` and `x` in `Out.nonzeroLocus th`.
7. `v`: a family indexed by `Fin P.g` of morphisms from `epsR R` to `P.A` (tangent vectors).
8. `basis : IsLieBasis v`.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyPB`

A def (Prop). Arguments:
* implicit `{R R' : Type}` with `[CommRing R]` and `[CommRing R']`;
* explicit `x' : KeyIn R'`, explicit `x : KeyIn R`;
* explicit ring hom `f : R →+* R'`.

Value: there exist all of the following:
* `φ`, a morphism from `x'.P.A.left` to `x.P.A.left`;
* `he`, a proof that `eSec x'.P.A ≫ φ` equals `spMap f ≫ eSec x.P.A`;
* `w`, an `LB.Iso` from the bundle of $x'$ (namely `x'.P.L`) to the pullback along $\varphi$ of the bundle of $x$ (`LB.pull` of `x.P.L` by `φ`);
* `hg`: `x'.P.g` equals `x.P.g`;
* `F`, a ring hom from `DualNumber R` to `DualNumber R'`;

such that all of the following hold (one conjunction, in this order):
1. `IsGrpPullback` holds for `x'.P.A`, `x.P.A`, the base map `spMap f` and $\varphi$.
2. `w.IsGen`.
3. `LB.Gen.Maps` relates `x'.rig` to the `rigPullOf` term, whose arguments are $\varphi$, then `spMap f`, then `he`, then the bundle of $x$, then the rigidification of $x$ (`x.rig`), via a pulled-back isomorphism. That isomorphism is `LB.linCombIso w` with `(K := PUnit)`, the map family constantly `eSec x'.P.A`, and the coefficient family constantly `1`. Its arguments come in this order: the isomorphism, then `x'.rig`, then the `rigPullOf` term.
4. Theta compatibility. Write $L^\varphi$ for the pulled-back bundle (`LB.pull` of `x.P.L` along `φ`). Let `j` be an index of $L^\varphi$ (its index type `ι`; a function from `PUnit`), `i` an index of `x'.P.L`, and `h` a proof that the intersection of the open of $L^\varphi$ at `j` with the open `U i` of `x'.P.L` lies in the preimage (`⁻¹ᵁ`) under `φ` of the open of `x.P.L` at the index $j_0$ = `j PUnit.unit`. Then applying the ring map `.hom` of `φ.appLE _ _ h` to the theta component of $x$ at $j_0$ (`x.th.f` at $j_0$) gives the following product, taken in the sections over that intersection:
    * the underlying value (`.val`) of the unit component of `w` at the pair `(j, i)` (field `s`), ascribed with `show` to the type of sections of `x'.P.A.left` over that intersection;
    * times `resG _ inf_le_right` applied to `x'.th.f i`.
5. For every `a : R`, `F (algebraMap R _ a)` equals `algebraMap R' _ (f a)`; that is, $F$ lies over $f$.
6. `F DualNumber.eps = DualNumber.eps`.
7. For every `i`, the composite of `(x'.v i).left` with `φ` equals the composite of `spMap F` with the `.left` of the tangent vector of $x$ at index `i.cast hg` (i.e. `x.v` evaluated at `Fin.cast` of `i` along `hg`).

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.valAt`

A def in section `Complex`. Arguments:
* implicit `X : Scheme.{0}` (section);
* explicit `x : Sp ℂ ⟶ X` (a complex point);
* explicit `U : X.Opens`;
* explicit `h`, a proof that `⊤ ≤ x ⁻¹ᵁ U`;
* explicit `f : Γ(X, U)`.

Value, in $\mathbb{C}$:
1. Pull $f$ back with `(x.appLE U ⊤ h).hom`.
2. Identify the result with a complex number by applying the underlying ring map (`.hom.hom`) of the isomorphism `Scheme.ΓSpecIso` taken at `CommRingCat.of ℂ`.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.valAt'`

A def in section `Complex`, declared under `open Classical in`. Arguments: implicit `X`; explicit `x : Sp ℂ ⟶ X`, `U : X.Opens`, `f : Γ(X, U)`. Value: a dependent if-then-else on `h : ⊤ ≤ x ⁻¹ᵁ U`. If `h` holds, the value is `valAt x U h f`; otherwise it is $0$.

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif`

A structure (no section variables used). Parameters, all explicit except the instance:
* `A : Over (Sp ℂ)`;
* `[GrpObj A]`;
* `L : LB A.left`;
* `g : ℕ`.

Write $V$ for $\mathbb{C}^g$ (`Fin g → ℂ`) and $1_{\mathrm{Over}}$ for the monoidal unit `𝟙_ (Over (Sp ℂ))`. Let $D_U$ be the set of $z\in V$ such that `⊤` is below the preimage (`⁻¹ᵁ`) of $U$ under `(ex z).left`, i.e. where the point `ex z` lands in $U$.

Fields, in order:
1. `ex`: a function from $V$ to morphisms $1_{\mathrm{Over}} \to A$ (complex points of $A$).
2. `ex_add`: for all `z w`, `ex (z + w)` equals the product `ex z * ex w` in the point group.
3. `ex_onto : Function.Surjective ex`.
4. `Λ : Submodule ℤ (Fin g → ℂ)`.
5. `ker`: for every `z`, `ex z = 1` iff $z\in\Lambda$.
6. `discrete : DiscreteTopology Λ`.
7. `full`: the real span (`Submodule.span ℝ`) of $\Lambda$, as a subset of $V$, is `⊤`.
8. `hol`: for every open `U` of `A.left` and every `f : Γ(A.left, U)`, the set $D_U$ is open and the function sending $z$ to `valAt' (ex z).left U f` is complex-differentiable (`DifferentiableOn ℂ`) on $D_U$.
9. `fr`: a function from `L.ι` to functions $V\to\mathbb{C}$ (the trivializing frames).
10. `fr_hol`: for each `i`, `fr i` is `DifferentiableOn ℂ` on $D_{L.U\,i}$.
11. `fr_ne`: for all `i` and `z` with `z` in $D_{L.U\,i}$ (stated as the inequality `⊤ ≤ …`), `fr i z ≠ 0`.
12. `fr_compat`: for all `i j z` with $z\in D_{U_i\cap U_j}$ (intersection `L.U i ⊓ L.U j`), `fr i z` equals the product of
    * `valAt'` of `(ex z).left`, the open `L.U i ⊓ L.U j`, and the underlying value `.val` of the unit `L.g i j`;
    * and `fr j z`.

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsFn`

A def in `namespace HolUnif`. Arguments: implicit `A`, `[GrpObj A]`, implicit `L`, implicit `g`, explicit `u : HolUnif A L g` (section variables); then explicit `s : L.Sec` and explicit `θ : (Fin g → ℂ) → ℂ`. Value: for all `i` and `z` such that `⊤` is below the preimage of `L.U i` under `(u.ex z).left`, the number `valAt'` at the point `(u.ex z).left`, the open `L.U i` and the component `s.f i` equals `θ z * u.fr i z`. ($\theta$ represents $s$ in the frames.)

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsRig`

A def. Arguments: section variables `{A} [GrpObj A] {L} {g} (u)`. Let $L_e$ be the pullback of `L` (via `LB.pull`) along `eSec A`. Then explicit `rig`, an `LB.Gen` of $L_e$. Value: for every index `j` of $L_e$ with `⊤ ≤` $L_e$`.U j`, `u.fr (j PUnit.unit) 0` equals `valAt'` applied to:
* the identity `𝟙 (Sp ℂ)`;
* the open $L_e$`.U j`;
* the value `(rig.s j).val`.

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsDiff`

A def. Arguments: section variables `{A} [GrpObj A] {L} {g} (u)`, then explicit `w : Fin g → ℂ` and explicit `v : epsR ℂ ⟶ A`. Value: for every open `U` of `A.left`, every `h : ⊤ ≤ v.left ⁻¹ᵁ U` and every `f : Γ(A.left, U)`, two quantities are equal.
* Left side: `TrivSqZeroExt.snd` (the $\varepsilon$-coefficient) of a dual number, obtained as follows. Pull $f$ back along $v$ using the ring map `.hom` of `appLE` for `v.left`, with opens `U` and `⊤` and the proof `h`. Then apply the ring map `.hom.hom` of `Scheme.ΓSpecIso` at the commutative ring `CommRingCat.of` of the dual numbers over ℂ, and ascribe the result with `show DualNumber ℂ from …`.
* Right side: the Fréchet derivative `fderiv ℂ` at $0$ of the function sending $z$ to `valAt'` evaluated at `(u.ex z).left`, then `U`, then `f`, applied to the vector `w`.

So $v$ is the tangent vector $w$ in the uniformization.

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsAH`

A def. Arguments: section variables `{A} [GrpObj A] {L} {g} (u)`, then explicit `Hm`, a complex $g\times g$ matrix (index type `Fin g` for rows and columns), and explicit `χ : u.Λ → ℂ` (a function on the lattice subtype). Write $\langle a, b\rangle_H$ for the dot product (`⬝ᵥ`) of $a$ with `Hm.mulVec (star b)`. Value: the conjunction of
1. `Hm.IsHermitian`;
2. positivity: for every nonzero `z : Fin g → ℂ`, $0 < \operatorname{Re}\langle z, z\rangle_H$;
3. $|\chi(l)| = 1$ for all `l` (`‖χ l‖ = 1`);
4. the factor of automorphy. For every lattice element `l`, index `i` and point `z` such that `⊤` is below the preimage of `L.U i` under `(u.ex z).left`, `u.fr i z` equals the product of $\chi(l)$, then `Complex.exp` of $\pi\langle z, l\rangle_H + \frac{\pi}{2}\langle l, l\rangle_H$, then `u.fr i (z + l)`. Here $\pi$ is `Real.pi`, cast to $\mathbb{C}$; the second $\pi$ is divided by $2$; and $l$ is coerced to `Fin g → ℂ`.

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.thetaChar`

A def in section `Complex`; it does not use `X`. Arguments: implicit `g : ℕ`, explicit `τ`, a complex square matrix indexed by `Fin g`, explicit `a b : Fin g → ℂ`, explicit `z : Fin g → ℂ`. Write $\tilde n$ for the function `fun i => (n i : ℂ)` (cast of an integer vector). Value: the `tsum` (`∑'`) over integer vectors `n : Fin g → ℤ` of `Complex.exp` of the sum of
* $\pi i$ times the dot product of $\tilde n + a$ with $\tau$`.mulVec` applied to $\tilde n + a$, written as `Real.pi * Complex.I * (…)`;
* $2\pi i$ times the dot product of $\tilde n + a$ with $z + b$, written as the product of `2`, `Real.pi` and `Complex.I` with that dot product.

This is the classical theta function with characteristics $(a,b)$.

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.KeyFormula`

A def of type `Prop`, with no arguments. Value: there exists `κ`, a dependent function that takes `(K : Type)`, `[Field K]`, `[CharZero K]` and a `KeyIn K` and returns a unit in `Kˣ`. It is required to satisfy the conjunction of five properties. Write $\kappa_K(x)$ for `κ K x`, coerced to $K$ where needed.

**(i) Change of theta and basis.** Quantify over:
* a type `K` with `[Field K]` and `[CharZero K]`;
* `P : Out.PolAV (Sp K)`;
* eleven binders, named in order: first `hg`; `rig`; `hr` (the generator and its proof), then the theta data `th`; `hth`, then `v`; `hv`, and then the primed `th'`; `hth'`; `v'`; `hv'`, with types left to be inferred from their use as `KeyIn` fields;
* `a : K`;
* `M`, a square matrix over `K` indexed by `Fin P.g`.

Hypotheses:
* for every `i`, the local component `LB.Sec.f th' i` equals the product of `constFn P.A.hom _ a` and `LB.Sec.f th i`;
* for every `i`, `IsLieComb` holds with coefficients `M i`, basis `v` and target `v' i` ($M$'s $i$-th row expresses $v'_i$ in terms of $v$).

Conclusion: $a^8 \cdot \kappa_K(x')$ equals $(\det M)^4 \cdot \kappa_K(x)$. Here $x$ is the anonymous-constructor `KeyIn` built from `P`; `hg`; `rig`; `hr` followed by `th`; `hth` and finally `v`; `hv` (this field order), and $x'$ is the same but with the four primed binders replacing `th`, `hth`, `v` and `hv`. The left side is written `a ^ 8 * (κ K … : K)`.

**(ii) Base change.** Quantify over types `K` and `K'`, each with `Field` and `CharZero` instances (binder order: `K K'`, then the instances of `K`, then those of `K'`), a ring hom `f : K →+* K'`, `x : KeyIn K` and `x' : KeyIn K'`. Hypothesis: `KeyPB x' x f`. Conclusion: $\kappa_{K'}(x')$ (coerced to $K'$) equals $f(\kappa_K(x))$.

**(iii) Integrality over DVRs.** Quantify over:
* types `R` and `K` with `[CommRing R]`, `[IsDomain R]`, `[IsDiscreteValuationRing R]`, `[Field K]`, `[CharZero K]`, `[Algebra R K]` and `[IsFractionRing R K]`;
* `x : KeyIn R` and `xK : KeyIn K`.

Hypothesis: `KeyPB xK x (algebraMap R K)`. Conclusion: there is a unit `u : Rˣ` with
* $\kappa_K(x_K)$ equal to `algebraMap R K u`;
* specialization: for every type `k` with `[Field k]` and `[CharZero k]`, every ring hom `r : R →+* k` and every `xk : KeyIn k`, if `r` is surjective (`Function.Surjective r`) and `KeyPB xk x r` holds, then $\kappa_k(x_k)$ equals `r u`.

**(iv) Normalization over $\mathbb{C}$.** Quantify over:
* `x : KeyIn ℂ`; write $g$ for `x.P.g` and $V$ for `Fin` $g$ `→ ℂ`;
* `u`, a `HolUnif` for the group `x.P.A`, the bundle `x.P.L` and the number $g$;
* `τ`, a complex square matrix indexed by `Fin` $g$;
* `a b`, two vectors in $V$.

Hypotheses, in order:
1. `τ.IsSymm`;
2. the imaginary-part matrix `τ.map Complex.im` is `PosDef`;
3. each `a i` is $0$ or $1/2$;
4. each `b i` is $0$ or $1/2$;
5. for every `z`: `z ∈ u.Λ` iff there are integer vectors `m n` (functions from `Fin` $g$ to `ℤ`) with $z$ equal to the cast of $m$ plus `τ.mulVec` of the cast of $n$ (each cast is the function sending `i` to the integer `m i` viewed in ℂ);
6. `u.IsRig x.rig`;
7. `u.IsFn` holds for the theta section `x.th` and the function `thetaChar τ a b`;
8. for every `i`, `u.IsDiff` holds for the vector `Pi.single i` with value $(2\pi i)^{-1}$ (the inverse `⁻¹` of the product of 2, `Real.pi` and `Complex.I`) and the tangent vector `x.v i`.

Conclusion: `κ ℂ x = 1` (as units).

**(v) Analytic formula.** Quantify over:
* `x : KeyIn ℂ`; again $g$ is `x.P.g` and $V$ is `Fin` $g$ `→ ℂ`;
* `u`, a `HolUnif` for `x.P.A`, `x.P.L` and $g$;
* two complex square matrices `Hm W` indexed by `Fin` $g$;
* `χ : u.Λ → ℂ`;
* `θ`, a function from $V$ to ℂ;
* `Fd`, a set of vectors in $V$;
* reals `nth nη : ℝ`.

Hypotheses, in order:
1. `u.IsAH Hm χ`;
2. `u.IsRig x.rig`;
3. `u.IsFn x.th θ`;
4. for every `i`, `u.IsDiff` holds for the row `W i` and the tangent vector `x.v i` (row $i$ of $W$ is the vector of $v_i$);
5. `IsAddFundamentalDomain u.Λ Fd volume`;
6. `nth` equals the set integral `∫ z in Fd` of $\|\theta(z)\|^2 \cdot$ `Real.exp` of $-\pi\operatorname{Re}\bigl(z \cdot \mathrm{Hm}\,\bar z\bigr)$, divided by `(volume Fd).toReal`. The quadratic form is the dot product of `z` with `Hm.mulVec (star z)`, and $\pi$ is `Real.pi`;
7. `nη` equals `(volume Fd).toReal` divided by $\pi^{g}\cdot\|\det W\|^2$, where $g$ is `x.P.g`.

Conclusion: $\|\kappa_{\mathbb{C}}(x)\| \cdot \mathrm{nth}^4 \cdot \mathrm{n\eta}^2 = (2\pi)^{2g}$. The norm is taken of `(κ ℂ x : ℂ)`, and the exponent is `2 * x.P.g`.
