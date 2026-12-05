---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/IsSubquotientDetRepParInd.lean"
declarations: ["GlobalTheory.SmGL.nabs_pos'", "GlobalTheory.SmGL.nabs_mul'", "GlobalTheory.SmGL.nabs_eq_one", "GlobalTheory.SmGL.absPow", "GlobalTheory.SmGL.val_absPow", "GlobalTheory.SmGL.val_absPow_ofReal", "GlobalTheory.SmGL.absPow_add", "GlobalTheory.SmGL.absPow_zero", "GlobalTheory.SmGL.absPow_neg", "GlobalTheory.SmGL.isUnram_absPow", "GlobalTheory.SmGL.isSmoothChar_of_isUnram", "GlobalTheory.SmGL.ord", "GlobalTheory.SmGL.ord_mul", "GlobalTheory.SmGL.ord_eq_zero", "GlobalTheory.SmGL.ord_eq_one", "GlobalTheory.SmGL.ord_eq_zero_iff", "GlobalTheory.SmGL.unrChar", "GlobalTheory.SmGL.unrChar_apply", "GlobalTheory.SmGL.isUnram_unrChar", "GlobalTheory.SmGL.unrChar_uniformizer", "GlobalTheory.SmGL.eq_unrChar", "GlobalTheory.SmGL.detChar", "GlobalTheory.SmGL.detChar_apply", "GlobalTheory.SmGL.detRep", "GlobalTheory.SmGL.continuous_glDet", "GlobalTheory.SmGL.IsSmoothChar.detChar", "GlobalTheory.SmGL.HasCentralChar", "GlobalTheory.SmGL.torusChar", "GlobalTheory.SmGL.torusChar_apply", "GlobalTheory.SmGL.modExp", "GlobalTheory.SmGL.modulus", "GlobalTheory.SmGL.deltaHalf", "GlobalTheory.SmGL.deltaHalf_apply", "GlobalTheory.SmGL.modulus_pos", "GlobalTheory.SmGL.val_deltaHalf", "GlobalTheory.SmGL.isSmoothChar_deltaHalf", "GlobalTheory.SmGL.IndSp", "GlobalTheory.SmGL.parInd", "GlobalTheory.SmGL.parInd_law", "GlobalTheory.SmGL.parInd_apply", "GlobalTheory.SmGL.isSmooth_parInd", "GlobalTheory.SmGL.parIndMap", "GlobalTheory.SmGL.jacU", "GlobalTheory.SmGL.jac", "GlobalTheory.SmGL.jac_mk", "GlobalTheory.SmGL.isSmooth_jacU", "GlobalTheory.SmGL.isSmooth_jac", "GlobalTheory.SmGL.jacMap", "GlobalTheory.SmGL.modExp_opp", "GlobalTheory.SmGL.deltaHalf_opp", "GlobalTheory.SmGL.IndSpLower", "GlobalTheory.SmGL.parIndLower", "GlobalTheory.SmGL.parIndLower_apply", "GlobalTheory.SmGL.jacLower", "GlobalTheory.SmGL.jacLower_eq", "GlobalTheory.SmGL.isSmooth_jacLower", "GlobalTheory.SmGL.multiProd", "GlobalTheory.SmGL.deltaHalf_two", "GlobalTheory.SmGL.ind₂", "GlobalTheory.SmGL.ind₂Lower", "GlobalTheory.SmGL.jacU₂", "GlobalTheory.SmGL.jac₂", "GlobalTheory.SmGL.jac₂Lower", "GlobalTheory.SmGL.isSmooth_jac₂", "GlobalTheory.SmGL.isSmooth_jac₂Lower", "GlobalTheory.SmGL.prod₂", "GlobalTheory.SmGL.isSmooth_prod₂", "GlobalTheory.SmGL.jac₂_detRep", "GlobalTheory.SmGL.twKer_detRep", "GlobalTheory.SmGL.IsCuspidal", "GlobalTheory.SmGL.IsCuspSupport", "GlobalTheory.SmGL.InSupport", "GlobalTheory.SmGL.modulus_torus", "GlobalTheory.SmGL.indB", "GlobalTheory.SmGL.jacBU", "GlobalTheory.SmGL.jacB", "GlobalTheory.SmGL.jacBU_mk", "GlobalTheory.SmGL.isSmooth_jacBU", "GlobalTheory.SmGL.isSmooth_jacB", "GlobalTheory.SmGL.prinSeries", "GlobalTheory.SmGL.iwahori", "GlobalTheory.SmGL.torusO", "GlobalTheory.SmGL.iwahori_le_KO", "GlobalTheory.SmGL.KOne_le_iwahori", "GlobalTheory.SmGL.mem_iwahori", "GlobalTheory.SmGL.diagT_mem_iwahori", "GlobalTheory.SmGL.jacBUFixed", "GlobalTheory.SmGL.expMult", "GlobalTheory.SmGL.IsSpherical", "GlobalTheory.SmGL.HasSatake", "GlobalTheory.SmGL.detLevi", "GlobalTheory.SmGL.detLevi_apply", "GlobalTheory.SmGL.isSubquotient_jac_detRep", "GlobalTheory.SmGL.isSubquotient_detRep_parInd", "GlobalTheory.SmGL.modExp_fin", "GlobalTheory.SmGL.inSupport_detRep", "GlobalTheory.SmGL.isSpherical_detRep", "GlobalTheory.SmGL.hasSatake_detRep", "GlobalTheory.SmGL.isCuspidal_detRep_one", "GlobalTheory.SmGL.not_isCuspidal_detRep_two"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0fe317440e03945ee019e083280ccb00b3a698319b34a1ed7b9f92b0a66b8f4f", "reformalizer": "gpt-6.2-sol", "total": 101, "undecided": 1, "verified": 100, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file starts with `noncomputable section`. It opens `GlobalTheory.PRep`, `GlobalTheory.SplitWeil` and `ValuativeRel`, and the scoped notation of `TensorProduct`. All targets live in the namespace `GlobalTheory.SmGL`, which already contains (from other files) the general theory of smooth representations of $GL_n$ over a local field, including:
* block matrices and Levi subgroups: `blk`, `Levi k m`, `parab`, `parabLower`, `unipRad`, `unipRadLower`, `leviProj`, `leviProjLower`, `leviEmb`, `diagBlock`, `opp`;
* the two-block case: `stdBlocks`, `stdSum`, `Two`, `leviTwo`, `emb₂`;
* the torus and Borel: `points`, `leviTorus`, `diagT`, `borel`, `unipB`, `unipBLower`;
* operations on representations: `twist`, `ofChar`, `twistMap`, `compMap`, `extTensor`, `piTensor`, `jacquetMap`, `contra`, `smIndMap`;
* predicates: `IsSubquotient`, `HasFiniteLength`, `OccursTimes`, `jhMult`, `IsSmoothChar`, `IsUnitarisable`, `IsUnitaryChar`, `IsSphericalFor`, `IsZonal`.

From `GlobalTheory.PRep` (opened) come:
* `fixed`, `eig`, `twKer`, `Jacquet` (the coinvariant quotient for a subgroup), `TwJacquet`, `jacquet`, `onFixed`;
* `IsSmooth`, `IsAdmissible`, `indSpace`, `ind`, `smInd`, `smoothPart`, `smoothRep`, `cIndSpace`, `cInd`, `IsSupercuspidal`.

From `GlobalTheory.SplitWeil` (opened) come:
* `nabs k`, the normalized absolute value $k^\times\to\mathbb{R}$;
* `KO k n`, the maximal compact $GL_n(\mathcal O)$, and `KOne`;
* `IsUnram`, unramified characters;
* `resCard`, the residue field cardinality;
* the valuation `valuation k` (from the opened `ValuativeRel`) and the value `uniformizer k` of a uniformizer, both used in the statements.

Section structure and variables. Lean 4 rules apply:
* a theorem takes the section variables mentioned in its statement, plus every instance variable all of whose variables are taken;
* a definition or abbrev takes only the variables actually used by its elaborated header and body, including instance variables used by instance resolution, so an unused instance is dropped;
* taken variables come first, in declaration order.

A faithful reconstruction should reproduce the same `variable` commands, `variable … in` prefixes and `omit … in` prefixes and let Lean infer the binders. The per-entry argument lists below describe the result.

The sections are:
* `section Local` (opening `Matrix`) declares the explicit local field `(k : Type)` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]`.
* Several declarations are prefixed by `variable {k} in`, which makes $k$ implicit for that declaration only.
* Before `section Det` a second block declares, in order:
    * implicit types `α` and `n`, and an implicit block-size family `m : α → Type`;
    * `[Fintype α]`, `[LinearOrder α]`;
    * for every `a`, `Fintype (m a)` and `DecidableEq (m a)`;
    * `[Fintype n]`, `[DecidableEq n]`;
    * implicit types `V` and `W`, each an `AddCommGroup` and a `Module ℂ`.
* `section Det` adds an implicit commutative ring `{R : Type}` with `[CommRing R]`.
* After `end Det`, from the definition of `IndSp` onward, the command `variable {k}` makes $k$ implicit permanently.
* `section Two` adds implicit types `a` and `b`, each with `Fintype` and `DecidableEq`.
* `section Borel` adds `[LinearOrder n]`. Inside it, `variable (k n)` makes $k$ and $n$ explicit (for `iwahori`, `torusO`, `iwahori_le_KO` and `KOne_le_iwahori`), and `variable {k n}` makes them implicit again.
* Some declarations drop instance variables with `omit … in`.
* `section Examples` redeclares everything implicitly: `{k : Type}` with its four instances, then `{α n : Type}`, `{m : α → Type}` and the same `Fintype`, `LinearOrder` and `DecidableEq` instances as above. This block has no `V`, `W` or `R`; declarations there bind their own module types.

Each entry below lists the arguments it takes, in order.

## D1. `GlobalTheory.SmGL.nabs_pos'`

Kind: theorem, no attributes. It lives in `section Local` of namespace `GlobalTheory.SmGL`, where the section variable block is the explicit field `k : Type` followed by four instance arguments, in this order, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`.

Arguments, in order: the section variables explicit `k : Type` with its four instances (as just listed), then the own explicit binder `x` of type `kˣ` (a unit of k).

Statement: the real number `nabs k x` is strictly positive, that is $0 <$ `nabs k x` in ℝ. Here `nabs` is `GlobalTheory.SplitWeil.nabs` (reachable through the opened namespace `GlobalTheory.SplitWeil`), whose first argument k is explicit.

Proof sketch: unfold `nabs`, then close the goal with `exact_mod_cast` applied to `MeasureTheory.distribHaarChar_pos`.

## D2. `GlobalTheory.SmGL.nabs_mul'`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; then two own explicit binders `x` and `y`, both of type `kˣ` (written as one group `x y`).

Statement: multiplicativity of the normalized absolute value, namely `nabs k (x * y)` is equal to the real product of `nabs k x` with `nabs k y`.

Proof sketch: a single `simp` call with the definition `nabs` as extra simp lemma.

## D3. `GlobalTheory.SmGL.nabs_eq_one`

Kind: theorem, no attributes; it is preceded by `open scoped Pointwise in` (so pointwise set actions are available in it).

Arguments, in order: section variables explicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; then an own implicit binder `x` of type `kˣ`; then an own explicit hypothesis named `hx` saying that the valuation of the underlying field element of x is one, i.e. `valuation k (x : k) = 1`, where `valuation` is `ValuativeRel.valuation` (namespace `ValuativeRel` is opened) and `(x : k)` is the unit coercion.

Statement: the normalized absolute value of x equals one, `nabs k x = 1`.

Proof sketch: `borelize k`. The ring of integers `𝒪[k]`, viewed as a set, is compact (by `IsNonarchimedeanLocalField.isCompact_closedBall` at radius 1) and open (`Valuation.isOpen_integer`), so it gives a positive compact `K` of type `TopologicalSpace.PositiveCompacts k` (interior equals itself, containing 0). The additive Haar measure `MeasureTheory.Measure.addHaarMeasure K` gives it mass 1 (`addHaarMeasure_self`). Using `Set.mem_smul_set_iff_inv_smul_mem` and `hx`, the dilate of `𝒪[k]` by x is `𝒪[k]` again. Then `MeasureTheory.distribHaarChar_eq_of_measure_smul_eq_mul` is applied with that measure, that set, `g := x` and `r := 1` (side goals by `simp`), and the result follows by `simp` with `nabs` and this fact.

## D4. `GlobalTheory.SmGL.absPow`

Kind: def (inside the file-wide `noncomputable section`), no attributes.

Arguments, in order: section variables explicit `k : Type` with its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; then the own explicit binder `s` of type ℂ.

Type: `kˣ →* ℂˣ` (a monoid hom from units of k to units of ℂ).

Value: `MonoidHom.toHomUnits` applied to an anonymous monoid-hom structure of type `kˣ →* ℂ` with fields
- `toFun` is the function sending x to $|x|^s$, precisely `fun x => (↑(nabs k x) : ℂ) ^ s`, the real number `nabs k x` cast to ℂ (via `Complex.ofReal`) raised to the complex power s (complex `cpow`);
- `map_one'` is proved by `simp` with `nabs`;
- `map_mul'` is proved (for x and y) by rewriting with `nabs_mul'`, then `Complex.ofReal_mul`, then `Complex.mul_cpow_ofReal_nonneg` fed with the nonnegativity proofs `(nabs_pos' k x).le` and the analogous one for y.

## D5. `GlobalTheory.SmGL.val_absPow`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `s` of type ℂ; own explicit `x` of type `kˣ`.

Statement: the complex value of the unit `absPow k s x`, written `(absPow k s x : ℂ)` (coercion from ℂˣ to ℂ), is equal to `(↑(nabs k x) : ℂ) ^ s` (real `nabs k x` cast to ℂ, then complex power s).

Proof sketch: `rfl`.

## D6. `GlobalTheory.SmGL.val_absPow_ofReal`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `s` of type ℝ (a real number, NOT complex); own explicit `x` of type `kˣ`.

Statement: `(absPow k s x : ℂ)`, where the real s is automatically cast to ℂ when given to `absPow`, equals the complex cast of the real number obtained by raising `nabs k x` to the real power s (real `rpow`), i.e. the right side is `(↑(nabs k x ^ s) : ℂ)`.

Proof sketch: term mode, the `.symm` of `Complex.ofReal_cpow` applied to the nonnegativity proof `(nabs_pos' k x).le` and to `s`.

## D7. `GlobalTheory.SmGL.absPow_add`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `s` and `t`, both of type ℂ.

Statement: `absPow k (s + t)` equals the pointwise product `absPow k s * absPow k t` in the commutative group of monoid homs from units of k into units of ℂ.

Proof sketch: `ext x`; `simp only` with `val_absPow`, `MonoidHom.mul_apply` and `Units.val_mul`; finish with `Complex.cpow_add` (both exponent arguments as underscores), its nonvanishing hypothesis supplied by `exact_mod_cast` of `(nabs_pos' k x).ne'`.

## D8. `GlobalTheory.SmGL.absPow_zero`

Kind: theorem with attribute `@[simp]`.

Arguments: only the section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; no own binders.

Statement: `absPow k 0 = 1` (the exponent 0 is complex; 1 is the trivial monoid hom).

Proof sketch: `ext x`, then `simp` with `val_absPow`.

## D9. `GlobalTheory.SmGL.absPow_neg`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `s` of type ℂ.

Statement: `absPow k (-s)` equals the inverse `(absPow k s)⁻¹` in the group of monoid homs.

Proof sketch: `ext x`, then `simp` with `val_absPow` and `Complex.cpow_neg`.

## D10. `GlobalTheory.SmGL.isUnram_absPow`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `s` of type ℂ.

Statement: `IsUnram (absPow k s)`, where `IsUnram` is `GlobalTheory.SplitWeil.IsUnram` (field argument implicit): the character is trivial on every unit of valuation one.

Proof sketch: term `fun x hx => by ...`; inside, `ext` and `simp` with `val_absPow` and `nabs_eq_one k hx`.

## D11. `GlobalTheory.SmGL.isSmoothChar_of_isUnram`

Kind: theorem, no attributes; declared under `variable {k} in`, so for this declaration k is IMPLICIT.

Arguments, in order: implicit `k : Type`, then its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own implicit `χ` of type `kˣ →* ℂˣ`; own explicit hypothesis `h : IsUnram χ`.

Statement: `IsSmoothChar χ`, where `IsSmoothChar` is `GlobalTheory.SmGL.IsSmoothChar` (kernel is open), with field ℂ and group `kˣ` carrying the usual topology on units.

Proof sketch: `𝒪[k]` is open (`Valuation.isOpen_integer`); the set of units x with both x and the inverse of x in `𝒪[k]` is open (preimages under `Units.continuous_val` and `Units.continuous_coe_inv`, intersected). Apply `Subgroup.isOpen_of_mem_nhds` at `g := 1` with `Filter.mem_of_superset`: 1 lies in that set (`one_mem`), and for x in it both valuations are at most 1; rewriting the inverse with `Units.val_inv_eq_inv_val` and `map_inv₀` and using `inv_le_one₀` plus `le_antisymm` gives valuation exactly 1, so `h` puts x in the kernel.

## D12. `GlobalTheory.SmGL.ord`

Kind: def, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `x` of type `kˣ`.

Type: ℤ.

Value: the negative of `WithZero.log` applied to the image of `valuation k (x : k)` under the order isomorphism `IsNonarchimedeanLocalField.valueGroupWithZeroIsoInt k` (from the value group with zero of k to `ℤᵐ⁰`). In symbols, with φ denoting that isomorphism, the value is $-\log(\varphi(v(x)))$, i.e. `-WithZero.log (φ v)` where `v` abbreviates `valuation k (x : k)` and φ is written out in full (no local definitions).

## D13. `GlobalTheory.SmGL.ord_mul`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `x` and `y` of type `kˣ`.

Statement: `ord k (x * y)` is the integer sum `ord k x + ord k y`.

Proof sketch: `simp only` with `ord`, `Units.val_mul`, `map_mul`; rewrite with `WithZero.log_mul` (its two nonzero side goals each by `simp`); close with `ring`.

## D14. `GlobalTheory.SmGL.ord_eq_zero`

Kind: theorem, no attributes; declared under `variable {k} in` (k IMPLICIT here).

Arguments, in order: implicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own implicit `x` of type `kˣ`; own explicit hypothesis `hx` stating that `valuation k (x : k)` equals 1.

Statement: `ord k x = 0` (k passed explicitly to `ord`).

Proof sketch: `simp` with `ord` and `hx`.

## D15. `GlobalTheory.SmGL.ord_eq_one`

Kind: theorem, no attributes; declared under `variable {k} in` (k IMPLICIT here).

Arguments, in order: implicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own implicit `x` of type `kˣ`; own explicit hypothesis `hx` stating that `valuation k (x : k)` equals `uniformizer k` (the uniformizer element of the value group with zero, available through the opened namespaces).

Statement: `ord k x = 1`.

Proof sketch: set φ to be `IsNonarchimedeanLocalField.valueGroupWithZeroIsoInt k`; note φ of the uniformizer is nonzero (by `simp`); prove the key fact that φ of `uniformizer k` equals `WithZero.exp (-1)` by `le_antisymm`: one inequality from `φ.strictMono` applied to `uniformizer_lt_one`, rewriting with `map_one`, `WithZero.exp_log`, `WithZero.exp_zero`, `WithZero.exp_lt_exp`, `WithZero.exp_le_exp` and `omega`; the other by showing that the preimage under φ (via `φ.symm`) of `WithZero.exp (-1)` is at most the uniformizer via `le_uniformizer_iff` and strict monotonicity of `φ.symm`, then applying monotonicity of φ. Finish with `simp` using `ord`, `hx`, φ and the key fact.

## D16. `GlobalTheory.SmGL.ord_eq_zero_iff`

Kind: theorem, no attributes; declared under `variable {k} in` (k IMPLICIT here).

Arguments, in order: implicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own implicit `x` of type `kˣ`. No hypotheses.

Statement: an iff, `ord k x = 0` holds exactly when `valuation k (x : k) = 1`.

Proof sketch: `refine` with the backward direction given by `ord_eq_zero`. Forward: with φ the iso `valueGroupWithZeroIsoInt k`, the image of the valuation is nonzero and its `WithZero.log` is 0 (from `neg_eq_zero`); apply injectivity `φ.strictMono.injective` and rewrite with `map_one`, `WithZero.exp_log`, that fact, `WithZero.exp_zero`.

## D17. `GlobalTheory.SmGL.unrChar`

Kind: def, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `α` of type `ℂˣ`.

Type: `kˣ →* ℂˣ`.

Value: given by a `where` structure with fields
- `toFun x` is `α ^ ord k x` (integer power, `zpow`, in the units of ℂ);
- `map_one'` by `rw` with `ord_eq_zero` (its valuation hypothesis discharged by `simp`) and then `zpow_zero`;
- `map_mul' x y` by `rw` with `ord_mul` and then `_root_.zpow_add`.

So `unrChar k α` is the unramified character sending a unit x to α raised to its order.

## D18. `GlobalTheory.SmGL.unrChar_apply`

Kind: theorem, no attributes (not simp).

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `α` of type `ℂˣ`; own explicit `x` of type `kˣ`.

Statement: the value `unrChar k α x` equals `α ^ ord k x`.

Proof sketch: `rfl`.

## D19. `GlobalTheory.SmGL.isUnram_unrChar`

Kind: theorem, no attributes.

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `α` of type `ℂˣ`.

Statement: `IsUnram (unrChar k α)` (`GlobalTheory.SplitWeil.IsUnram`).

Proof sketch: term `fun x hx => by ...` rewriting with `unrChar_apply`, `ord_eq_zero hx`, `zpow_zero`.

## D20. `GlobalTheory.SmGL.unrChar_uniformizer`

Kind: theorem, no attributes. (No `variable {k} in` here: k is explicit.)

Arguments, in order: section variables explicit `k : Type` with `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own explicit `α` of type `ℂˣ`; own implicit `x` of type `kˣ`; own explicit hypothesis `hx` stating that `valuation k (x : k)` equals `uniformizer k`.

Statement: `unrChar k α x = α`.

Proof sketch: `rw` with `unrChar_apply`, `ord_eq_one hx`, `zpow_one`.

## D21. `GlobalTheory.SmGL.eq_unrChar`

Kind: theorem, no attributes; declared under `variable {k} in` (k IMPLICIT here).

Arguments, in order: implicit `k : Type` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; own implicit `χ` of type `kˣ →* ℂˣ`; own explicit `h : IsUnram χ`; own implicit `ϖ` of type `kˣ`; own explicit hypothesis `hϖ` stating that `valuation k (ϖ : k)` equals `uniformizer k`.

Statement: every unramified character is the unramified character attached to its value at a uniformizer, `χ = unrChar k (χ ϖ)`.

Proof sketch: let `o` be the monoid hom from `kˣ` to `Multiplicative ℤ` built by `MonoidHom.mk'` from x maps to `.ofAdd (ord k x)` (multiplicativity by `ord_mul` and `ofAdd_add`). By `MonoidHom.ext`, fix x; show o of x divided by ϖ to the power `ord k x` is 1 (using `map_div`, `map_zpow`, o of ϖ equals `.ofAdd 1` via `ord_eq_one`, `ofAdd_zsmul`, `smul_eq_mul`, `mul_one`, `div_self'`). Then `ord_eq_zero_iff` and `ofAdd_eq_one` show that quotient has valuation 1, so `h` makes χ of it equal 1; rewriting with `map_div`, `map_zpow`, `div_eq_one` gives the claim definitionally.

## D22. `GlobalTheory.SmGL.detChar`

Kind: def, no attributes. It is in `section Det` (inside `section Local`). Relevant section variables now in scope: the k block (not used here); the block declaring implicit types `α` and `n`, implicit `m : α → Type`, instances `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`, implicit types `V` and `W` with `[AddCommGroup V]`, `[Module ℂ V]`, `[AddCommGroup W]`, `[Module ℂ W]`; and the Det block, implicit `R : Type` with `[CommRing R]`.

Arguments, in order: implicit `R : Type` with `[CommRing R]` (the only section variables taken; the own binder n shadows the section n, so the section n and its instances are not included); then own explicit `n : Type`, own instances `[Fintype n]` and `[DecidableEq n]`; then explicit `χ` of type `Rˣ →* ℂˣ`.

Type: `GL n R →* ℂˣ` (with `GL` the general linear group `Matrix.GeneralLinearGroup`, `open Matrix`).

Value: χ composed with the determinant, `χ.comp GeneralLinearGroup.det` (i.e. `MonoidHom.comp χ Matrix.GeneralLinearGroup.det`).

## D23. `GlobalTheory.SmGL.detChar_apply`

Kind: theorem with attribute `@[simp]`.

Arguments, in order: section variables implicit `n : Type` with `[Fintype n]` and `[DecidableEq n]` (from the earlier variable block, so they come first), then implicit `R : Type` with `[CommRing R]`; then own explicit `χ` of type `Rˣ →* ℂˣ`; own explicit `g` of type `GL n R`.

Statement: `detChar n χ g` equals χ applied to the determinant of g, i.e. `χ (GeneralLinearGroup.det g)`.

Proof sketch: `rfl`.

## D24. `GlobalTheory.SmGL.detRep`

Kind: def, no attributes.

Arguments, in order: implicit `R : Type` with `[CommRing R]` (section variables; the section n is shadowed and not included); own explicit `n : Type` with own instances `[Fintype n]`, `[DecidableEq n]`; own explicit `χ` of type `Rˣ →* ℂˣ`.

Type: `Representation ℂ (GL n R) ℂ`.

Value: the one-dimensional representation of the character `detChar n χ`, namely `ofChar (detChar n χ)` with `ofChar` being `GlobalTheory.SmGL.ofChar`.

## D25. `GlobalTheory.SmGL.continuous_glDet`

Kind: theorem, no attributes.

Arguments, in order: section variables implicit `n : Type` with `[Fintype n]`, `[DecidableEq n]`, then implicit `R : Type` with `[CommRing R]`; then own instance binders `[TopologicalSpace R]` and `[IsTopologicalRing R]`.

Statement: continuity of the determinant on the general linear group: `Continuous` of `GeneralLinearGroup.det` viewed as a function from `GL n R` to `Rˣ` (type ascription to that function type). Both groups carry the units topology (GL via the matrix topology).

Proof sketch: `refine Units.continuous_iff.2` with first component `Units.continuous_val.matrix_det`; for the inverse part, `simp only` with `map_inv` used right-to-left, then `exact Units.continuous_coe_inv.matrix_det`.

## D26. `GlobalTheory.SmGL.IsSmoothChar.detChar`

Kind: theorem, no attributes (declared with the dotted name, giving this full name).

Arguments, in order: section variables implicit `n : Type` with `[Fintype n]`, `[DecidableEq n]`, then implicit `R : Type` with `[CommRing R]`; then own instances `[TopologicalSpace R]` and `[IsTopologicalRing R]`; own implicit `χ` of type `Rˣ →* ℂˣ`; own explicit hypothesis `h : IsSmoothChar χ`.

Statement: the composite character is smooth, `IsSmoothChar (detChar n χ)`, where `detChar` is the def `GlobalTheory.SmGL.detChar` (D22) and `IsSmoothChar` is `GlobalTheory.SmGL.IsSmoothChar`.

Proof sketch: term mode, `h.comp` (i.e. `IsSmoothChar.comp`) with the hom argument left as `_` and continuity given by `continuous_glDet`.

## D27. `GlobalTheory.SmGL.HasCentralChar`

Kind: def, no attributes.

Arguments, in order: section variables implicit `n : Type` with `[Fintype n]`, `[DecidableEq n]`, implicit `V : Type` with `[AddCommGroup V]`, `[Module ℂ V]`, then implicit `R : Type` with `[CommRing R]` (this is the variable-declaration order); then own explicit `π` of type `Representation ℂ (GL n R) V`; own explicit `ω` of type `Rˣ →* ℂˣ`.

Type: `Prop`.

Value: for all `z` (a unit of R) and all `v` (in V), `π` applied to the scalar matrix `GeneralLinearGroup.scalar n z` and then to `v` equals the scalar multiple `(ω z : ℂ) • v` (the complex number underlying `ω z` acting on v). That is, $\pi(z\cdot 1)v = \omega(z)v$; the binders `z v` are written without type ascriptions.

## D28. `GlobalTheory.SmGL.torusChar`

Kind: def, no attributes.

Arguments, in order: section variables implicit `R : Type` with `[CommRing R]` only (the own n shadows the section n); own implicit `n : Type`; own instance `[Fintype n]` (no DecidableEq); own explicit `χ`, a family of characters of type `n → Rˣ →* ℂˣ`.

Type: `(n → Rˣ) →* ℂˣ`.

Value: the finite product, over all `i` in n (notation `∏ i, ...`, over `Finset.univ`), in the commutative monoid of monoid homs, of `χ i` precomposed (via `MonoidHom.comp`, dot notation on `χ i`) with the evaluation hom `Pi.evalMonoidHom` taken at the constant type family `fun _ => Rˣ` and at the index i.

## D29. `GlobalTheory.SmGL.torusChar_apply`

Kind: theorem with attribute `@[simp]`.

Arguments, in order: section variables implicit `R : Type` with `[CommRing R]`; own implicit `n : Type` with own instance `[Fintype n]`; own explicit `χ` of type `n → Rˣ →* ℂˣ`; own explicit `t` of type `n → Rˣ`.

Statement: `torusChar χ t` equals the product over all i of χ i evaluated at the i-th coordinate, `∏ i, χ i (t i)`.

Proof sketch: `simp` with `torusChar` and `MonoidHom.finsetProd_apply`.

## D30. `GlobalTheory.SmGL.modExp`

Kind: `def`, no attributes. It is the integer exponent of the modulus character on block `a`.

Section variables taken, in this order: implicit `α : Type`, then the instance arguments `Fintype α` and `LinearOrder α`. Nothing else is taken. `k` is not used. The section variable `m` and its instances are shadowed by the definition's own `m`, so they are not taken. `n`, `V` and `W` are not taken either.

Own binders, after those: explicit `m : α → Type`; one instance binder, for every `a`, `Fintype (m a)`; explicit `a : α`. Result type: `ℤ`.

Value: the integer $\sum_{b,\ a<b} \#(m\,b) \;-\; \sum_{b,\ b<a} \#(m\,b)$. In Lean it is a subtraction in `ℤ`. The left operand (in parentheses) is the filtered finite sum `∑ b with a < b, …`. The right operand is `∑ b with b < a, …`. Both use Mathlib's `with` notation, which sums over `Finset.univ` filtered by the predicate. In both sums the summand is the cardinality `Fintype.card (m b)` cast to the integers by a type ascription to `ℤ`.

## D31. `GlobalTheory.SmGL.modulus`

Kind: `def`, no attributes. It is the modulus character $\delta(g)=\prod_a |\det g_a|^{\mathrm{modExp}(a)}$ as a real number.

Section variables taken, in this order: explicit `k : Type` (still explicit here); instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α : Type`; instances `Fintype α`, `LinearOrder α`. The section `m` is shadowed, and `n`, `V`, `W` are not taken.

Own binders: explicit `m : α → Type`; instance binders, for every `a`, `Fintype (m a)` and then `DecidableEq (m a)`; explicit `g : Levi k m`. Result type: `ℝ`.

Value: the product over all `a : α` (big-operator form `∏ a, …` over `Finset.univ`) of the real number obtained by applying `nabs k` to the determinant `GeneralLinearGroup.det (g a)`, raised to the integer power (`zpow`, written `^`) `modExp m a`. Here `GeneralLinearGroup.det` means `Matrix.GeneralLinearGroup.det` (`Matrix` is open), the determinant `GL (m a) k →* kˣ`, and `g a : GL (m a) k` is the `a`-th block.

## D32. `GlobalTheory.SmGL.deltaHalf`

Kind: `def`, no attributes. It is the character $\delta^{1/2}$ of the Levi subgroup, with values in `ℂˣ`.

Section variables taken, in this order: explicit `k : Type`; instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α : Type`; instances `Fintype α`, `LinearOrder α`. The section `m` is shadowed, and `n`, `V`, `W` are not taken.

Own binders: explicit `m : α → Type`; instance binders, for every `a`, `Fintype (m a)` and then `DecidableEq (m a)`. Result type: the monoid homomorphisms from `Levi k m` to `ℂˣ`.

Value: a product `∏ a, …` over all `a : α`, taken in the commutative monoid of monoid homs `Levi k m →* ℂˣ`. For each `a`, let $s_a$ be the complex number `(modExp m a : ℂ) / 2`, i.e. `modExp m a` cast to `ℂ` and divided by 2. The factor is a `MonoidHom.comp` (dot notation `.comp`). Its outer map is `detChar (m a) χ` with `χ` the character `absPow k` at exponent $s_a$. Its inner map is the evaluation hom `Pi.evalMonoidHom`, with type family `fun a => GL (m a) k` and index `a`.

## D33. `GlobalTheory.SmGL.deltaHalf_apply`

Kind: `theorem`.

Section variables taken, in this order: explicit `k : Type`; instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α : Type`; implicit `m : α → Type` (`n` is not mentioned, so it is skipped); instances `Fintype α`, `LinearOrder α`, then for every `a` `Fintype (m a)`, then for every `a` `DecidableEq (m a)`. The instances on `n`, and `V`, `W`, are not taken.

Own binder: explicit `g : Levi k m`.

Statement: an equality in `ℂˣ`. The left side is `deltaHalf k m g`, the hom applied to `g`. The right side is the product over all `a : α` (`∏ a, …`) of `absPow k s` applied to `GeneralLinearGroup.det (g a)`, where `s` is `(modExp m a : ℂ) / 2`.

Proof: `simp` with the lemmas `deltaHalf` (unfolding) and `MonoidHom.finsetProd_apply`.

## D34. `GlobalTheory.SmGL.modulus_pos`

Kind: `theorem`.

Section variables taken, in this order: explicit `k`; its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`); implicit `α`; implicit `m : α → Type`; instances `Fintype α`, `LinearOrder α`, then for every `a` `Fintype (m a)` and `DecidableEq (m a)`. This is the same list as D33.

Own binder: explicit `g : Levi k m`.

Statement: `0 < modulus k m g` (in `ℝ`).

Proof (term mode): `Finset.prod_pos`. For each factor, positivity comes from `zpow_pos` applied to `nabs_pos' k _`.

## D35. `GlobalTheory.SmGL.val_deltaHalf`

Kind: `theorem`.

Section variables taken: as in D33. These are explicit `k` with its four instances, then implicit `α`, implicit `m`, then the instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, and for every `a` `DecidableEq (m a)`.

Own binder: explicit `g : Levi k m`.

Statement: an equality in `ℂ`. The left side is the unit `deltaHalf k m g` coerced from `ℂˣ` to `ℂ` (ascription `: ℂ`). The right side is the real square root of `modulus k m g`, written with the prefix `√` and ascribed type `ℝ`, then cast to `ℂ` automatically. In other words, the right side is `((Real.sqrt (modulus k m g) : ℝ) : ℂ)`.

Proof: first rewrite with `deltaHalf_apply`, `Units.coe_prod`, `modulus`, then `Real.sqrt_prod` (nonnegativity of each factor from `zpow_pos (nabs_pos' k _) _`), then `Complex.ofReal_prod`. Next use `Finset.prod_congr rfl` to reduce to one factor. Rewrite the exponent `(modExp m a : ℂ) / 2` as a real number cast to `ℂ`, namely the product of `(modExp m a : ℝ)` and `1 / 2`, by `push_cast; ring`. Finally rewrite with `val_absPow_ofReal`, `Real.sqrt_eq_rpow`, `Real.rpow_mul` (base nonnegative by `nabs_pos'`) and `Real.rpow_intCast`.

## D36. `GlobalTheory.SmGL.isSmoothChar_deltaHalf`

Kind: `theorem`.

Section variables taken: as in D33. These are explicit `k` with its four instances, implicit `α`, implicit `m`, and the instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, and for every `a` `DecidableEq (m a)`. There are no own binders.

Statement: `IsSmoothChar (deltaHalf k m)`. The Levi group carries its product topology.

Proof: `unfold deltaHalf`, then `Finset.prod_induction` with predicate `IsSmoothChar` and multiplicativity `IsSmoothChar.mul`. The unit case is closed by `unfold IsSmoothChar; simp`. For factor `a`, start from `isSmoothChar_of_isUnram (isUnram_absPow k _)`, take its `.detChar`, then `.comp _ (continuous_apply a)`.

## D37. `GlobalTheory.SmGL.IndSp`

Kind: `abbrev`, of type `Type`. It is the space of the normalized parabolic induction. From here on, `k` is implicit (because of `variable {k}`).

Section variables taken, in this order: implicit `k : Type`; instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α` and `n` (both `Type`); implicit `m : α → Type`; instances `Fintype α`, `LinearOrder α`, then for every `a` `Fintype (m a)`, then for every `a` `DecidableEq (m a)`, then `Fintype n`, `DecidableEq n`; implicit `W : Type`; instances `AddCommGroup W`, `Module ℂ W`. `V` is not taken.

Own binders: explicit `e`, of type `(Σ a, m a) ≃ n`, an equivalence from the sigma type of the blocks to `n`; explicit `ρ : Representation ℂ (Levi k m) W`.

Value: the subtype (carrier coercion) of the submodule `smoothPart (ind P σ)`. Here `P` is the subgroup `parab k e` of `GL n k`. `σ` is the representation of `P` obtained as a `MonoidHom.comp` (dot `.comp`). Its outer map is `twist ρ (deltaHalf k m)`, i.e. `ρ` twisted by $\delta^{1/2}$, and its inner map is the projection `leviProj k e` from the parabolic to `Levi k m`.

## D38. `GlobalTheory.SmGL.parInd`

Kind: `def`. It is normalized parabolic induction.

Section variables taken: as in D37. These are implicit `k` with its four instances; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`. `V` is not taken.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`.

Type: a `Representation ℂ (GL n k)` on the space `IndSp e ρ`.

Value: `smInd P σ`, with the same `P` (`parab k e`) and the same `σ` as in D37. That is, `σ` is the `.comp` of `twist ρ (deltaHalf k m)` with `leviProj k e`.

## D39. `GlobalTheory.SmGL.parInd_law`

Kind: `theorem`.

Section variables taken: as in D37. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`; explicit `f : IndSp e ρ`; explicit `p : parab k e` (an element of the subgroup's subtype); explicit `g : GL n k`.

Statement: write `L` for the term `leviProj k e p`. In Lean this term is written out in full both times, with no `let`. The statement is that `f.1.1 (p * g)` equals the scalar `(deltaHalf k m L : ℂ)` acting by `•` on `ρ L (f.1.1 g)`. Here `f.1.1 : GL n k → W` is the underlying function, `p` is coerced into `GL n k` in the product, and the scalar is the unit coerced to `ℂ`.

Proof: the term `f.1.2 p g` (the defining property of the induced space).

## D40. `GlobalTheory.SmGL.parInd_apply`

Kind: `theorem`, tagged `@[simp]`.

Section variables taken: as in D37. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; the six instances on `α`, `m`, `n` in the order `Fintype α`, `LinearOrder α`, `Fintype (m a)`, `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`; explicit `g` and `x`, both of type `GL n k` (one binder group, `g` first); explicit `f : IndSp e ρ`.

Statement: take the element `parInd e ρ g f` and its underlying function (projection `.1.1`), evaluated at `x`. This equals `f.1.1` evaluated at `x * g`.

Proof: `rfl`.

## D41. `GlobalTheory.SmGL.isSmooth_parInd`

Kind: `theorem`.

Section variables taken: as in D37. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`.

Statement: `IsSmooth (parInd e ρ)`.

Proof: `isSmooth_smoothRep _`.

## D42. `GlobalTheory.SmGL.parIndMap`

Kind: `def`. It is functoriality of `parInd`.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` and `W`; instances `AddCommGroup V`, `Module ℂ V`, `AddCommGroup W`, `Module ℂ W` (in that order).

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `ρ`, a `Representation ℂ (Levi k m)` on `V`; implicit `σ`, a `Representation ℂ (Levi k m)` on `W`; explicit `f : ρ.IntertwiningMap σ`.

Type: `(parInd e ρ).IntertwiningMap` targeting `parInd e σ`.

Value: `smIndMap` applied to `compMap (twistMap f _) _`. The source writes the two extra arguments as holes `_`. They elaborate to the character `deltaHalf k m` (for `twistMap`) and the hom `leviProj k e` (for `compMap`).

## D43. `GlobalTheory.SmGL.jacU`

Kind: `def`. It is the unnormalized Jacquet module, as a representation of the Levi, over an arbitrary commutative ring.

Section variables taken, in this order: implicit `α`, `n`; implicit `m : α → Type`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V : Type`; instances `AddCommGroup V`, `Module ℂ V`. `k` is not taken: it is not used, because the ring here is the own binder `R`. `W` is not taken either.

Own binders, in order: implicit `R : Type`; instance `CommRing R`; explicit `e` of type `(Σ a, m a) ≃ n`; explicit `π`, a `Representation ℂ` of `GL n R` on `V`.

Type: `Representation ℂ (Levi R m)` on the space `Jacquet π (unipRad R e)`.

Value: `jacquet`, applied in order to `π`, the subgroup `unipRad R e`, the hom `leviEmb R e`, and the normalizer proof `leviEmb_mem_normalizer R e`.

## D44. `GlobalTheory.SmGL.jac`

Kind: `def`. It is the normalized Jacquet module.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`. `W` is not taken.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `π`, a `Representation ℂ (GL n k)` on `V`.

Type: `Representation ℂ (Levi k m)` on `Jacquet π (unipRad k e)`.

Value: `twist` of `jacU e π` (with `R := k`) by the inverse character `(deltaHalf k m)⁻¹`.

## D45. `GlobalTheory.SmGL.jac_mk`

Kind: `theorem`.

Section variables taken: as in D44. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `π`, a `Representation ℂ (GL n k)` on `V`; explicit `g : Levi k m`; explicit `v : V`.

Statement: apply `jac e π g` to the quotient class `Submodule.Quotient.mk v`. The result equals `c • q`. Here `c` is the inverse `(deltaHalf k m g)⁻¹`, computed in `ℂˣ` (ascription `: ℂˣ`) and then coerced to `ℂ`. And `q` is the class `Submodule.Quotient.mk` of the vector `π (leviEmb k e g) v`.

Proof: `rfl`.

## D46. `GlobalTheory.SmGL.isSmooth_jacU`

Kind: `theorem`.

Section variables taken: as in D44. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `π`, a `Representation ℂ (GL n k)` on `V`; explicit `hπ : IsSmooth π`.

Statement: `IsSmooth (jacU e π)`. Here `jacU` is used at `R := k`.

Proof: `isSmooth_jacquet hπ _ _ _` applied to `continuous_leviEmb k e`.

## D47. `GlobalTheory.SmGL.isSmooth_jac`

Kind: `theorem`.

Section variables taken: as in D44. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `π`, a `Representation ℂ (GL n k)` on `V`; explicit `hπ : IsSmooth π`.

Statement: `IsSmooth (jac e π)`.

Proof: `isSmooth_twist`, applied to `isSmooth_jacU e hπ` and to `.inv` of `isSmoothChar_deltaHalf k`.

## D48. `GlobalTheory.SmGL.jacMap`

Kind: `def`. It is functoriality of `jac`.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` and `W`; instances `AddCommGroup V`, `Module ℂ V`, `AddCommGroup W`, `Module ℂ W`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `π`, a `Representation ℂ (GL n k)` on `V`; implicit `τ`, a `Representation ℂ (GL n k)` on `W`; explicit `f : π.IntertwiningMap τ`.

Type: `(jac e π).IntertwiningMap` targeting `jac e τ`.

Value: `twistMap` with arguments `jacquetMap f _ _ _` and `_`. The holes are filled by unification. For `jacquetMap` they are `unipRad k e`, `leviEmb k e` and `leviEmb_mem_normalizer k e`. The last hole is the character `(deltaHalf k m)⁻¹`.

## D49. `GlobalTheory.SmGL.modExp_opp`

Kind: `theorem`. It is preceded by an `omit … in` command naming the instance binder `∀ a, DecidableEq (m a)`, so that section instance is dropped for this declaration.

Section variables taken, in this order: implicit `α : Type`; implicit `m : α → Type`; instances `Fintype α`, `LinearOrder α`, and for every `a` `Fintype (m a)`. `k` is not mentioned, so it is not taken. `n`, `V`, `W` are not taken.

Own binder: explicit `a : α`.

Statement: an equality in `ℤ`. The left side is `modExp` at the order-dual index type. Its family argument is the lambda `fun a : αᵒᵈ =>` with body `m (OrderDual.ofDual a)`. Its point argument is `OrderDual.toDual a`. The instances for `αᵒᵈ` and for the reindexed family are found automatically. The right side is the negation `-modExp m a`.

Proof: `unfold modExp`, then `rw [neg_sub]`, then `rfl`.

## D50. `GlobalTheory.SmGL.deltaHalf_opp`

Kind: `theorem`.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`. `n`, `V`, `W` are not taken.

Own binder: explicit `g : Levi k m`.

Statement: an equality in `ℂˣ`. The left side is `deltaHalf k` at the reindexed family on the order dual (the lambda `fun a : αᵒᵈ =>` with body `m (OrderDual.ofDual a)`), applied to `g`. Here `g` is accepted as an element of that Levi group by definitional unfolding. The right side is the inverse `(deltaHalf k m g)⁻¹`.

Proof: rewrite the right side with `deltaHalf_apply k g` and `← Finset.prod_inv_distrib`. Then `refine` with `deltaHalf_apply k` at the reindexed family (named argument `m :=`) applied to `g`, chained via `.trans` with `Finset.prod_congr rfl`. For each factor, use an auxiliary `key`: for an integer `z` and a unit `x : kˣ` with `z = -modExp m a`, the value `absPow k s x` with `s` equal to `(z : ℂ) / 2` is the inverse of `absPow k t x` with `t` equal to `(modExp m a : ℂ) / 2`. This is proved by `rintro _ x rfl`, rewriting with `Int.cast_neg`, `neg_div`, `absPow_neg`, then `rfl`. Close with `key _ _` applied to `modExp_opp (m := m) a`.

## D51. `GlobalTheory.SmGL.IndSpLower`

Kind: `abbrev`, of type `Type`. It is the space of induction from the lower parabolic.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`. `V` is not taken.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`.

Value: the subtype of the submodule `smoothPart (ind P σ)`. Here `P` is the lower parabolic `parabLower k e`. `σ` is the `.comp` (`MonoidHom.comp`) of two maps. The outer map is `ρ` twisted by the inverse character, i.e. `twist ρ` applied to `(deltaHalf k m)⁻¹`. The inner map is `leviProjLower k e`.

## D52. `GlobalTheory.SmGL.parIndLower`

Kind: `def`.

Section variables taken: as in D51. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`.

Type: a `Representation ℂ (GL n k)` on `IndSpLower e ρ`.

Value: `smInd P σ`, with `P` equal to `parabLower k e` and `σ` exactly as in D51. That is, `σ` is the `.comp` of the twist of `ρ` by `(deltaHalf k m)⁻¹` with `leviProjLower k e`.

## D53. `GlobalTheory.SmGL.parIndLower_apply`

Kind: `theorem`, tagged `@[simp]`.

Section variables taken: as in D51. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `W` with `AddCommGroup W`, `Module ℂ W`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `ρ : Representation ℂ (Levi k m) W`; explicit `g` and `x`, both of type `GL n k` (one binder group, `g` first); explicit `f : IndSpLower e ρ`.

Statement: take the element `parIndLower e ρ g f` and its underlying function (`.1.1`), evaluated at `x`. This equals `f.1.1` evaluated at `x * g`.

Proof: `rfl`.

## D54. `GlobalTheory.SmGL.jacLower`

Kind: `def`. It is the Jacquet module for the lower unipotent radical, normalized by $\delta^{1/2}$.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`. `W` is not taken.

Own binders: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `π`, a `Representation ℂ (GL n k)` on `V`.

Type: `Representation ℂ (Levi k m)` on `Jacquet π (unipRadLower k e)`.

Value: `twist J (deltaHalf k m)`. This is a twist by `deltaHalf` itself, not its inverse. Here `J` is `jacquet` applied directly (not via `jacU`), in order, to `π`, the subgroup `unipRadLower k e`, the hom `leviEmb k e`, and the proof `leviEmb_mem_normalizer_lower k e`.

## D55. `GlobalTheory.SmGL.jacLower_eq`

Kind: `theorem`.

Section variables taken: as in D54. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; explicit `π`, a `Representation ℂ (GL n k)` on `V`; explicit `g : Levi k m`.

Statement: `jacLower e π g` equals `jac (opp e) π g`. This is an equality of linear endomorphisms of the same Jacquet quotient, since `unipRadLower k e` is by definition `unipRad k (opp e)`. On the right, `jac` is used with index type `αᵒᵈ` and the reindexed family, and `g` is read as an element of that Levi group by definitional unfolding.

Proof: first establish `h`, which says `deltaHalf k m g` equals the inverse of the `deltaHalf` of the reindexed dual family at `g`. It is obtained as `(inv_inv _).symm.trans` composed with `congrArg _` applied to the reversed `deltaHalf_opp g`. Then conclude with `congrArg` applied to `h` and to the function sending `c : ℂˣ` to the scalar `(c : ℂ)` acting by `•` on the endomorphism `jacU (opp e) π g`.

## D56. `GlobalTheory.SmGL.isSmooth_jacLower`

Kind: `theorem`.

Section variables taken: as in D54. These are implicit `k` with its four instances; implicit `α`, `n`, `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)` and `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`; implicit `V` with `AddCommGroup V`, `Module ℂ V`.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `π`, a `Representation ℂ (GL n k)` on `V`; explicit `hπ : IsSmooth π`.

Statement: `IsSmooth (jacLower e π)`.

Proof: `isSmooth_twist`, applied first to `isSmooth_jacquet hπ _ _ _` (applied to `continuous_leviEmb k e`) and then to `isSmoothChar_deltaHalf k` (no `.inv`).

## D57. `GlobalTheory.SmGL.multiProd`

Kind: `def`. It is the parabolically induced product of a family of representations of the blocks.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `α`, `n`; implicit `m`; instances `Fintype α`, `LinearOrder α`, for every `a` `Fintype (m a)`, for every `a` `DecidableEq (m a)`, `Fintype n`, `DecidableEq n`. Neither `V` nor `W` is taken.

Own binders, in order: explicit `e` of type `(Σ a, m a) ≃ n`; implicit `X : α → Type`; instance binders, for every `a`, `AddCommGroup (X a)`, and then for every `a`, `Module ℂ (X a)`; explicit `π`, a dependent function (`∀ a`) whose value at `a : α` is a `Representation ℂ (GL (m a) k)` on `X a`.

No result type is written. The value is `parInd e (piTensor π)`. Its inferred type is a `Representation ℂ (GL n k)` on `IndSp e (piTensor π)`. Here the representation space `W` of `parInd` is instantiated by the tensor product `⨂[ℂ] a, X a`, and `piTensor π` is a representation of the product group, which is `Levi k m` definitionally.

## D58. `GlobalTheory.SmGL.deltaHalf_two`

Kind: `theorem`. It is the first declaration of `section Two`, which declares implicit types `a` and `b` with instances `Fintype a`, `DecidableEq a`, `Fintype b`, `DecidableEq b`.

Section variables taken, in this order: implicit `k` with instances `Field k`, `ValuativeRel k`, `TopologicalSpace k`, `IsNonarchimedeanLocalField k`; implicit `a` and `b` (both `Type`); instances `Fintype a`, `DecidableEq a`, `Fintype b`, `DecidableEq b`. The general `α`, `n`, `m` and their instances, and `V`, `W`, are not taken (the index type here is `Bool`).

Own binder: explicit `g`, of type the product group `GL a k × GL b k`.

Statement: an equality in `ℂˣ`. The left side is `deltaHalf k (Two a b)`, at index type `Bool` with `false < true`, evaluated at `leviTwo k a b g` (the multiplicative equivalence applied to `g`). The right side is the product `A * B` of two factors. The first factor `A` is `absPow k` at exponent `(Fintype.card b : ℂ) / 2`, applied to `GeneralLinearGroup.det g.1`. The second factor `B` is `absPow k` at the exponent written `-x / 2` where `x` is the cast `(Fintype.card a : ℂ)` (negation applied first, then division by 2), applied to `GeneralLinearGroup.det g.2`.

Proof: two auxiliary facts. `h1` says `modExp (Two a b) false` equals `Fintype.card b`. `h2` says `modExp (Two a b) true` equals the negation of `Fintype.card a`, as integers. Both are proved by `simp [modExp, Finset.sum_filter]`. Then `rw` with `deltaHalf_apply`, `Fintype.prod_bool`, `h1`, `h2` and `mul_comm`, followed by `push_cast` and `rfl`.

## D59. `GlobalTheory.SmGL.ind₂`

Kind: `def`, no attributes. It lies in `section Two` (inside `section Local`, after `variable {k}`, so the field is an implicit argument). It has no result-type ascription; the type is inferred from the body (see below).

How section variables enter, for every entry of this part: a `def` (or `abbrev`) takes exactly the section variables that its header or its elaborated body actually uses, and an instance variable is taken only when it is really used, for example found by instance search (an instance variable is NOT pulled in just because its type variable is present). A `theorem` takes the variables its statement mentions, plus every instance variable all of whose variables are taken (unless an `omit … in` drops it). The variables taken always come first, in `variable` order: the field block (`k` and its four instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`), then the block declared before `section Det` (`α`, `n`, `m`, the instances on them, then `V`, `W` and their instances), then the block of `section Two` or of `section Borel`. Own binders follow.

Words used below:
* "the full field prefix": implicit `{k : Type}` followed by the instance arguments `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]`, in that order;
* "the `n`-prefix": implicit `{n : Type}` (alone, since `α` is not taken), then `[Fintype n]` and `[DecidableEq n]`;
* "the `V`-prefix": implicit `{V : Type}`, then `[AddCommGroup V]` and `[Module ℂ V]` (likewise "the `W`-prefix");
* "the two-block prefix": implicit `{a b : Type}`, then `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, `[DecidableEq b]`.

Arguments of `ind₂`, in order: the full field prefix (all four instances are used, because `parInd` needs them through `deltaHalf` and the smooth-induction topology); the `n`-prefix; the `W`-prefix; the two-block prefix; then its own explicit `e : a ⊕ b ≃ n`; then its own explicit `ρ`, a complex representation of the product group `GL a k × GL b k` on `W` (a value of type `Representation ℂ` on that product and `W`). It does not take `α`, `m`, `V`, nor their instances.

Value: parabolic induction `parInd` (implicit and instance arguments inferred; the block index type becomes `Bool` and the block family becomes `Two a b`) applied to the equivalence `two e` and to the representation obtained by precomposing `ρ` with the inverse of the Levi isomorphism, namely `ρ.comp` of the monoid hom underlying `(leviTwo k a b).symm` (written with `.symm.toMonoidHom`). Thus the inferred result type is `Representation ℂ (GL n k)` on the space `IndSp (two e) ρ'`, where $\rho'$ is that precomposed representation of `Levi k (Two a b)` on `W`.

## D60. `GlobalTheory.SmGL.ind₂Lower`

Kind: `def`, no attributes, in `section Two`; no result-type ascription.

Arguments, in order: exactly as for `ind₂` (D59): the full field prefix (all four used, `parIndLower` needs them), the `n`-prefix, the `W`-prefix, the two-block prefix, then explicit `e : a ⊕ b ≃ n` and explicit `ρ`, a complex representation of `GL a k × GL b k` on `W`.

Value: the same expression as for `ind₂`, but with the lower-parabolic induction `parIndLower` in place of `parInd`: `parIndLower` applied to `two e` and to `ρ` precomposed (via `ρ.comp`) with the monoid hom of the inverse equivalence `(leviTwo k a b).symm`. The inferred result type is `Representation ℂ (GL n k)` on `IndSpLower (two e) ρ'`, with $\rho'$ as in D59.

## D61. `GlobalTheory.SmGL.jacU₂`

Kind: `def`, no attributes, in `section Two`, with an explicit result type.

Arguments, in order: implicit `{k : Type}` with ONLY the instance `[Field k]` (the other three field instances are not used: `jacU` works over any commutative ring and needs no topology); the `n`-prefix; the `V`-prefix; the two-block prefix; then explicit `e : a ⊕ b ≃ n`; then explicit `π`, a representation of type `Representation ℂ (GL n k) V`.

Result type: a complex representation of the product group `GL a k × GL b k` on the Jacquet module `Jacquet π (unipRad k (two e))` (coinvariants of `π` for the unipotent radical of the upper block parabolic attached to `two e`).

Value: the unnormalized Jacquet module `jacU (two e) π` (its ring argument is `k`, inferred), composed (`.comp`, i.e. `MonoidHom.comp`) with the monoid hom underlying the Levi isomorphism `leviTwo k a b` itself (not its inverse), i.e. with `(leviTwo k a b).toMonoidHom`.

## D62. `GlobalTheory.SmGL.jac₂`

Kind: `def`, no attributes, in `section Two`, explicit result type.

Arguments, in order: the full field prefix (all four instances, since `jac` twists by `deltaHalf`, which uses the absolute value); the `n`-prefix; the `V`-prefix; the two-block prefix; explicit `e : a ⊕ b ≃ n`; explicit `π` of type `Representation ℂ (GL n k) V`.

Result type: identical to that of `jacU₂` (D61): a complex representation of `GL a k × GL b k` on `Jacquet π (unipRad k (two e))`.

Value: the normalized Jacquet module `jac (two e) π`, composed via `.comp` with `(leviTwo k a b).toMonoidHom`.

## D63. `GlobalTheory.SmGL.jac₂Lower`

Kind: `def`, no attributes, in `section Two`, explicit result type.

Arguments, in order: the full field prefix (all four used, via `deltaHalf` inside `jacLower`); the `n`-prefix; the `V`-prefix; the two-block prefix; explicit `e : a ⊕ b ≃ n`; explicit `π` of type `Representation ℂ (GL n k) V`.

Result type: a complex representation of `GL a k × GL b k` on the lower Jacquet module, namely `Jacquet π` of the subgroup `unipRadLower k (two e)`.

Value: `jacLower (two e) π`, composed via `.comp` with `(leviTwo k a b).toMonoidHom`.

## D64. `GlobalTheory.SmGL.isSmooth_jac₂`

Kind: `theorem`, in `section Two`.

Arguments, in order (the statement mentions `k`, `n`, `V`, `a`, `b`, so all their instances come along): the full field prefix; the `n`-prefix; the `V`-prefix; the two-block prefix; explicit `e : a ⊕ b ≃ n`; IMPLICIT `{π}` of type `Representation ℂ (GL n k) V`; explicit hypothesis `hπ : IsSmooth π`.

Statement: `IsSmooth (jac₂ e π)`, i.e. the two-block normalized Jacquet module of a smooth representation is smooth (for the product topology on `GL a k × GL b k`).

Proof: one term: the lemma `isSmooth_comp` applied to `isSmooth_jac _ hπ` (smoothness of `jac`), a placeholder `_` for the hom, and the continuity fact `continuous_leviTwo k`.

## D65. `GlobalTheory.SmGL.isSmooth_jac₂Lower`

Kind: `theorem`, in `section Two`.

Arguments, in order: the same as D64: full field prefix, `n`-prefix, `V`-prefix, two-block prefix, explicit `e : a ⊕ b ≃ n`, implicit `{π}` of type `Representation ℂ (GL n k) V`, explicit `hπ : IsSmooth π`.

Statement: `IsSmooth (jac₂Lower e π)`.

Proof: `isSmooth_comp` applied to `isSmooth_jacLower _ hπ`, `_`, and `continuous_leviTwo k`.

## D66. `GlobalTheory.SmGL.prod₂`

Kind: `def`, no attributes, in `section Two`; no result-type ascription.

Arguments, in order: the full field prefix (all four used through `ind₂`); then implicit `{V W : Type}` followed by `[AddCommGroup V]`, `[Module ℂ V]`, `[AddCommGroup W]`, `[Module ℂ W]` (the `V`-prefix and `W`-prefix merged in variable order); NOT `n`, `a`, `b` (they are instantiated by concrete `Fin` types) nor `α`, `m`; then own implicit `{r t : ℕ}`; own explicit `π₁`, a representation over `ℂ` of the group `GL (Fin r) k` on `V`; own explicit `π₂`, a representation over `ℂ` of `GL (Fin t) k` on `W`.

Value: `ind₂` (D59) applied to the standard equivalence `stdSum` built from the proof `rfl` typed as `r + t = r + t` (so its implicit `N` is `r + t`, giving `Fin r ⊕ Fin t ≃ Fin (r + t)`), and to the external tensor product `extTensor π₁ π₂` (a representation of `GL (Fin r) k × GL (Fin t) k` on the tensor product of `V` and `W` over `ℂ`). Hence the inferred result type is a complex representation of `GL (Fin (r + t)) k` on the corresponding `IndSp` space: the product $\pi_1\times\pi_2$ (parabolic induction from the $(r,t)$ block parabolic).

## D67. `GlobalTheory.SmGL.isSmooth_prod₂`

Kind: `theorem`, in `section Two`.

Arguments, in order: the full field prefix; implicit `{V W : Type}` with `[AddCommGroup V]`, `[Module ℂ V]`, `[AddCommGroup W]`, `[Module ℂ W]`; own implicit `{r t : ℕ}`; own explicit `π₁`, a representation over `ℂ` of the group `GL (Fin r) k` on `V`; own explicit `π₂`, a representation over `ℂ` of `GL (Fin t) k` on `W`. (No `n`, no `a`, `b`.)

Statement: `IsSmooth (prod₂ π₁ π₂)`.

Proof: term `isSmooth_parInd _ _` (parabolic induction is always smooth; `prod₂` unfolds to a `parInd`).

## D68. `GlobalTheory.SmGL.jac₂_detRep`

Kind: `theorem`, in `section Two` (last declaration before `end Two`).

Arguments, in order: the full field prefix; the `n`-prefix; NO `V` or `W` (the representation lives on `ℂ`); the two-block prefix; then own explicit arguments `e : a ⊕ b ≃ n`; `χ : kˣ →* ℂˣ`; `g : GL a k × GL b k`; and `x`, an element of the Jacquet module `Jacquet` of `detRep n χ` for the subgroup `unipRad k (two e)` (here `detRep`'s implicit ring is `k`).

Statement: `jac₂ e (detRep n χ) g x` equals `c • x`, where `c` is the coercion to `ℂ` of the following product in `ℂˣ` (the product is ascribed type `ℂˣ`, then cast to `ℂ`): first factor `detChar a` applied to the character `χ * absPow k s₁` and evaluated at `g.1`, where $s_1$ is the complex number `-(Fintype.card b : ℂ)` divided by `2` (written with the minus sign before the cast, as `-(…) / 2`); times second factor `detChar b` applied to the character `χ * absPow k s₂` and evaluated at `g.2`, where $s_2$ is `(Fintype.card a : ℂ)` divided by `2`. The products `χ * absPow k s` are pointwise products of monoid homs. In formulas: on the Jacquet module of $\chi\circ\det$, $(g_1,g_2)$ acts by $\chi(\det g_1)\,|\det g_1|^{-\#b/2}\cdot\chi(\det g_2)\,|\det g_2|^{\#a/2}$.

Proof sketch: write `x` as the class of some `v` (`Submodule.Quotient.mk_surjective`); apply `jac_mk` to `two e`, `detRep n χ`, `leviTwo k a b g`, `v`; compute that `detRep n χ` at the embedded Levi element scales `v` by `χ (det g.1) * χ (det g.2)`, using `map_mul`, `det_emb₂ k e g` and `ofChar_apply`; rewrite with `Submodule.Quotient.mk_smul`, `smul_smul` and `deltaHalf_two`; then reduce to an identity of units, closed by `simp only` with the lemmas `detChar_apply`; `MonoidHom.mul_apply`; `neg_div`; `absPow_neg`; `MonoidHom.inv_apply`; `mul_inv`; `inv_inv`, followed by commutativity/associativity rewriting.

## D69. `GlobalTheory.SmGL.twKer_detRep`

Kind: `theorem`, after `end Two` (still in `section Local`).

Arguments, in order: the statement does not mention `k`, `V` or `W`; it mentions `α`, `n`, `m` through `e`. So it takes implicit `{α n : Type}`, implicit `{m : α → Type}`, then `[Fintype α]`, `[LinearOrder α]`, the family instances `[∀ a, Fintype (m a)]` and `[∀ a, DecidableEq (m a)]`, then `[Fintype n]`, `[DecidableEq n]`; then its own implicit `{R : Type}` and `[CommRing R]` (there is no section variable `R` here); then own explicit `e`, an equivalence `(Σ a, m a) ≃ n`; own explicit `χ : Rˣ →* ℂˣ`.

Statement: the twisted kernel `twKer` of `detRep n χ` (a representation of `GL n R` on `ℂ`) for the subgroup `unipRad R e` and the trivial character `1` is the zero submodule `⊥`. Equivalently the Jacquet module of a character of $\det$ is the whole line.

Proof sketch: by `Submodule.span_eq_bot` it suffices that each generator vanishes; a generator has the form $\pi(u)v - v$ for `u` in the unipotent radical; `simp` with `detRep` and `det_eq_one_of_mem_unipRad R u.2` (the determinant of `u` is one) kills it.

## D70. `GlobalTheory.SmGL.IsCuspidal`

Kind: `def`, no attributes, result type `Prop`.

Arguments, in order: implicit `{k : Type}` with only the instances `[Field k]` and `[TopologicalSpace k]` (the body uses the topology on `GL n k` for `IsSmooth`, but never `ValuativeRel` nor `IsNonarchimedeanLocalField`, so those two are not taken); the `n`-prefix; the `V`-prefix; then explicit `π` of type `Representation ℂ (GL n k) V`.

Value: the conjunction of `IsSmooth π` and the following: for every `s : ℕ`, every `d : Fin s → ℕ` and every equivalence `e` from the sigma type `Σ a, Fin (d a)` to `n` (three binders of one `∀`, in that order), if `unipRad k e ≠ ⊥` then `Subsingleton (Jacquet π (unipRad k e))`. In words: π is smooth and all its Jacquet modules for proper standard parabolics (indexed by compositions `d`) vanish.

## D71. `GlobalTheory.SmGL.IsCuspSupport`

Kind: `def`, no attributes, result type `Prop`.

Arguments, in order: the full field prefix (all four used, through `multiProd`); the `n`-prefix; the `V`-prefix; then own arguments: explicit `π` of type `Representation ℂ (GL n k) V`; implicit `{s : ℕ}`; explicit `d : Fin s → ℕ`; implicit `{X : Fin s → Type}`; instance argument (square brackets) `∀ a, AddCommGroup (X a)`; instance argument `∀ a, Module ℂ (X a)`; explicit `σ`, a dependent family giving for each `a` a representation of `GL (Fin (d a)) k` on `X a` over `ℂ`.

Value: a three-fold conjunction (right-nested): (1) `π.IsIrreducible`; (2) for every `a`, `0 < d a` and `(σ a).IsIrreducible` and `IsCuspidal (σ a)` (D70), as a right-nested conjunction; (3) there exists `e`, an equivalence from `Σ a, Fin (d a)` to `n`, such that `IsSubquotient π (multiProd e σ)`, i.e. π is a subquotient of the parabolic induction of the external tensor product of the σ's along `e`.

## D72. `GlobalTheory.SmGL.InSupport`

Kind: `def`, no attributes, result type `Prop`.

Arguments, in order: the full field prefix (used via `jac`); the `n`-prefix; the `V`-prefix; explicit `π` of type `Representation ℂ (GL n k) V`; explicit `χ : kˣ →* ℂˣ`.

Value: there exist (one `∃` with four binders, in this order) `s : ℕ`, `d : Fin s → ℕ`, `e` an equivalence from `Σ a, Fin (d a)` to `n`, and `a : Fin s` such that `d a = 1` and there exist (second `∃`, four binders) a type `Y : Type`, an anonymous `AddCommGroup Y` instance `_`, an anonymous `Module ℂ Y` instance `_`, and `σ`, a representation over `ℂ` of the Levi group `Levi k` of the block family `fun a => Fin (d a)` on `Y`, such that (right-nested conjunction) `σ.IsIrreducible`, `IsSubquotient σ (jac e π)` (σ is a subquotient of the normalized Jacquet module), and for all `g` in `GL (Fin (d a)) k` and all `y : Y` (one `∀` with two binders), the action of σ at `Pi.mulSingle a g` (the Levi element equal to `g` in block `a` and `1` elsewhere) on `y` equals `y` scaled by the coercion to `ℂ` of `χ (GeneralLinearGroup.det g)`. In words: χ occurs as the character on a size-one block of some irreducible subquotient of some Jacquet module of π.

## D73. `GlobalTheory.SmGL.modulus_torus`

Kind: `theorem`, first declaration of `section Borel` (whose `variable [LinearOrder n]` refers to the section `n`).

Arguments, in order: the full field prefix (k is mentioned); NO section variable of the α/n block and not the section's `[LinearOrder n]`, because the theorem binds its own `n`, which shadows the section one; then its own implicit `{n : Type}`, own instances `[Fintype n]` and `[LinearOrder n]` (no `DecidableEq n` binder); own explicit `t : n → kˣ`.

Statement: `modulus k` (explicit `k`) for the block family `fun _ : n => Unit` (all blocks of size one), evaluated at `leviTorus k n t`, equals the double product over all `i` and over those `j` with `i < j` (written `∏ i, ∏ j with i < j, …`) of `nabs k` of the quotient `t i / t j`. That is, $\delta_B(t)=\prod_{i<j}|t_i/t_j|$.

Proof sketch: the determinant of each block of `leviTorus k n t` is `t i` (from the `left_inv` field of `leviTorus k n`); `nabs` turns quotients into quotients; `simp only` unfolding `modulus` and `modExp` with these facts, `Finset.prod_div_distrib`, `Fintype.card_unique`, sum of constants, `zpow_sub₀` (positivity from `nabs_pos'`), `zpow_natCast`, `Finset.prod_const`; then `congr 1`, rewrite back with `Finset.prod_const` and `Finset.prod_filter`, and finish with `Finset.prod_comm`.

## D74. `GlobalTheory.SmGL.indB`

Kind: `def`, no attributes, in `section Borel`; no result-type ascription.

Arguments, in order: the full field prefix (used by `parInd`); the `n`-prefix; the `W`-prefix; then the Borel section instance `[LinearOrder n]` (it comes after the W instances, following `variable` order); then explicit `ρ`, a complex representation of the torus `n → kˣ` on `W`.

Value: `parInd` applied to `points n` (the equivalence from `Σ _ : n, Unit` to `n`) and to `ρ` precomposed (`ρ.comp`) with the monoid hom of the inverse equivalence `(leviTorus k n).symm`. The inferred result type is `Representation ℂ (GL n k)` on the space `IndSp (points n) ρ'`, with $\rho'$ that precomposed representation of the Levi `Levi k (fun _ : n => Unit)`. This is normalized induction from the Borel.

## D75. `GlobalTheory.SmGL.jacBU`

Kind: `def`, no attributes, in `section Borel`, explicit result type.

Arguments, in order: implicit `{k : Type}` with ONLY `[Field k]` (no topology or valuation is used); the `n`-prefix; the `V`-prefix; the instance `[LinearOrder n]` from `section Borel`; explicit `π` of type `Representation ℂ (GL n k) V`.

Result type: a complex representation of the torus `n → kˣ` on `Jacquet π (unipB k n)` (coinvariants for the upper unipotent subgroup of the Borel).

Value: `jacU (points n) π`, composed (`.comp`) with the monoid hom underlying `leviTorus k n` (that is `(leviTorus k n).toMonoidHom`). (The target `Jacquet π (unipB k n)` agrees definitionally with the Jacquet module for `unipRad k (points n)`.)

## D76. `GlobalTheory.SmGL.jacB`

Kind: `def`, no attributes, in `section Borel`, explicit result type.

Arguments, in order: the full field prefix (used via `jac`, which twists by `deltaHalf`); the `n`-prefix; the `V`-prefix; `[LinearOrder n]`; explicit `π` of type `Representation ℂ (GL n k) V`.

Result type: same as D75, a complex representation of `n → kˣ` on `Jacquet π (unipB k n)`.

Value: `jac (points n) π` composed via `.comp` with `(leviTorus k n).toMonoidHom`.

## D77. `GlobalTheory.SmGL.jacBU_mk`

Kind: `theorem`, preceded by an `omit … in` command that drops the three instances `[ValuativeRel k]`, `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]`.

Arguments, in order: implicit `{k : Type}` and only `[Field k]` (the other three are omitted); the `n`-prefix; the `V`-prefix; `[LinearOrder n]`; then own explicit `π` of type `Representation ℂ (GL n k) V`, explicit `t : n → kˣ`, explicit `v : V`.

Statement: `jacBU π t` (D75) applied to the class `Submodule.Quotient.mk v` equals `Submodule.Quotient.mk` of `π (diagT k n t) v`, i.e. the torus element acts on the class of `v` as the diagonal matrix with entries `t i` acts on `v`.

Proof: `rfl`.

## D78. `GlobalTheory.SmGL.isSmooth_jacBU`

Kind: `theorem`, in `section Borel` (no `omit`).

Arguments, in order: the full field prefix; the `n`-prefix; the `V`-prefix; `[LinearOrder n]`; IMPLICIT `{π}` of type `Representation ℂ (GL n k) V`; explicit `hπ : IsSmooth π`.

Statement: `IsSmooth (jacBU π)` (product topology on `n → kˣ`).

Proof: `isSmooth_comp` applied to `isSmooth_jacU _ hπ`, `_`, and `continuous_leviTorus k n`.

## D79. `GlobalTheory.SmGL.isSmooth_jacB`

Kind: `theorem`, in `section Borel`.

Arguments, in order: same as D78 (full field prefix, `n`-prefix, `V`-prefix, `[LinearOrder n]`, implicit `{π}` of type `Representation ℂ (GL n k) V`, explicit `hπ : IsSmooth π`).

Statement: `IsSmooth (jacB π)`.

Proof: `isSmooth_comp` applied to `isSmooth_jac _ hπ`, `_`, and `continuous_leviTorus k n`.

## D80. `GlobalTheory.SmGL.prinSeries`

Kind: `def`, no attributes, in `section Borel`, a one-liner without result-type ascription.

Arguments, in order: the full field prefix (used via `indB`); the `n`-prefix; `[LinearOrder n]`; NO `V`/`W` (the representation space is `ℂ`); then explicit `χ : n → kˣ →* ℂˣ`, a family of characters of $k^\times$ indexed by `n`.

Value: `indB` (D74) applied to `ofChar (torusChar χ)`, the one-dimensional representation of the torus `n → kˣ` given by the character $t\mapsto\prod_i\chi_i(t_i)$. Its inferred type is `Representation ℂ (GL n k)` on the `IndSp` space for `points n` and that character precomposed with the inverse of `leviTorus k n`: the (normalized) principal series $\mathrm{Ind}_B^G(\chi)$.

## D81. `GlobalTheory.SmGL.iwahori`

Kind: `def` (inside the file-wide `noncomputable section`; no attributes). It is the first declaration after the command `variable (k n)` in `section Borel`, so from here on the section variables `k` and `n` are explicit.

Arguments, all of them section variables, in this order: the explicit field `(k : Type)`; the instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; the explicit index type `(n : Type)`; then the instances `[Fintype n]`, `[DecidableEq n]` and (from the `section Borel` variable line) `[LinearOrder n]`. The variables `α`, `m`, `V`, `W` and their instances are not used. There are no own binders.

Type: `Subgroup (GL n k)`.

Value: the Iwahori subgroup. Write $\rho$ for `GeneralLinearGroup.map` applied (with the named argument `(n := n)`) to the residue map `IsLocalRing.residue 𝒪[k]`, a group hom from `GL n 𝒪[k]` to `GL n 𝓀[k]`, and write $\iota$ for `GeneralLinearGroup.map` applied (again with `(n := n)`) to the inclusion `algebraMap 𝒪[k] k`, a hom from `GL n 𝒪[k]` to `GL n k`. Then the value is the image under $\iota$ of the preimage under $\rho$ of the residual Borel subgroup `borel 𝓀[k] n`; in dot notation it is `.comap` of that Borel along $\rho$, followed by `.map` along $\iota$. (Here `borel` is `GlobalTheory.SmGL.borel`, the upper-triangular parabolic attached to `points n`, and `GeneralLinearGroup` is `Matrix.GeneralLinearGroup`, available via `open Matrix`.)

## D82. `GlobalTheory.SmGL.torusO`

Kind: `def` defined with `where` (structure-instance syntax for a `Subgroup`); no attributes.

Arguments: from the section only `k` and its instances are used: explicit `(k : Type)`, then `[Field k]`, `[ValuativeRel k]` (only these two field instances: the body needs just the valuation, through `valuation k` or `KO`/`torusO`, so `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]` are not taken). Then its own explicit binder `(n : Type)`. This binder shadows the section variable `n`, so the section `n` and its instances (`Fintype`, `DecidableEq`, `LinearOrder`) are NOT included; the own `n` has no instance arguments at all.

Type: `Subgroup (n → kˣ)` (the subgroup of "integral units" of the diagonal torus, viewed as functions $n \to k^\times$).

Fields, in source order:
- `carrier` is the set of `t` such that for every `i`, the valuation `valuation k` of the coercion `(t i : k)` equals `1`; i.e. the set-builder `{t | ∀ i, ...}` with that condition.
- `one_mem'` is proved `by simp`.
- `mul_mem'`: `intro s t hs ht i` and then `simp` using the two facts `hs i` and `ht i`.
- `inv_mem'`: `intro t ht i` and then `simp` using `ht i`.

## D83. `GlobalTheory.SmGL.iwahori_le_KO`

Kind: `theorem`.

Arguments (all section variables, explicit `k` and `n` because of `variable (k n)`): `(k : Type)`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`, `(n : Type)`, `[Fintype n]`, `[DecidableEq n]`, `[LinearOrder n]`. No own binders.

Statement: `iwahori k n ≤ KO k n`, where `KO` is `GlobalTheory.SplitWeil.KO` (the range of `GL n 𝒪[k]` in `GL n k`).

Proof: the term `Subgroup.map_le_range _ _` (the image of any subgroup under a hom lies in the range).

## D84. `GlobalTheory.SmGL.KOne_le_iwahori`

Kind: `theorem`.

Arguments: exactly as in D83: `(k : Type)`, its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`), `(n : Type)`, `[Fintype n]`, `[DecidableEq n]`, `[LinearOrder n]`; no own binders.

Statement: `KOne k n ≤ iwahori k n`, with `KOne` being `GlobalTheory.SplitWeil.KOne` (image of the kernel of reduction).

Proof: term-mode `Subgroup.map_mono` applied to a function taking `g` and `hg` (membership of g in the kernel); inside, `rw` with `Subgroup.mem_comap` and with the kernel fact `MonoidHom.mem_ker.1 hg` (so the reduction of g is 1), then `exact one_mem _`.

## D85. `GlobalTheory.SmGL.mem_iwahori`

Kind: `theorem`. It comes after `variable {k n}`, so `k` and `n` are implicit again.

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`, `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `[LinearOrder n]`; then own implicit binder `{g : GL n k}`.

Statement: an iff. Left side: `g ∈ iwahori k n`. Right side: a conjunction of `g ∈ KO k n` and of the condition: for all `i j` (in `n`), if `j < i` then the valuation `valuation k` of the entry `(g : Matrix n n k) i j` is `< 1` (strictly below the diagonal the entries lie in the maximal ideal).

Proof sketch: first an auxiliary `key`: for every `x` in `𝒪[k]`, the residue `IsLocalRing.residue 𝒪[k] x` is `0` iff the valuation of `algebraMap 𝒪[k] k x` is `< 1`; proved by rewriting with `IsLocalRing.residue_eq_zero_iff`, `IsLocalRing.mem_maximalIdeal`, `mem_nonunits_iff` and the `isUnit_iff_valuation_eq_one` lemma of `Valuation.integer.integers (valuation k)`, then the two directions use `lt_of_le_of_ne x.2` and `.ne`. Then `constructor`; forward: `rintro ⟨h, hh, rfl⟩` and combine `⟨h, rfl⟩` with `key` and `mem_borel`; backward: `rintro` the KO witness and conditions, and rebuild the map/comap membership via `mem_borel` and `key`.

## D86. `GlobalTheory.SmGL.diagT_mem_iwahori`

Kind: `theorem`.

Arguments: section variables `{k : Type}` with its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`), `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `[LinearOrder n]`; own binders `{t : n → kˣ}` and the explicit hypothesis `(ht : t ∈ torusO k n)`.

Statement: `diagT k n t ∈ iwahori k n` (the diagonal matrix with entries `t i` lies in the Iwahori subgroup).

Proof sketch: define `u : n → 𝒪[k]ˣ` whose `i`-th unit has value `t i` (integral since its valuation is 1, via `(ht i).le`) and inverse `(t i)⁻¹` (integral via `(inv_mem ht i).le`), unit axioms by `Subtype.ext` of `mul_inv`/`inv_mul`. Then apply `mem_iwahori.2` with the KO-witness `diagT _ n u`: equality checked entrywise (`ext i j`, `val_diagT` twice, `diagonal_apply`, `split_ifs`, `rfl`/`simp`); the strictly-lower entries vanish by `val_diagT` and `diagonal_apply_ne _ hij.ne'`, then `simp`.

## D87. `GlobalTheory.SmGL.iwahoriProj`

Kind: `def`.

Arguments: section variables in order `{k : Type}`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`, `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `{V : Type}`, `[AddCommGroup V]`, `[Module ℂ V]`, `[LinearOrder n]` (the last comes from the `section Borel` variable line, hence after the `V` instances); then the own explicit binder `π` of type `Representation ℂ (GL n k) V`.

Type: a ℂ-linear map (`→ₗ[ℂ]`) from the Iwahori-fixed vectors `fixed π (iwahori k n)` to the `torusO`-fixed vectors of the unnormalised Borel Jacquet module, namely `fixed (jacBU π) (torusO k n)` (both are submodules coerced to types).

Value: the restriction (`LinearMap.restrict`) of the quotient map `Submodule.mkQ` of the submodule `twKer π (unipB k n) 1` (whose quotient is `Jacquet π (unipB k n)`); i.e. dot-notation `.mkQ.restrict` on that submodule, applied to a proof that fixed vectors map to fixed vectors. That proof is `fun v hv t => by ...`: first `have h` saying `π (diagT k n t) v = v`, obtained `by simpa using` `hv` applied to the pair `⟨_, diagT_mem_iwahori t.2⟩`; then `show` the goal as `jacBU π t` applied to `Submodule.Quotient.mk v` being equal to `_`, `rw` with `jacBU_mk` and `h`, and close with `simp`.

## D88. `GlobalTheory.SmGL.jacBUFixed`

Kind: `def`.

Arguments: section variables in this order (unlike D87, the field `{k}` comes with only `[Field k]` and `[ValuativeRel k]`, `{n}`, `[Fintype n]`, `[DecidableEq n]`, `{V}`, `[AddCommGroup V]`, `[Module ℂ V]`, `[LinearOrder n]`), then own explicit `π` of type `Representation ℂ (GL n k) V`.

Type: `Representation ℂ (n → kˣ)` on the space `fixed (jacBU π) (torusO k n)`.

Value: `onFixed` applied to `jacBU π`, the subgroup `torusO k n`, the hom `MonoidHom.id _` (so `M` is the torus itself), and as normaliser proof, for each element, a tactic proof that rewrites with `Subgroup.normalizer_eq_top` and then closes by `trivial` (the torus is commutative, so every element normalises `torusO`).

## D89. `GlobalTheory.SmGL.expMult`

Kind: `def`. (The `omit [LinearOrder n] in` at line 519 comes AFTER this declaration, so it does not affect it.)

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]` (only these two field instances: the body needs just the valuation, through `valuation k` or `KO`/`torusO`, so `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]` are not taken), `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `{V : Type}`, `[AddCommGroup V]`, `[Module ℂ V]`, `[LinearOrder n]`; own explicit binders `π` of type `Representation ℂ (GL n k) V` and `χ` of type `(n → kˣ) →* ℂˣ` (a character of the torus).

Type: `ℕ∞`.

Value: the Jordan–Hölder multiplicity `jhMult` of the character representation `ofChar χ` in `jacBUFixed π`, i.e. `jhMult (ofChar χ) (jacBUFixed π)`.

## D90. `GlobalTheory.SmGL.IsSpherical`

Kind: `def`, preceded by `omit [LinearOrder n] in`, so it does NOT take the `LinearOrder n` instance.

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]` (only these two field instances: the body needs just the valuation, through `valuation k` or `KO`/`torusO`, so `[TopologicalSpace k]` and `[IsNonarchimedeanLocalField k]` are not taken), `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `{V : Type}`, `[AddCommGroup V]`, `[Module ℂ V]`; own explicit `π` of type `Representation ℂ (GL n k) V`.

Type: `Prop`.

Value: `IsSphericalFor π (KO k n)` (π has a nonzero vector fixed by the maximal compact `KO k n`).

## D91. `GlobalTheory.SmGL.HasSatake`

Kind: `def` (the `omit` of D90 no longer applies, so `LinearOrder n` is back).

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`, `{n : Type}`, `[Fintype n]`, `[DecidableEq n]`, `{V : Type}`, `[AddCommGroup V]`, `[Module ℂ V]`, `[LinearOrder n]`; own explicit binders `π` of type `Representation ℂ (GL n k) V` and `(α : n → ℂˣ)`. The own `α` shadows the section variable `α`, so the section `α`, `m` and their instances are not included.

Type: `Prop`.

Value: the three-fold conjunction (right-nested `∧`) of
1. `π.IsIrreducible`;
2. `IsSpherical π`;
3. `IsSubquotient π` of the unramified principal series `prinSeries` applied to the family `fun i => unrChar k (α i)` (the unramified characters with Satake parameters `α i`).

## D92. `GlobalTheory.SmGL.detLevi`

Kind: `def`. This is in `section Examples` (after `end Borel` and `end Local`), which has `open Matrix` and a fresh variable block: `{k : Type}` with instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`; then `{α n : Type}`, `{m : α → Type}`, `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`. (No `V`, `W`, and no `LinearOrder n` in this section.)

Arguments: all of those section variables, in the order just listed (`{k}`, four instances, `{α}`, `{n}`, `{m}`, `[Fintype α]`, `[LinearOrder α]`, the two `m`-instances, `[Fintype n]`, `[DecidableEq n]`); then own explicit binders `e` of type `(Σ a, m a) ≃ n` and `(χ : kˣ →* ℂˣ)`.

Type: `Levi k m →* ℂˣ`.

Value: the pointwise product (in the commutative group of homs into `ℂˣ`) of the composite of `detChar n χ` with `leviEmb k e` (via `MonoidHom.comp`) with the inverse `(deltaHalf k m)⁻¹`. So $g \mapsto \chi(\det(\text{leviEmb}(g)))\,\delta^{-1/2}(g)$.

## D93. `GlobalTheory.SmGL.detLevi_apply`

Kind: `theorem`.

Arguments: all the `section Examples` variables in order (`{k}` and its four instances, `{α n : Type}`, `{m : α → Type}`, `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`); own explicit binders `e` of type `(Σ a, m a) ≃ n`, `(χ : kˣ →* ℂˣ)`, `(g : Levi k m)`.

Statement (equality in `ℂˣ`): `detLevi e χ g` equals the finite product `∏ a, ...` over all `a : α` of the character $\chi \cdot$ `absPow k` $s_a$ evaluated at `GeneralLinearGroup.det (g a)`, where $s_a = -(\uparrow(\text{modExp } m\ a) : ℂ) / 2$ (negate the complex cast of `modExp m a`, then divide by 2). The product of characters is the `MonoidHom` product `χ * absPow k s_a`, applied to the determinant.

Proof: a single `simp` call unfolding `detLevi` and using `det_leviEmb`, `deltaHalf_apply`, then `neg_div` and `absPow_neg`, and also `Finset.prod_mul_distrib`.

## D94. `GlobalTheory.SmGL.isSubquotient_jac_detRep`

Kind: `theorem`.

Arguments: all `section Examples` variables (same list and order as D93); own explicit `e` of type `(Σ a, m a) ≃ n` and `(χ : kˣ →* ℂˣ)`.

Statement: `IsSubquotient (ofChar (detLevi e χ))` of `jac e (detRep n χ)`: the character `detLevi e χ` is a subquotient of the normalised Jacquet module of the one-dimensional representation `detRep n χ`.

Proof sketch: `refine .of_surjective` (i.e. `IsSubquotient.of_surjective`) with the intertwining map whose linear part is `Submodule.liftQ` of the submodule `twKer (detRep n χ)` at `unipRad k e` and `1`, applied to `LinearMap.id` (side condition: `rw [twKer_detRep]; exact bot_le`), surjectivity being witnessed for each `x` by the class `Submodule.Quotient.mk x` together with `rfl`. Equivariance: `Submodule.linearMap_qext` plus `LinearMap.ext`, then `show` the scalar identity saying that the inverse of `deltaHalf k m g` (cast to `ℂ`) times `detRep n χ` applied at `leviEmb k e g` to `v` equals `ofChar (detLevi e χ) g v`, closed by `simp` with `detRep`, `detLevi`, `mul_comm`, `mul_left_comm`.

## D95. `GlobalTheory.SmGL.isSubquotient_detRep_parInd`

Kind: `theorem`.

Arguments: all `section Examples` variables (as in D93); own binders `e` of type `(Σ a, m a) ≃ n` explicit, `{χ : kˣ →* ℂˣ}` implicit, `(hχ : IsSmoothChar χ)` explicit.

Statement: `IsSubquotient (detRep n χ)` of `parInd e (ofChar (detLevi e χ))`: the character $\chi\circ\det$ is a subquotient of the parabolic induction of the Levi character `detLevi e χ`.

Proof sketch: define a ℂ-linear map `f` from `ℂ` to `IndSp e (ofChar (detLevi e χ))` sending `c` to the function `g ↦ (detChar n χ g : ℂ) * c`. The induction law holds because the determinant of `leviEmb k e (leviProj k e p)` equals that of `p` (by `det_leviEmb`, `det_parab`), followed by `simp` with `detLevi`, `mul_assoc`, `mul_left_comm`. Smoothness via `mem_smoothPart_of_nhds`: the kernel of `detChar n χ` is open (`hχ.detChar`) and contains 1, and for `g` in it right translation by `g` fixes the function (`map_mul`, `mul_one`). Additivity and homogeneity from `mul_add` and `mul_left_comm`. Then `refine .of_injective ⟨f, _⟩ _`: equivariance by extensionality (`simp` with `detRep`, `mul_assoc`), and injectivity by evaluating the underlying functions at `1` (`simpa [f]`).

## D96. `GlobalTheory.SmGL.modExp_fin`

Kind: `theorem`.

Arguments: NO section variables are used (none of `k`, `α`, `n`, `m` occurs). Own binders in order: `{N : ℕ}` implicit; `(X : Fin N → Type)` explicit; instance `[∀ i, Fintype (X i)]`; hypothesis `hX` saying that for every index `i` one has `Fintype.card (X i) = 1`; and `(i : Fin N)` explicit.

Statement (in `ℤ`): `modExp X i` equals $N - 1 - 2 i$, written with casts as `(N : ℤ) - 1` minus `2 * (i : ℕ)`, i.e. the integer cast of `N`, minus `1`, minus `2` times the integer cast of the natural number `(i : ℕ)`. (`modExp` uses the standard `Fintype`/`LinearOrder` on `Fin N`.)

Proof sketch: `h1`: the `Finset.univ.filter` of the `b` with `i < b` is `Finset.Ioi i`; `h2`: the filter of `b < i` is `Finset.Iio i` (each by `ext; simp`); record `i.2`; then `simp only` unfolding `modExp` and using `hX`, `h1`, `h2`, plus `Finset.sum_const`, the cardinality lemmas `Fin.card_Ioi` and `Fin.card_Iio`, and the arithmetic lemmas `Nat.cast_one`, `nsmul_eq_mul`, `mul_one`; finish with `omega`.

## D97. `GlobalTheory.SmGL.inSupport_detRep`

Kind: `theorem`.

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]` only (the section `n`, `α`, `m` are not used); own binders `{N : ℕ}` implicit, `(χ : kˣ →* ℂˣ)` explicit, `(i : Fin N)` explicit.

Statement: `InSupport` of `detRep (Fin N) χ` with the character `χ * absPow k s`, where $s = \uparrow\uparrow i - (\uparrow N - 1)/2$ in `ℂ`; in Lean the exponent is `((i : ℕ) : ℂ)` minus the quotient of `((N : ℂ) - 1)` by `2`.

Proof sketch: let `e` be `Equiv.sigmaUnique _ _`, an equivalence from the sigma type over `Fin N` with fibres `Fin 1` to `Fin N`. Provide the witnesses: `s := N`, `d := fun _ => 1`, `e`, the index `i`, `rfl`, `Y := ℂ` with `inferInstance` twice, `σ := ofChar (detLevi e χ)`, `isIrreducible_ofChar _`, and `isSubquotient_jac_detRep e χ`. The remaining scalar identity: `rw` with `ofChar_apply`, `detLevi_apply`, then `Finset.prod_eq_single i` and `Pi.mulSingle_eq_same`, then `modExp_fin` (cardinality side goal by `simp`), `smul_eq_mul`; then `congr 6`, `push_cast`, `ring`; the off-diagonal factors are 1 via `Pi.mulSingle_eq_of_ne` and `map_one`; the last goal by `simp`.

## D98. `GlobalTheory.SmGL.isSpherical_detRep`

Kind: `theorem`.

Arguments: section variables `{k : Type}` with its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`), then `{n : Type}`, `[Fintype n]`, `[DecidableEq n]` (no `α`, `m`); own binders `{χ : kˣ →* ℂˣ}` implicit and `(h : IsUnram χ)` explicit (`IsUnram` from `GlobalTheory.SplitWeil`).

Statement: `IsSpherical (detRep n χ)`.

Proof sketch: `Submodule.ne_bot_iff` with the vector `1` and `one_ne_zero`; for an element of `KO k n` written as the image of some `g` over `𝒪[k]` under `GeneralLinearGroup.map` of the ring hom `algebraMap 𝒪[k] k`, show `χ` of its determinant is `1` by `apply h`: the determinant equals the image of the unit `det g` of `𝒪[k]` (via `RingHom.map_det`), so has valuation 1 (`one_of_isUnit` of `Valuation.integer.integers`, applied to `Units.isUnit _`). Conclude with `simp` using `detRep` and this fact.

## D99. `GlobalTheory.SmGL.hasSatake_detRep`

Kind: `theorem`.

Arguments: section variables `{k : Type}`, `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]` only; own binders in order `{N : ℕ}`, `{χ : kˣ →* ℂˣ}`, `(h : IsUnram χ)`, `{ϖ : kˣ}`, and `(hϖ : ...)` stating that the valuation `valuation k` of `(ϖ : k)` equals `uniformizer k` (so ϖ is a uniformizer).

Statement: `HasSatake (detRep (Fin N) χ)` with Satake parameters the function sending `i` to `χ ϖ * absPow k s_i ϖ` (product in `ℂˣ`), where $s_i = \uparrow\uparrow i - (\uparrow N - 1)/2$ as in D97, i.e. `((i : ℕ) : ℂ)` minus the quotient of `(N : ℂ) - 1` by `2`.

Proof sketch: `refine` the triple whose first two components are `isIrreducible_ofChar _` and `isSpherical_detRep h`, leaving the subquotient goal. Key step: the representation `ofChar (torusChar ...)` of the family `unrChar k` of the parameters, composed with the inverse of `leviTorus k (Fin N)` (taken as a monoid hom by `.symm.toMonoidHom`), equals `ofChar` of the character `detLevi (points (Fin N)) χ`; shown by `MonoidHom.ext`/`LinearMap.ext`, `ofChar_apply` twice, `detLevi_apply`, `torusChar_apply`, `Finset.prod_congr`, each factor via `eq_unrChar` applied to an unramifiedness proof `hu` of `χ * absPow k s_i` (from `h` and `isUnram_absPow`) and `hϖ`, then `modExp_fin`, `push_cast`, `ring`. Finally take `isSubquotient_detRep_parInd (points (Fin N))` with `isSmoothChar_of_isUnram h`, rewrite backwards with the key equation, and `exact` it (the principal series `prinSeries` unfolds to `indB`, i.e. `parInd (points _)` of the pulled-back character).

## D100. `GlobalTheory.SmGL.isCuspidal_detRep_one`

Kind: `theorem`.

Arguments: section variables `{k : Type}` and its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`) only; own binders `{χ : kˣ →* ℂˣ}` implicit and `(hχ : IsSmoothChar χ)` explicit.

Statement: `IsCuspidal (detRep (Fin 1) χ)`.

Proof sketch: smoothness from `(isSmooth_ofChar_iff _).2 hχ.detChar`; for the second component, given `s d e he`, derive a contradiction with `he` (`absurd`) by showing `unipRad k e = ⊥`: by `Subgroup.eq_bot_iff_forall`, take `u` in it, `ext i j`, note `i = j` by `Subsingleton.elim`, write `i` as `e ⟨a, i⟩` via `e.surjective`, and `simpa` using the diagonal condition, namely the second component of `mem_unipRad.1 hu` applied to `a`, `i`, `i`.

## D101. `GlobalTheory.SmGL.not_isCuspidal_detRep_two`

Kind: `theorem`.

Arguments: section variables `{k : Type}` and its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`) only; own explicit binder `(χ : kˣ →* ℂˣ)` (no smoothness hypothesis).

Statement: the negation (`¬`) of the proposition `IsCuspidal (detRep (Fin 2) χ)`.

Proof sketch: `intro h`; let `e` be `Equiv.sigmaUnique _ _` (sigma over `Fin 2` with fibres `Fin 1`, onto `Fin 2`); let `u : GL (Fin 2) k` be the unipotent matrix with rows (1, 1) and (0, 1), built by `GeneralLinearGroup.mkOfDetNeZero` with `by simp`. Show `u ∈ unipRad k e` via `mem_unipRad.2` and `mem_parab_iff.2`, checking entries with `fin_cases` and `simp`. Show `unipRad k e ≠ ⊥`: otherwise `u = 1`, contradicting the `(0, 1)` entry (`simp`). Then the second component `h.2` applied to `2`, the constant family `fun _ => 1`, then `e` and `hne`, gives a subsingleton Jacquet module; `Submodule.Quotient.subsingleton_iff` turns that into the kernel `twKer` being `⊤`, while `twKer_detRep` says it is `⊥`; conclude with `bot_ne_top`.
