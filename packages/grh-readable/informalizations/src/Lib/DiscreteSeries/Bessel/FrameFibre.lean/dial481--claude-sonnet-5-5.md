---
module: "src/Lib/DiscreteSeries/Bessel/FrameFibre.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "11529a908b6b761fb4bc962577e8e086fb7bece30266e3f5308048aa2da8d19a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 6, "verified": 6, "wrong": 5}
---

# Account of the module (namespace `New.RealPlace`)

## Setting

- The module is a single `noncomputable` section inside the namespace `New.RealPlace`.
- The namespaces `Matrix`, `MeasureTheory`, `Measure`, `Complex`, `Fintype`, `ENNReal` and `Norms.L2Operator` are open.
- Ambient variables:
  - `𝔰` is an implicit `Shape`. Write ϱ = 𝔰.ϱ, κ = 𝔰.κ (a finite type in `Type`), k = 𝔰.k = |κ|, and r = 𝔰.r = |𝔰.BesselIndex|. One has |BesselIndex| = 2ϱ + 1 + k.
  - `n` is a finite type in `Type` (not an arbitrary universe) with decidable equality. It is used only in D4 and D6.
- Notation:
  - Mᴴ denotes the conjugate transpose.
  - ν ∗ₘ ν′ denotes the multiplicative convolution of measures on a group.
  - `volume` on 𝔰.G₁ is the Haar measure `New.haarU` of 𝔰.J₁ (a hermitian involution). `volume` on U(1) is that of the identity form on κ.
- Abbreviations used below (not Lean names):
  - D = 𝔰.definiteCols, the matrix of columns x_i (i ∈ κ).
  - F = 𝔰.frameCols.
  - I = 𝔰.isotropicCols.
  - W = 𝔰.dualCols.
  - Z = 𝔰.freeCols (see D7).
  - J = 𝔰.J₁.
  - ι(h) = the complex matrix of `embedH h`, for h ∈ U(1) on κ.
- All measures on matrices are the product (Lebesgue) `volume`.

---

## D1. `New.RealPlace.conjTranspose_definiteCols_mul_self`

**Statement.** Dᴴ D = 1, the identity matrix on κ.

**Proof.** This is `inclMatrix_gram_eq_one` applied to the map `indexX₀`. Its injectivity hypothesis is discharged by simplification.

## D2. `New.RealPlace.J₁_mul_definiteCols`

**Statement.** J D = D.

**Proof.**
1. Rewrite J by `J₁_eq`: J = I Wᴴ + W Iᴴ + D Dᴴ − z zᴴ, where z = `zCol`.
2. Distribute and reassociate.
3. The term D Dᴴ D collapses to D by D1.
4. The other products of an inclusion-matrix adjoint with D vanish by `inclMatrix_gram_eq_zero`, since the index sets are disjoint.

## D3. `New.RealPlace.embedH_mul_definiteCols`

**Statement.** For h ∈ U(1) on κ, ι(h) D = D h, where h also denotes its κ×κ matrix.

**Proof.**
1. By `coe_embedH`, ι(h) = 1 − D Dᴴ + D h Dᴴ (this is `actOnCols`).
2. Distribute, reassociate, and apply D1 twice.
3. This gives D − D + D h = D h.

## D4. `New.RealPlace.ae_map_mul_eq`

**Statement.** Let X : Type be a measurable space with measure μ. Let f : X → 𝔰.G₁ be measurable, and let E be a complex matrix with rows indexed by BesselIndex and columns by n. Suppose f(x)E = E for every x. Then for μ.map f-almost every g ∈ 𝔰.G₁, gE = E.

**Proof.**
1. Use `ae_map_iff` with the a.e.-measurability of f.
2. The set {g : gE = E} is measurable, being the equalizer of two measurable matrix-valued functions (`measurableSet_eq_fun`).
3. The pulled-back statement is the hypothesis, holding everywhere.

## D5. `New.RealPlace.leFibreMeasure_definiteCols`

**Statement.** A `LeFibreMeasure` relation holds. Its data are as follows.
- The ambient measure on Matrix(BesselIndex, κ, ℂ) is the image of `volume` on Matrix(κ, κ, ℂ) under x ↦ D x.
- The base measure is `volume` on Matrix(κ, κ, ℝ).
- The fibre map is `gramCoords J`.
- The base point is `gramCoords J D`.
- The bounding measure is the image under g ↦ gD of the measure ofReal(vol_U(k)/2^k) • (volume.map embedH).

Here vol_U is `New.volU`, and `volume.map embedH` is the pushforward of Haar measure on U(1) to 𝔰.G₁.

**Proof.** Put φ(x) = D x.
1. **Gram identity.** `gramCoords J (φ x) = gramCoords 1 x`. This uses `gram_mul`, then D2 (J D = D), then D1.
2. **Haar bound on U(1).**
   - `leGramFibre_haar` for the identity form on κ gives the `LeFibreMeasure` relation, for the map x ↦ gramCoords 1 x, at base point gramCoords 1 1.
   - The bounding measure is the image of ofReal(vol_U(k)/2^k) • volume on U(1) under h ↦ h·1.
   - Rewrite this with the gram identity so that the fibre map becomes `gramCoords J ∘ φ`.
3. **Transport along φ.** `LeFibreMeasure.map` is applied with φ, which is continuous and measurable.
4. **Simplification.** Use `Measure.map_smul`, `Measure.map_map`, the identity h·1 = h, and D3 (ι(h) D = D h). This identifies the transported bounding measure with the stated one.

## D6. `New.LeGramFibre.mconv_embedH_le`

**Statement.**
- Let e : n ⊕ κ ≃ BesselIndex be an equivalence with e(inr i) = `indexX₀ i` for all i ∈ κ.
- Let m be an s-finite measure on 𝔰.G₁.
- Assume `LeGramFibre J E m`, where E = `inclMatrix ℂ (e ∘ inl)`.

Then
m ∗ₘ (volume.map embedH) ≤ ofReal( vol_U(r) / vol_U(k) / 2^{2ϱ+1} ) • volume.

**Proof.** Put c = vol_U(k)/2^k. It is positive by `volU_pos`.
1. Eᴴ E = 1, by `inclMatrix_gram_eq_one`, since e∘inl is injective.
2. Dᴴ E = 0, by `inclMatrix_gram_eq_zero`, because the images of e∘inl and `indexX₀` are disjoint.
3. Eᴴ J D = 0. Take the adjoint of step 2 and use D2.
4. **Linear fibre bound.**
   - `leFibreMeasure_conjTranspose_mul_mul` is used with E and R = D and the zero matrix M = 0.
   - Its hypotheses are step 1, D1, step 3, and the cardinality relation |n| + |κ| = |BesselIndex|, which follows from e.
   - The result is a `LeFibreMeasure` relation for y ↦ Eᴴ J y, at base point Eᴴ J D.
   - The bounding measure is the image of `volume` under x ↦ D x.
5. `joinCols e (E, D)` is the identity matrix. This is checked by unfolding the linear equivalence and using the hypothesis on e.
6. Every ι(u), u ∈ U(1), fixes E: ι(u)E = E. This follows from `coe_embedH`, the formula for `actOnCols`, and step 2.
7. **Combined bound.** Compose step 4 with D5 using `LeFibreMeasure.trans`, with a continuity side condition. The result is a `LeFibreMeasure` relation for y ↦ (Eᴴ J y, gramCoords J y) on Matrix(BesselIndex, κ, ℂ). The bounding measure is the image under g ↦ gD of ofReal(c) • volume.map embedH.
8. **Haar bound for the convolution.** `LeGramFibre.append` is applied to:
   - the hypothesis on m;
   - the decomposition of step 5;
   - step 7;
   - the a.e.-fixing property, from D4 and step 6, scaled by `ae_smul_measure`.

   This gives `LeGramFibre J 1 (m ∗ₘ (ofReal c • volume.map embedH))`.
9. **Constant identity.** vol_U(r)/vol_U(k)/2^{2ϱ+1} = c⁻¹ · vol_U(|B|)/2^{|B|}, where B = BesselIndex. This uses r = |B| = 2ϱ+1+k.
10. **Chain.**
    - Pull the scalar out: m ∗ₘ (volume.map embedH) = ofReal(c⁻¹) • (m ∗ₘ (ofReal(c) • volume.map embedH)). This uses `mconv_smul_right`, `smul_smul`, and c ≠ 0.
    - Bound the inner convolution by `LeGramFibre.le_haar` applied to step 8. This gives at most ofReal(c⁻¹) • ofReal(vol_U(|B|)/2^{|B|}) • volume.
    - Merge the scalars with the constant identity and `ENNReal.ofReal_mul`.

## D7. `New.Shape.freeCols` (abbrev)

For an explicit 𝔰 : Shape, `𝔰.freeCols` is the complex matrix with rows indexed by BesselIndex and columns indexed by Fin ϱ ⊕ κ. It is `fromCols` of the isotropic columns and the definite columns, so its left block is I and its right block is D.

## D8. `New.RealPlace.conjTranspose_frameCols_mul_self`

**Statement.** Fᴴ F = 1, the identity on Fin(ϱ+1).

**Proof.** Apply `inclMatrix_gram_eq_one`. Injectivity of `besselFrame` is checked by simplification, splitting indices of Fin(ϱ+1) into the last one and the earlier ones.

## D9. `New.RealPlace.conjTranspose_freeCols_mul_self`

**Statement.** Zᴴ Z = 1, the identity on Fin ϱ ⊕ κ.

**Proof.** Check entrywise. Unfold `inclMatrix`, the matrix product and the identity matrix, then simplify. Both sides reduce to whether two basis indices coincide.

## D10. `New.RealPlace.frameCols_gram_freeCols`

**Statement.** Fᴴ J Z = 0.

**Proof.** Check entrywise. Expand J by `J₁_eq`, unfold `inclMatrix` and the matrix product, split frame indices as in D8, and simplify.

## D11. `New.RealPlace.card_frame_add_card_free`

**Statement.** |Fin(ϱ+1)| + |Fin ϱ ⊕ κ| = |BesselIndex|.

**Proof.** Cardinality arithmetic: both sides equal 2ϱ + 1 + k.

## D12. `New.RealPlace.unipotentOf_mul_dualCols_add`

**Statement.**
- Let q = (q₁, q₂) be a `UnipotentParams`, with q₁ complex ϱ×κ and q₂ real ϱ×ϱ.
- Let a be a complex ϱ×ϱ matrix.
- Write u(q) for the matrix of `unipotentOf q`.

Then
u(q)(W + I a) = W + I (sk(q₂) + a − ½ q₁q₁ᴴ) + D(−q₁ᴴ),
where sk = `skewOfReal`.

**Proof.**
1. Insert the explicit matrix formula `val_unipotentOf_coe`.
2. Expand by distributivity and associativity.
3. Evaluate the column pairings with `inclMatrix_gram_eq_one`, `inclMatrix_gram_eq_zero` and `inclMatrix_gram_mul_eq_zero`.
4. Rearrange the remaining sum in an additive commutative group.

## D13. `New.RealPlace.lintegral_eq_unipotent_coords`

**Statement.** Let K : Matrix(BesselIndex, Fin ϱ, ℂ) → [0,∞] be measurable. Then
∫⁻ over p ∈ Matrix(Fin ϱ ⊕ κ, Fin ϱ, ℂ) of K(W + Z p)
= (2^ϱ)⁻¹ · ∫⁻_t ∫⁻_q K( u(q)(W + I·(½ herm(t))) ).
Here t ranges over real ϱ×ϱ matrices, q over `UnipotentParams`, and herm = `hermOfReal`.

**Proof.**
1. Put F(a, b) = K(W + I a + D(−bᴴ)), for a complex ϱ×ϱ and b complex ϱ×κ.
2. The map (a, b) ↦ the matrix with rows a and −bᴴ stacked is measure preserving. It is the composite of `measurePreserving_fromRows` with negation (Haar measures on matrices are negation-invariant) and `measurePreserving_conjTranspose`.
3. Since Z p = I a + D(−bᴴ) when p has rows a and −bᴴ, the left side equals ∫⁻_b ∫⁻_a F(a, b). The order is exchanged using Tonelli (`lintegral_prod_symm'`).
4. For fixed b:
   - Translate a by ½ b bᴴ, using translation invariance.
   - Apply `lintegral_eq_skewOfReal_add_hermOfReal`. Here card_fin gives the constant (2^ϱ)⁻¹.
   - This turns the inner integral into (2^ϱ)⁻¹ ∫⁻_t ∫⁻_s F(sk(s) + ½ herm(t) − ½ b bᴴ, b).
5. By D12 with a = ½ herm(t), the integrand equals K(u((b, s))(W + I·½ herm(t))).
6. Write the volume on UnipotentParams as a product measure and apply `lintegral_prod`. Pull out the constant, and swap the order of the integrals in b and t using `lintegral_lintegral_swap`.

## D14. `New.RealPlace.leFibreMeasure_dualCols`

**Statement.** A `LeFibreMeasure` relation holds. Its data are as follows.
- The ambient measure is `volume` on Matrix(BesselIndex, Fin ϱ, ℂ).
- The base measure is `volume` on the product Matrix(Fin(ϱ+1), Fin ϱ, ℂ) × Matrix(Fin ϱ, Fin ϱ, ℝ).
- The fibre map is y ↦ (Fᴴ J y, gramCoords J y).
- The base point is (Fᴴ J W, gramCoords J W).
- The bounding measure is the image under g ↦ gW of (2^ϱ)⁻¹ • (besselHaar₀.map Subtype.val), where `besselHaar₀` is the measure on the frame-fixing unipotent group.

**Proof.**
1. **Reconstruction identity.** J F (Fᴴ J W) = W. It is proved entrywise using `J₁_eq`, the definition of `inclMatrix`, and splitting the sum over Fin(ϱ+1) into its last term and the others (`Fin.sum_univ_castSucc`).
2. Let μ be the image of `volume` on Matrix(Fin ϱ ⊕ κ, Fin ϱ, ℂ) under p ↦ W + Z p.
3. **Linear part.**
   - Apply `leFibreMeasure_conjTranspose_mul_mul` with E = F and R = Z, and with M = Fᴴ J W.
   - The hypotheses are D8, D9, D10 and D11.
   - The result is, after rewriting with step 1, a `LeFibreMeasure` relation for y ↦ Fᴴ J y, at base point Fᴴ J W, with bounding measure μ.
4. For real t and q ∈ UnipotentParams, put ψ(t, q) = u(q)(W + I·½ herm(t)).
5. **Gram of ψ.** `gramCoords J (ψ t q) = t`. Use `gramCoords_U_mul` (u(q) ∈ G₁ preserves gram coordinates) and `gramCoords_eq_iff`. Then expand with `J₁_eq` and the column orthogonality lemmas, and finish by linear arithmetic.
6. ψ(0, q) = u(q) W, and gramCoords J W = 0 (from step 5 at t = 0, q = 0).
7. **Gram fibre bound.**
   - A `LeFibreMeasure` relation is proved for the ambient measure μ, the base measure `volume`, the map `gramCoords J`, and the base point 0.
   - The bounding measure is the image under ψ(0, ·) of the constant-density measure with density (2^ϱ)⁻¹.
   - This uses `LeFibreMeasure.of_coordinates`, with:
     - parameter space UnipotentParams;
     - weight the constant (2^ϱ)⁻¹;
     - V the whole space;
     - the fibre property from step 5;
     - continuity of ψ in t;
     - the integral inequality from D13, after the change of variables `lintegral_map`.
8. **Conclusion.** Combine steps 3 and 7 by `LeFibreMeasure.trans`. Simplify using `withDensity_const`, the definition of `besselHaar₀`, `Measure.map_smul`, `Measure.map_map`, and the identification of the volume on UnipotentParams with a product measure.

## D15. `New.RealPlace.fixerHaar` (def)

For an explicit `𝔰 : Shape`, `fixerHaar 𝔰` is a measure on 𝔰.G₁. It is the multiplicative convolution (besselHaar₀.map Subtype.val) ∗ₘ (volume.map embedH). That is, it is the convolution of the pushforward of `besselHaar₀` to 𝔰.G₁ with the pushforward of Haar measure on U(1) by `embedH`.

## D16. `New.RealPlace.instSFiniteSubtypeGeneralLinearGroupBesselIndexComplexMemSubgroupG₁FixerHaar` (instance)

**Statement.** `fixerHaar 𝔰` is s-finite.

**Proof.** Unfold the definition. Typeclass inference shows that the convolution of the two pushforward measures is s-finite.

## D17. `New.LeGramFibre.mconv_fixerHaar_le`

**Statement.** Let m be an s-finite measure on 𝔰.G₁ with `LeGramFibre J F m`. Then
m ∗ₘ fixerHaar 𝔰 ≤ ofReal( vol_U(r) / vol_U(k) / 2^{ϱ+1} ) • volume.

**Proof.**
1. **Equivalence.**
   - Define e : (Fin(ϱ+1) ⊕ Fin ϱ) ⊕ κ → BesselIndex by combining `besselFrame`, `eStar` and `indexX₀`.
   - It is injective, checked by simplification with the Fin(ϱ+1) case split.
   - Its two sides have equal cardinality, so it is bijective.
2. Put ν = besselHaar₀.map Subtype.val.
3. **Fixing.** ν-a.e. g satisfies gF = F.
   - By D4, it suffices to prove this for each u in the frame-fixing unipotent group.
   - Write u = `unipotentOf q`, by `mem_besselU0_iff_unipotentOf`.
   - Expand with the explicit matrix formula `val_unipotentOf_coe` and the orthogonality of inclusion matrices, splitting frame indices.
4. **Pairs of vectors.**
   - `LeGramFibre J (inclMatrix ℂ (e ∘ inl)) (m ∗ₘ ((2^ϱ)⁻¹ • ν))` is obtained from `LeGramFibre.append`.
   - Its inputs are:
     - the hypothesis on m;
     - the identity equivalence on the first block, with the `joinCols` decomposition checked entrywise;
     - D14 as the remaining-block bound;
     - step 3, scaled via `ae_smul_measure`.
   - Here e ∘ inl lists the frame columns followed by the dual columns.
5. **Constant identity.** 2^ϱ · vol_U(r)/vol_U(k)/2^{2ϱ+1} = vol_U(r)/vol_U(k)/2^{ϱ+1}, by field arithmetic.
6. **Chain.**
   - Rewrite m ∗ₘ fixerHaar as 2^ϱ • ((m ∗ₘ ((2^ϱ)⁻¹ • ν)) ∗ₘ (volume.map embedH)). This uses `mconv_smul_right`, `mconv_smul_left` and `mconv_assoc`, together with cancellation of 2^ϱ and its inverse.
   - Apply D6 to step 4, with the equivalence e and the hypothesis on e holding by reflexivity. This bounds the inner convolution by ofReal(vol_U(r)/vol_U(k)/2^{2ϱ+1}) • volume.
   - Merge scalars with step 5, `ENNReal.ofReal_mul`, and `ENNReal.ofReal_pow` for 2^ϱ.
