---
module: "src/Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f7a8553f190d5d54f4060ecd744801334e52bb634b21eed1887513f7f9229196", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 49, "undecided": 15, "verified": 15, "wrong": 19}
---

# Setting

All declarations except D49 are in the namespace `New.RealPlace`. The module has two sections: `UnipotentMeasure` (D1–D48) and `RealMeasures` (D49). Many namespaces are opened throughout (matrices, measure theory, `BesselIndex`, the ℓ² operator norm, subgroups, finite sets and types, complex numbers, `Floors.FloorGroups`, `Fin`). For some declarations classical decidability is also made available. Nothing is noncomputable. D2, D8, D9, D28, D29 carry the `fun_prop` attribute. A `seal` of finite sums, products and `Finset.univ` precedes D5; it only affects elaboration.

**Ambient data.** An implicit shape `𝔰 : Shape` is fixed.

- `𝔰.κ`, `𝔰.BesselIndex` and `𝔰.G₁` all lie in `Type`.
- `ϱ = 𝔰.ϱ`, `n = 𝔰.n = ϱ+1`, `k = 𝔰.k = |κ|`, and `r = 𝔰.r = |BesselIndex|`.
- `G₁ = (𝔰.middleGram 1).G` is the group of invertible complex matrices `g` indexed by `BesselIndex` with `gᴴ J₁ g = J₁`. Here `J₁ = (𝔰.middleGram 1).splitGram`. For `u ∈ G₁` I write `u` also for its matrix, and `u_{ij}` for its entries. `δ_{ij}` is the identity matrix.
- Norms of matrices are ℓ² operator norms, and `ᴴ` is conjugate transpose.
- `ℓ(i)` is `New.BesselIndex.level i`.
- `X = isotropicCols`, `W = definiteCols`, `D = dualCols` are the column-inclusion matrices (columns `e_a`, `x_i`, `e*_a`). `Z = zCol`.
- `besselU`, `besselU0 = besselU ⊓ besselFixer`, `besselS`, `besselH`, `besselHaar₀`, `besselHaar`, `UnipotentParams = Matrix(Fin ϱ)(κ) ℂ × Matrix(Fin ϱ)(Fin ϱ) ℝ`, `UpperEntries j`, `freeEntries p`, `IsFreeEntry`, `IsFreeEntry₀`, `unipotentOf`, `liftUnitriangular`, `embedH`, `skewOfReal` are as in the reference material.
- `volume` on `(Subtype p → ℂ) × (Fin ϱ → ℝ)`, on `UnipotentParams` and on `UpperEntries n` is the product Lebesgue measure, an additive Haar measure by `prod.instIsAddHaarMeasure`.

---

# D1. `New.RealPlace.mem_besselU0_iff_apply`

**Statement.** For `u : 𝔰.G₁`, `u ∈ besselU0` iff for all `i, j` the following holds. If `ℓ(j) ≤ ℓ(i)` or `j` lies in the range of `𝔰.besselFrame`, then `u_{ij} = δ_{ij}`.

**Proof.** Split the disjunctive hypothesis into two implications and distribute the quantifier over the conjunction. The result is definitionally the conjunction of the entry descriptions of `besselU` and `besselFixer`, so reflexivity closes it.

# D2. `New.RealPlace.continuous_embedH`

**Statement.** `embedH`, from `U(1 : Matrix κ κ ℂ)` to `𝔰.G₁`, is continuous.

**Proof.** By `continuous_U_iff_matrix` it suffices to check continuity of the matrix. By `coe_embedH` the matrix is `actOnCols W h = 1 − WWᴴ + W h Wᴴ`, polynomial in the entries of `h`. `fun_prop` finishes.

# D3. `New.RealPlace.IsUnimodularHaar` (class)

**Parameters.** `S : Subgroup 𝔰.G₁` is implicit and `ν : Measure S` is explicit. The class is a `Prop`.

**Parents, in order.**
1. `ν` is a Haar measure.
2. `ν` is right-multiplication invariant.
3. `ν` is inversion invariant.
4. `ν` is σ-finite.
5. `HasCutoff ν 𝔰.G₁`: the left action of `S` on `𝔰.G₁`, with measure `ν`, admits a cutoff.

There are no other fields.

# D4. `New.RealPlace.exists_dilation`

**Statement.** Let `T ∈ ℝ` with `T ≥ 1`. There is `d ∈ 𝔰.G₁` such that:
1. For all `u ∈ 𝔰.G₁` and all `i, j`, `(d⁻¹ u d)_{ij} = T^{ℓ(i)−ℓ(j)} u_{ij}` (integer exponent).
2. For all `u ∈ besselU`, `‖d⁻¹ u d‖ ≤ 1 + r²·‖u‖/T`.

**Proof.**
1. Take `d` diagonal with entries `T^{ϱ−ℓ(i)}`. It lies in `G₁` by `exists_U_coe_eq`. The relation `dᴴJ₁d = J₁` is checked entrywise: `J₁` is nonzero only on pairs with `ℓ(i)+ℓ(j) = 2ϱ`, and the exponents then add to zero (`zpow_add₀`).
2. Conjugation by a diagonal matrix scales entry `(i,j)` by the ratio of diagonal entries, giving (1).
3. For (2), bound the entries of `d⁻¹ud − 1`.
   - If `ℓ(j) ≤ ℓ(i)`, the entry of `u` is that of the identity (`mem_besselU`), so the difference is 0.
   - Otherwise `ℓ(i)−ℓ(j) ≤ −1`, so the factor is at most `T⁻¹`. Also `|u_{ij}| ≤ ‖u‖` (`norm_apply_le_l2_opNorm`). So the entry is at most `‖u‖/T`.
4. `l2_opNorm_le_of_apply` gives `‖d⁻¹ud − 1‖ ≤ r²‖u‖/T`. The triangle inequality and `‖1‖ = 1` finish.

# D5. `New.RealPlace.measurePreserving_conj_bessel`

**Hypotheses.**
- `S : Subgroup 𝔰.G₁` and a relation `P` on `BesselIndex` (implicit).
- `hS`: for `u ∈ 𝔰.G₁`, `u ∈ S` iff `u_{ij} = δ_{ij}` whenever `P(i,j)`.
- A measure `μ` on `S` that is a Haar measure, and `s ∈ G₁` (implicit).
- `h_norm : besselS ≤ normalizer S`.
- `hs : s ∈ besselS`.

**Conclusion.** The map `u ↦ s u s⁻¹` on `S` (well defined by `h_norm`) is measure preserving from `μ` to `μ`.

**Proof.**
1. `S` is closed (`isClosed_of_entries_eq_one`). For `t` in the normalizer, conjugation is a topological group automorphism `conj t` of `S`. Let `χ(t) = mulEquivHaarChar(conj t)`, valued in `NNRealˣ`. It is a homomorphism by `mulEquivHaarChar_trans`, since the target is commutative.
2. Let `ball(ρ) = {y ∈ S : ‖y‖ ≤ ρ}` and `C = 1 + r²`. Claim: for `t ∈ besselS`, `χ(t) μ(ball 2) ≤ μ(ball(2C²))`.
   - Write `t = u·h` with `u ∈ besselU` and `h` in the image of `toBesselH` (`exists_besselU_mul_toBesselH`).
   - Take `d` from D4 with `T = ‖u‖`, which is ≥ 1 by `U.one_le_norm`. Then `d` normalizes `S`, since conjugation by it only multiplies entries by nonzero scalars and so preserves the conditions in `hS`.
   - Put `z = h·(d⁻¹ud)`. Then `χ(uh) = χ(z)`, because `χ` is multiplicative into a commutative group and `χ(d)`, `χ(d⁻¹)` cancel.
   - `‖z‖ ≤ C` (by `norm_embedH_mul` and D4). So conjugation by `z` maps `ball 2` into `ball(2C²)`.
   - `mulEquivHaarChar_smul_preimage` then gives the claim.
3. Let `b` be the supremum over `t ∈ besselS` of `χ(t) μ(ball 2)`.
   - `b ≠ 0`, since balls have positive measure (`measure_sublevel_ne_zero`).
   - `b ≠ ∞`, since `b ≤ μ(ball(2C²))` and norm balls are compact (`isCompact_U_norm_le`).
4. Reindexing the supremum by left multiplication by `s` gives `χ(s)·b = b`, so `χ(s) = 1`.
5. `mulEquivHaarChar_smul_map` then gives that conjugation preserves `μ`. It is continuous, hence measurable.

# D6. `New.RealPlace.exists_measurePreserving_freeEntries`

**Hypotheses.**
- `S`, `P`, `hS` as in D5.
- `p`, a predicate on `Fin ϱ × BesselIndex` (implicit).
- `hp`: for every `a` and `i`, `p(a,i)` holds iff `P(inl a, i)` fails and `ℓ(i) < 2ϱ − a`.
- `g ∈ 𝔰.G₁` (implicit) and `hg : g ∈ besselU`.

**Conclusion.** There is a map `T` on `(Subtype p → ℂ) × (Fin ϱ → ℝ)` that is measure preserving for the volume (the measures are left to inference), such that `freeEntries p (u g) = T(freeEntries p u)` for all `u ∈ S`.

**Proof.**
1. For `a`, `j` and `x ∈ Subtype p`, let `γ_{a,j}(x) = (g−1)_{x₂,j}` if `x₁ = a`, and 0 otherwise. Let `Λ = 1 + (x ↦ γ_{x₁,x₂})`, a matrix on `Subtype p`.
   - `det Λ = 1`: it is unitriangular for the level function `x ↦ −ℓ(x₂)`, by `det_eq_one_of_unitriangular` and `mem_besselU`.
2. Let `L(q) = (Λ q₁, q₂ + (a ↦ Im(γ_{a,eStar a} · q₁)))`.
   - `L` is measure preserving as a skew product. The first coordinate is linear of determinant 1 (`Fock.map_mulVec_addHaar_eq_smul`). For fixed first coordinate the second is a translation (`map_add_right_eq_self`).
3. Set `T(q) = L(q − freeEntries p 1) + freeEntries p g`. It is a translation, then `L`, then a translation, so it is measure preserving.
4. Fix `u ∈ S`. By `hS` and `hp`, an entry `(u−1)_{inl a, i}` can be nonzero only at free positions `(a,i)`, provided the corresponding entry of `g−1` in column `j` is nonzero (which forces `ℓ(i) < ℓ(j)`).
   - This yields a row identity: for `ℓ(j) ≤ 2ϱ − a`, `γ_{a,j} · (freeEntries p (u−1))₁ = ((u−1)(g−1))_{inl a, j}`. It is proved by a bijection between the nonzero terms of the two sums.
   - Hence `L(freeEntries p (u−1)) = freeEntries p (u−1) + freeEntries p ((u−1)(g−1))`.
   - Finally `ug = 1 + (u−1) + (g−1) + (u−1)(g−1)`. Linearity of `freeEntries p` gives `freeEntries p (ug) = T(freeEntries p u)`.

# D7. `New.RealPlace.IsUnimodularHaar.of_freeEntries`

**Hypotheses, in order.**
- `S`, `P`, `hS`, `p`, `hp` as in D6.
- `h_norm : besselS ≤ normalizer S`.
- `h_le : S ≤ besselU`.
- `ν : Measure S` (implicit).
- `h_inj`: `u ↦ freeEntries p u` is injective on `S`.
- `hν`: this map is measure preserving from `ν` to the volume of `(Subtype p → ℂ) × (Fin ϱ → ℝ)`.

**Conclusion.** `IsUnimodularHaar ν`.

**Proof.**
1. `S` is closed, hence Polish, so a Haar measure `haar` on `S` exists.
2. `haar` is right invariant. For `g ∈ S`, apply D5 with `s = g⁻¹`, which lies in `besselS` via `h_le` and `mem_partialUnitriangularGroup_of_mem_besselU`. Combine with left translation by `g`.
3. `ν` is right invariant. For `g ∈ S`, take `T` from D6 with `g ∈ besselU` (by `h_le`).
   - The entries map is injective and measurable, hence a measurable embedding, so equality of pushforwards under it gives equality of measures.
   - The pushforwards agree because `hν` composed with `T` has the same image measure as `hν` composed with right translation.
4. `ν` is σ-finite, being the pullback of a σ-finite measure under a measure-preserving map. Hence `ν = c·haar` for some `c ∈ [0,∞]` (`exists_eq_smul_haar`).
5. `c ≠ 0, ∞`. Pull back the Gaussian `exp(−π‖·‖²)` through `hν`: `lintegral_gaussian_eq_one` gives `c · ∫⁻ u, exp(−π‖freeEntries p u‖²) d haar = 1`, so `c` is a unit in `[0,∞]` (`IsUnit.of_mul_eq_one`), hence `c ≠ 0` and `c ≠ ∞`. Therefore `ν` is Haar (`IsHaarMeasure.smul`).
6. The remaining parents follow. Inversion invariance follows from right invariance and Haar. The cutoff comes from the instance `hasCutoff_of_proper`, because `S` is closed in the Polish group `G₁`, so the action is proper.

# D8. `New.RealPlace.continuous_unipotentOf`

`unipotentOf : UnipotentParams → G₁` is continuous. Reduce via `continuous_U_iff_matrix` to the matrix `1 + X q₁ Wᴴ − W q₁ᴴ Dᴴ + X(sk q₂ − ½q₁q₁ᴴ)Dᴴ`, which is polynomial in the real coordinates, then `fun_prop`.

# D9. `New.RealPlace.continuous_liftUnitriangular`

`liftUnitriangular : UpperEntries n → G₁` is continuous. Same proof: reduce via `continuous_U_iff_matrix`, unfold the defining matrix, apply `fun_prop`.

# D10. `New.RealPlace.isFreeEntry_iff_level`

**Statement.** For `a : Fin ϱ` and `i : BesselIndex`, `IsFreeEntry(a,i)` iff `ℓ(i) > ℓ(inl a)` and `ℓ(i) < 2ϱ − a`.

**Proof.** Case on `i` (first block, either kind of middle index, last block). Unfold `IsFreeEntry` and `ℓ`, simplify, and close by linear arithmetic.

# D11. `New.RealPlace.isFreeEntry₀_iff_level`

**Statement.** `IsFreeEntry₀(a,i)` iff neither `ℓ(i) ≤ ℓ(inl a)` nor `i ∈ range(besselFrame)` holds, and `ℓ(i) < 2ϱ − a`.

**Proof.** The same case split, with `exists_fin_succ'` to unfold the frame range, then linear arithmetic.

# D12. `New.RealPlace.sum_isFreeEntry₀_add_sum_diag`

**Hypotheses.** `w : Fin ϱ × BesselIndex → ℝ` and `y : Fin ϱ → Fin ϱ → ℝ`. For `a < b`, `w(a, eStar b) = y_{ba} + y_{ab}`.

**Conclusion.**
$$\sum_{x\in \mathrm{IsFreeEntry}_0} w(x) + \sum_a y_{aa} \;=\; \sum_a\sum_{i\in\kappa} w(a,\mathrm{indexX}_0\,i) + \sum_a\sum_b y_{ba}.$$

**Proof.**
1. The sum over free positions splits into the `κ`-columns plus `∑_a ∑_{b>a} w(a,eStar b)`.
2. By the hypothesis the latter equals `∑_a ∑_{b>a}(y_{ba}+y_{ab})`.
3. By `sum_sum_Ioi_add_eq_sum_sum_off_diag` this is the sum of `y_{ba}` over off-diagonal pairs. Adding the diagonal gives the full double sum.

# D13. `New.RealPlace.exists_measurePreserving_linearEquiv_freeEntries`

**Statement.** There is an ℝ-linear equivalence `E : UnipotentParams ≃ (Subtype IsFreeEntry₀ → ℂ) × (Fin ϱ → ℝ)` that is measure preserving and satisfies, for all `q = (q₁,q₂)`,
$$E(q) = \mathrm{freeEntries}_{\mathrm{IsFreeEntry}_0}\big(X\,(q_1 W^{H} + \mathrm{sk}(q_2) D^{H})\big).$$

**Proof.**
1. Let `rows(q) = q₁Wᴴ + sk(q₂)Dᴴ`, a real-linear map. Let `E₀ = freeEntries ∘ (left multiplication by X) ∘ rows`.
2. Entries of `rows`: at `κ`-columns, `rows(q)_{a,indexX₀ i} = (q₁)_{ai}`. At `eStar b`, `rows(q)_{a,eStar b} = sk(q₂)_{ab}`. The imaginary part of the diagonal entry of `sk(q₂)` is `(q₂)_{aa}`. So `E₀(q) = ((rows q)_x, a ↦ (q₂)_{aa})`.
3. Isometry: `∑‖(E₀q)₁‖² + ∑((E₀q)₂)² = ∑‖q₁‖² + ∑ q₂²`.
   - For `a<b`, `|sk(q₂)_{ab}|² = (q₂)_{ab}² + (q₂)_{ba}²`, since the entry is `((1+i)q_{ab} − (1−i)q_{ba})/√2`.
   - Then apply D12 with `w = ‖rows‖²` and `y_{ab} = (q₂)_{ba}²`.
4. `E₀` is injective: the isometry shows `E₀q = 0` forces `q = 0`.
5. The real dimensions agree. D12 with constant weights 2 and 1, together with `finrank_matrix` and `finrank_pi_fintype`, shows both are the same count.
6. Put `E = E₀.linearEquivOfInjective`.
7. Measure preservation follows from `HasGaussianIntegral.measurePreserving` applied to the sum-of-squared-norms forms on both sides and the isometry identity.

# D14. `New.RealPlace.exists_freeEntries_unipotentOf_eq_shear`

**Statement.** There are `E` as in D13 and a function `c : Matrix(Fin ϱ) κ ℂ → Matrix(Fin ϱ)(Fin ϱ) ℝ` such that `E` is measure preserving, `c` is continuous, and for all `q`,
`freeEntries_{IsFreeEntry₀}(unipotentOf q) = E(q₁, q₂ + c(q₁))`.

**Proof.**
1. Take `E` from D13. Let `shift(a) = E⁻¹(freeEntries(unipotentOf(a,0)))` and `c(a) = (shift a)₂`.
2. `c` is continuous: `E⁻¹` is linear on a finite-dimensional space and the rest is continuous by D8.
3. `(shift a)₁ = a`: read off the `(a, indexX₀ i)` entries via the formula in D13 and the definition of `unipotentOf`.
4. Matrix identity: `unipotentOf q = unipotentOf(q₁,0) + X(sk(q₂)Dᴴ)`.
5. Apply `freeEntries` and D13: the second summand contributes `E(0,q₂)`.
6. So `freeEntries(unipotentOf q) = E(shift q₁) + E(0,q₂) = E(q₁, q₂ + c q₁)`.

# D15. `New.RealPlace.injective_freeEntries_besselU0`

**Statement.** The map `u ↦ freeEntries_{IsFreeEntry₀}(u)` on `besselU0` is injective.

**Proof.** Take `E`, `c` from D14. Write `u = unipotentOf p` and `v = unipotentOf q` (`mem_besselU0_iff_unipotentOf`). Equal images give `E(p₁, p₂ + c p₁) = E(q₁, q₂ + c q₁)`. Injectivity of `E` gives `p₁ = q₁` and then `p₂ = q₂`.

# D16. `New.RealPlace.measurePreserving_freeEntries_besselHaar₀`

**Statement.** The map `u ↦ freeEntries_{IsFreeEntry₀}(u)` on `besselU0` is measure preserving from `besselHaar₀` to the volume.

**Proof.**
1. Take `E`, `c` from D14. The shear `q ↦ (q₁, q₂ + c q₁)` is measure preserving (skew product with translations).
2. Hence `q ↦ freeEntries(unipotentOf q)` is measure preserving: it equals `E` composed with the shear, by `MeasurePreserving.congr`.
3. `besselHaar₀` is the pushforward of Lebesgue measure under `q ↦ unipotentOf q`. So `MeasurePreserving.map_of_comp` transfers the statement to `besselU0`, with continuity and measurability from D8.

# D17. `New.RealPlace.injective_measurePreserving_freeEntries₀`

The conjunction of D15 and D16: the entries map `u ↦ freeEntries_{IsFreeEntry₀}(u)` on `besselU0` is injective, and measure preserving from `besselHaar₀` to the volume. The proof pairs D15 with D16.

# D18. `New.RealPlace.isUnimodularHaar_besselHaar₀` (instance)

**Statement.** `IsUnimodularHaar besselHaar₀`.

**Proof.** Apply D7 with `S = besselU0`, with `P(i,j)` being "`ℓ(j) ≤ ℓ(i)` or `j ∈ range besselFrame`", and with `p = IsFreeEntry₀`:
- `hS` is D1.
- `hp` is D11.
- `h_norm` is `besselS_le_normalizer_besselU0`.
- `h_le` is `inf_le_left`.
- `h_inj` is D15.
- `hν` is D16.

# D19. `New.RealPlace.injective_freeEntries_besselU`

**Statement.** `u ↦ freeEntries_{IsFreeEntry}(u)` on `besselU` is injective.

**Proof.**
1. Suppose `u` and `v` have equal images. Apply D6 with `S = besselU`, `P(i,j) = (ℓ(j) ≤ ℓ(i))`, `p = IsFreeEntry`, `g = v⁻¹`, using `mem_besselU` and D10. This gives `T` with `freeEntries(x v⁻¹) = T(freeEntries x)` for `x ∈ besselU`.
2. So `w = u v⁻¹` has `freeEntries(w) = freeEntries(1)`, i.e. `w_{inl a, j} = δ` at all free positions `(a,j)`.
3. `w ∈ besselU0`, via D1.
   - If `ℓ(j) ≤ ℓ(i)`, use `mem_besselU` for `w ∈ besselU`.
   - Otherwise `j` is a frame index with `ℓ(i) < ℓ(j)`. That forces `i = inl a` with `(a,j)` free, so `w_{ij} = δ_{ij}`.
4. `IsFreeEntry₀` implies `IsFreeEntry`, so the `IsFreeEntry₀`-coordinates of `w` and `1` agree. The imaginary-part components agree by step 2.
5. D15 gives `w = 1`, so `u = v`.

# D20. `New.RealPlace.exists_measurableEquiv_freeEntries_eq_prod`

**Statement.** There is a measurable equivalence
`regroup : (Subtype IsFreeEntry → ℂ) × (Fin ϱ → ℝ) ≃ᵐ UpperEntries n × (Subtype IsFreeEntry₀ → ℂ) × (Fin ϱ → ℝ)`
that is measure preserving, such that for every complex matrix `M` indexed by `BesselIndex`, `regroup(freeEntries_{IsFreeEntry} M)` is the pair
(the family `y ↦ M_{besselFrame y₁, besselFrame y₂}` over `y₁<y₂` in `Fin n`, `freeEntries_{IsFreeEntry₀} M`).

**Proof.**
1. Define `frame(y₁<y₂) = (castPred y₁, besselFrame y₂)`. It lands in the free positions, and so does the inclusion of the `IsFreeEntry₀` positions. The combined map from {pairs `y₁<y₂`} ⊕ `Subtype IsFreeEntry₀` into `Subtype IsFreeEntry` is a bijection. Injectivity and surjectivity are checked by case analysis on last and non-last indices (`forall_fin_succ'`, `exists_fin_succ'`, arithmetic).
2. Reindexing the complex coordinates (`piCongrLeft`) and splitting the sum type (`sumPiEquivProdPi`) gives a measure-preserving equivalence `splitEntries`. Composing with `prodCongr` with the identity and `prodAssoc` gives `regroup`.
3. The formula on `M` is checked entrywise. For the first component, `M_{inl(castPred y₁), besselFrame y₂} = M_{besselFrame y₁, besselFrame y₂}` by `besselFrame_castSucc` and `castSucc_castPred`.

# D21. `New.RealPlace.measurePreserving_freeEntries_besselHaar`

**Statement.** `u ↦ freeEntries_{IsFreeEntry}(u)` on `besselU` is measure preserving from `besselHaar` to the volume.

**Proof.**
1. Take `regroup` from D20. For `x ∈ UpperEntries n` and `u ∈ besselU0`, set `coord_x(u) = freeEntries_{IsFreeEntry₀}(u·liftUnitriangular x)`.
2. Fibre statement: `besselHaar₀` pushes forward under `coord_x` to the volume. By D6 with `S = besselU0` (using D1, D11 and `liftUnitriangular_mem_besselU`) there is a measure-preserving `T` with `coord_x(u) = T(freeEntries₀ u)`. Combine with D16.
3. Hence `(x,u) ↦ (x, coord_x u)` is measure preserving from `volume × besselHaar₀` to the product volume (skew product).
4. This map equals `regroup ∘ entries`, where `entries(x,u) = freeEntries_{IsFreeEntry}(u·liftUnitriangular x)`.
   - The second components agree by definition.
   - For the first components, use `frameMatrix_mul`, `mem_besselU0_iff` (so `frameMatrix u = 1`) and `frameMatrix_liftUnitriangular`. This gives `unitriangularMatrix x`, whose above-diagonal entries are `x`.
5. Since `regroup` is a measure-preserving equivalence, `entries` is measure preserving from `volume × besselHaar₀`.
6. `besselHaar` is the pushforward of this product measure under `(x,u) ↦ u·liftUnitriangular x`. So `map_of_comp` gives the claim, with continuity from D9.

# D22. `New.RealPlace.instIsUnimodularHaarBesselHaar` (instance)

**Statement.** `IsUnimodularHaar besselHaar`.

**Proof.** Apply D7 with `S = besselU`, `P(i,j) = (ℓ(j) ≤ ℓ(i))`, `p = IsFreeEntry`:
- `hS` is `mem_besselU`.
- `hp` is D10.
- `h_norm` is `besselS_le_normalizer_besselU`.
- `h_le` is reflexivity.
- `h_inj` is D19.
- `hν` is D21.

# D23. `New.RealPlace.eichlerMatrix` (def)

**Parameters (explicit).** `ω : Matrix κ (Fin ϱ) ℂ` and `μ : Matrix (Fin ϱ)(Fin ϱ) ℂ`.

**Value.** The matrix on `BesselIndex × BesselIndex`
$$1 + X\,\omega^H W^H - W\,\omega\, D^H - X\,\mu\, D^H.$$

# D24. `New.RealPlace.eichlerMatrix_mul`

**Statement.** For `ω, ω' : Matrix κ (Fin ϱ) ℂ` and `μ, μ' : Matrix (Fin ϱ)(Fin ϱ) ℂ`,
`eichlerMatrix(ω,μ)·eichlerMatrix(ω',μ') = eichlerMatrix(ω+ω', μ+μ'+ωᴴω')`.

**Proof.** Expand by distributivity and associativity. Apply the column relations `inclMatrix_gram_mul_eq_self` and `inclMatrix_gram_mul_eq_zero`, so that products such as `DᴴX`, `DᴴW`, `WᴴX` reduce to 0 or the identity. The remaining additive identity is closed by `abel`.

# D25. `New.RealPlace.coe_unipotentOf_eq_eichlerMatrix`

**Statement.** For `q ∈ UnipotentParams`, the matrix of `unipotentOf q` equals `eichlerMatrix(q₁ᴴ, ½q₁q₁ᴴ − sk(q₂))`.

**Proof.** Rewrite the left side by `val_unipotentOf_coe` and simplify `(q₁ᴴ)ᴴ = q₁`. Write `sk(q₂) − ½q₁q₁ᴴ` as the negative of `½q₁q₁ᴴ − sk(q₂)` and push the sign through the products.

# D26. `New.RealPlace.eichlerVectors` (def)

For `u : 𝔰.G₁` (explicit), the matrix `−(Wᴴ u D)` in `Matrix κ (Fin ϱ) ℂ`.

# D27. `New.RealPlace.eichlerScalars` (def)

For `u : 𝔰.G₁` (explicit), the matrix `−(Xᴴ u D)` in `Matrix (Fin ϱ)(Fin ϱ) ℂ`.

# D28. `New.RealPlace.continuous_eichlerVectors`

`eichlerVectors` is continuous on `𝔰.G₁`. It is a fixed matrix sandwich of the matrix of `u`, so `fun_prop` closes it after unfolding.

# D29. `New.RealPlace.continuous_eichlerScalars`

`eichlerScalars` is continuous, by the same argument.

The next two statements are under local variables `u ∈ 𝔰.G₁`, `ω`, `μ` of the types above.

# D30. `New.RealPlace.eichlerVectors_eq_of_coe_eq`

**Statement.** If the matrix of `u` equals `eichlerMatrix(ω,μ)`, then `eichlerVectors u = ω`.

**Proof.** Substitute and expand. Using the column relations (`inclMatrix_gram_mul_eq_self`, `…_mul_eq_zero`, `inclMatrix_gram_eq_one`, `…_eq_zero`), the only term of `Wᴴ(eichlerMatrix ω μ)D` that survives is `−ω`, so the negation gives `ω`.

# D31. `New.RealPlace.eichlerScalars_eq_of_coe_eq`

**Statement.** If the matrix of `u` equals `eichlerMatrix(ω,μ)`, then `eichlerScalars u = μ`. The proof is the same expansion, where the surviving term of `Xᴴ(·)D` is `−μ`.

# D32. `New.RealPlace.eichlerVectors_unipotentOf`

**Statement.** `eichlerVectors(unipotentOf q) = q₁ᴴ`. It follows from D30 applied to D25.

# D33. `New.RealPlace.eichlerScalars_unipotentOf`

**Statement.** `eichlerScalars(unipotentOf q) = ½q₁q₁ᴴ − sk(q₂)`. It follows from D31 applied to D25.

# D34. `New.RealPlace.coe_eq_eichlerMatrix_of_mem_besselU0`

**Statement.** For `u ∈ besselU0`, the matrix of `u` equals `eichlerMatrix(eichlerVectors u, eichlerScalars u)`.

**Proof.** Write `u = unipotentOf q` (`mem_besselU0_iff_unipotentOf`), rewrite vectors and scalars by D32 and D33, and use D25.

# D35. `New.RealPlace.coe_mul_eq_eichlerMatrix`

**Statement.** For `u, v ∈ besselU0`, the matrix of `uv` equals
`eichlerMatrix(ev u + ev v, es u + es v + (ev u)ᴴ ev v)`,
where `ev` is `eichlerVectors` and `es` is `eichlerScalars`.

**Proof.** Rewrite the right side with D24 backwards. Replace each factor by D34. The matrix of a product is the product of the matrices.

# D36. `New.RealPlace.homogeneousBall` (def)

**Parameter.** `ρ : ℝ` (explicit).

**Value.** The subset of `besselU0` (of `𝔰.middleGram 1`) of those `u` with `‖eichlerVectors u‖ ≤ ρ` and `‖eichlerScalars u‖ ≤ ρ²`.

# D37. `New.RealPlace.isClosed_homogeneousBall`

**Statement.** `homogeneousBall ρ` is closed for every `ρ`.

**Proof.** It is the intersection of two sets of the form `{‖f(u)‖ ≤ const}` with `f` continuous (D28, D29). Each is closed by `isClosed_le`.

# D38. `New.RealPlace.mul_mem_homogeneousBall`

**Statement.** If `u ∈ homogeneousBall ρ` and `v ∈ homogeneousBall ρ'` (both in `besselU0`), then `uv ∈ homogeneousBall(ρ+ρ')`.

**Proof.**
1. `ρ ≥ 0`, since `‖ev u‖ ≤ ρ`. By D35 the vectors of `uv` are `ev u + ev v`, of norm ≤ ρ+ρ'.
2. The scalars of `uv` are `es u + es v + (ev u)ᴴ ev v`. By the triangle inequality, submultiplicativity and `‖Aᴴ‖ = ‖A‖`, its norm is at most `ρ² + ρ'² + ρρ'`. This is at most `(ρ+ρ')²` by `nlinarith`, using `ρρ' ≥ 0`.

# D39. `New.RealPlace.besselHaar₀_homogeneousBall`

**Statement.** For `ρ > 0`, in `[0,∞]`,
`besselHaar₀(homogeneousBall ρ) = ofReal(ρ^{2ϱ(k+ϱ)})·besselHaar₀(homogeneousBall 1)`.

**Proof.**
1. Let `param(q) = unipotentOf q ∈ besselU0`. Then `besselHaar₀(ball t) = volume(param⁻¹ ball t)` by `map_apply`, since the ball is closed and so measurable.
2. Let `D = (ρ·id) × (ρ²·id)` on `UnipotentParams`. Its determinant is `ρ^{2ϱk}(ρ²)^{ϱ²} = ρ^{2ϱ(k+ϱ)}`, from `det_prodMap` and `finrank_matrix`. It is nonzero, so `D` is surjective.
3. By D32 and D33, `eichlerVectors(unipotentOf(Dq)) = ρ·eichlerVectors(unipotentOf q)` and `eichlerScalars(unipotentOf(Dq)) = ρ²·eichlerScalars(unipotentOf q)`. Here `star ρ = ρ` is used.
4. So `D⁻¹(param⁻¹ ball ρ) = param⁻¹ ball 1`, by `norm_smul` and `ρ > 0`.
5. Lebesgue measure scales by `|det D|` under `D` (`addHaar_image_linearMap`). Surjectivity gives `D(D⁻¹ A) = A`, which yields the identity.

# D40. `New.RealPlace.besselHaar₀_homogeneousBall_ne_zero`

**Statement.** For `ρ > 0`, `besselHaar₀(homogeneousBall ρ) ≠ 0`.

**Proof.** `homogeneousBall ρ` is a neighbourhood of the identity of `besselU0`. Indeed `eichlerVectors` and `eichlerScalars` are continuous and vanish at 1 (`inclMatrix_gram_eq_zero`), while `ρ > 0` and `ρ² > 0`. Haar measure gives positive mass to neighbourhoods (`measure_pos_of_mem_nhds`, using D18).

# D41. `New.RealPlace.mem_homogeneousBall_of_norm_le`

**Statement.** If `u ∈ besselU0` and `‖u‖ ≤ t`, then `u ∈ homogeneousBall t`.

**Proof.** Both `ev u` and `es u` have the form `−(Aᴴ u D)` for a column-inclusion matrix `A` with injective index map. By submultiplicativity and `‖inclMatrix‖ ≤ 1` (`norm_inclMatrix_le_one`), the norm is ≤ ‖u‖ ≤ t. The scalar bound needs `t ≤ t²`. This holds since `1 ≤ ‖u‖ ≤ t` (`U.one_le_norm`), via `le_self_pow₀`.

# D42. `New.RealPlace.norm_le_of_mem_homogeneousBall`

**Statement.** If `u ∈ homogeneousBall ρ`, then `‖u‖ ≤ (1+ρ)²`.

**Proof.**
1. By D34, `u = 1 + X ωᴴ Wᴴ − W ω Dᴴ − X μ Dᴴ` with `ω = ev u`, `μ = es u`.
2. For column-inclusion matrices `A`, `C` with injective index maps, `‖A B Cᴴ‖ ≤ ‖B‖`. Hence `‖u‖ ≤ 1 + ‖ωᴴ‖ + ‖ω‖ + ‖μ‖`.
3. With `‖ωᴴ‖ = ‖ω‖ ≤ ρ` and `‖μ‖ ≤ ρ²`, the bound is `1 + 2ρ + ρ² = (1+ρ)²`.

# D43. `New.RealPlace.isCompact_homogeneousBall`

**Statement.** `homogeneousBall ρ` is compact for every `ρ`.

**Proof.** The set `{u ∈ G₁ : ‖u‖ ≤ (1+ρ)²}` is compact (`isCompact_U_norm_le`). Its preimage in the closed subgroup `besselU0` is compact (`IsCompact.preimage_val`, with closedness from `isClosed_of_entries_eq_one` and D1). By D42 the ball lies inside this preimage and it is closed (D37), so it is compact.

# D44. `New.RealPlace.besselHaar₀_homogeneousBall_add_le`

**Statement.** For `t > 0`,
`besselHaar₀(homogeneousBall(r²t + t)) ≤ 3·besselHaar₀(homogeneousBall(r²t))`.

**Proof.**
1. `r ≥ 1`. Put `d = 2ϱ(k+ϱ)`. Since `r = ϱ + (k+1+ϱ)`, we have `d ≤ r²` by `nlinarith`.
2. Then `(r⁻²+1)^d ≤ exp(d r⁻²) ≤ exp 1 ≤ 3`, using `add_one_le_exp` and `exp_one_lt_three`.
3. Rewrite both sides with D39. Write `r²t + t = (r⁻²+1)(r²t)`, so the ratio is `(r⁻²+1)^d ≤ 3`. Transfer to `[0,∞]` with `ENNReal.ofReal_mul`.

# D45. `New.RealPlace.mem_homogeneousBall_of_mul_mem_smul`

Pointwise set multiplication is in force.

**Statement.** Let `ρ, T ∈ ℝ`, `u ∈ besselU0` and `y ∈ 𝔰.G₁` with `‖y‖ ≤ T`. Suppose `uy` lies in the product set `homogeneousBall ρ · {g ∈ G₁ : ‖g‖ ≤ T}`. Then `u ∈ homogeneousBall(ρ+T²)`.

**Proof.**
1. Write `uy = u₁g` with `u₁ ∈ homogeneousBall ρ` and `‖g‖ ≤ T`.
2. Then `u₁⁻¹u = g y⁻¹`, so `‖u₁⁻¹u‖ ≤ ‖g‖‖y⁻¹‖ ≤ T²`, using `U.norm_inv`.
3. By D41, `u₁⁻¹u ∈ homogeneousBall(T²)`. By D38, `u = u₁(u₁⁻¹u) ∈ homogeneousBall(ρ+T²)`.

# D46. `New.RealPlace.IsTube` (structure, in `Prop`)

**Parameters.** `T : ℝ`, `B : Set 𝔰.G₁`, `Ω : Set besselU0` (of `𝔰.middleGram 1`).

**Fields, in order.**
1. `isCompact`: `B` is compact.
2. `measurableSet`: `Ω` is measurable.
3. `measure_ne_zero`: `besselHaar₀(Ω) ≠ 0`.
4. `measure_ne_top`: `besselHaar₀(Ω) ≠ ∞`.
5. `norm_le`: for all `y ∈ B`, `‖y‖ ≤ T^{10}`.
6. `mul_mem`: for all `u ∈ Ω` and `y ∈ G₁` with `‖y‖ ≤ T`, `uy ∈ B`.
7. `measure_slice_le`: for all `y ∈ G₁`, `besselHaar₀({u ∈ besselU0 : uy ∈ B}) ≤ 3·besselHaar₀(Ω)`.

# D47. `New.RealPlace.IsTube.lintegral_indicator_le`

**Statement.** If `IsTube T B Ω` holds and `y ∈ G₁`, then
`∫⁻ 1_B(u y) d besselHaar₀(u) ≤ 3·besselHaar₀(Ω)`, with `u` ranging over `besselU0`.

**Proof.** The lower integral of an indicator is at most the measure of the set (`lintegral_indicator_one_le`), here `{u : uy ∈ B}`. Then apply field 7 of the tube.

# D48. `New.RealPlace.exists_tube`

Pointwise set multiplication is in force.

**Statement.** For `T ∈ ℝ` with `8r ≤ T`, there exist `B ⊆ G₁` and `Ω ⊆ besselU0` with `IsTube T B Ω`.

**Proof.**
1. `r ≥ 1`, so `T ≥ 8 ≥ 1`. Let `ρ = r²T² ≥ 1`. Take `Ω = homogeneousBall ρ` and `B = Ω·{y : ‖y‖ ≤ T}`.
2. Compactness: `Ω` is compact (D43), the norm ball is compact (`isCompact_U_norm_le`), and their set product is compact. Measurability and finiteness of `besselHaar₀(Ω)` follow from compactness of `Ω`. Non-vanishing is D40. The `mul_mem` field is immediate.
3. Norm bound: for an element `uz` of `B`, D42 gives `‖u‖ ≤ (1+ρ)²`. Also `1+ρ ≤ (8r)²T² ≤ T⁴`, since `8r ≤ T`. So `‖uz‖ ≤ (1+ρ)²T ≤ T⁸·T² = T^{10}`.
4. Slice bound: fix `y` and let `slice = {u : uy ∈ B}`.
   - For `u ∈ slice`, write `uy = sz` with `s ∈ Ω` and `‖z‖ ≤ T`. For every `v ∈ slice`, D45 shows `v/(s⁻¹u) ∈ homogeneousBall(ρ+T²)`, since `(v/(s⁻¹u))z = vy`.
   - `measure_le_of_div_mem` gives `besselHaar₀(slice) ≤ besselHaar₀(homogeneousBall(ρ+T²))`.
   - Take `t = T²` in D44, so `ρ = r²t` and `ρ+T² = r²t+t`. This gives the bound by `3·besselHaar₀(Ω)`.

# D49. `New.sigmaFinite_G₁` (instance)

This lies in the root namespace `New`, in the section `RealMeasures`, with measure theory open.

**Statement.** For an implicit shape `𝔰` and an implicit measure `μ` on `𝔰.G₁` that is a Haar measure, `μ` is σ-finite.

**Proof.** Instance inference. `𝔰.G₁` is a locally compact second-countable topological group, so Haar measure on it is σ-finite by the library instance.
