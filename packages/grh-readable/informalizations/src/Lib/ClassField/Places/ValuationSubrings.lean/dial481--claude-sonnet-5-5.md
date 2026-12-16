---
module: "src/Lib/ClassField/Places/ValuationSubrings.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f44aebeb1ab97c8422f9c9882fbc12f3d3f82d108d6b4ddad8e6b15c8b2fec32", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 55, "undecided": 27, "verified": 3, "wrong": 25}
---

# Account of the module

## Setting

- The whole module is one `noncomputable section`. It has three parts: "Places" (D1–D30), "PadicEmbedding" (D31–D53) and "EfgFormula" (D54–D55).
- All the field and group types (K, L, Ω, Γ, E, F) are universe-polymorphic. The exceptions are `New.Ω`, the fixed algebraic closure of ℚ, and `New.ClosurePlace` (valuation subrings of `New.Ω`). Both are in `Type`.
- For a field X, write 𝓞X for `NumberField.RingOfIntegers X`, the integral closure of ℤ in X. For a finite place v, write 𝔭_v for its prime ideal `v.asIdeal`.
- `exp` denotes `WithZero.exp` in ℤᵐ⁰.

**Places part: ambient variables.**
- K and Ω are fields with `Algebra K Ω`.
- Γ is a group with a `MulSemiringAction Γ Ω`.
- A, A′ are valuation subrings of Ω.
- w is a ℤᵐ⁰-valued valuation on K.
- v, v′ are elements of `New.FinPlace K`.
- L is a field with `Algebra K L`, `Algebra L Ω` and `IsScalarTower K L Ω`.
- A hypothesis "h : IsPlaceOver A v" is in force only where a statement mentions it. `IsPlaceOver A v` is the property that, for every x ∈ 𝓞K, the valuation of the image of x in Ω is < 1 exactly when x ∈ 𝔭_v.
- D1–D5 are in namespace `New.Cohomology`, D6 is in `New`, and D7–D17 are in `New.IsPlaceOver`.
- Midway through, `NumberField K` and `NumberField L` are assumed. Then K is made explicit, together with `[TopologicalSpace Γ]`, `[G : IsProGalois Γ K Ω]` and `[Algebra.IsAlgebraic K Ω]`. Later K is implicit again, and still later Γ is made explicit.

**PadicEmbedding part: ambient variables.**
- Namespace `New`.
- E is a number field.
- p is a natural number with `Fact p.Prime`.
- F is a normed field that is ultrametric (`IsUltrametricDist F`), of characteristic 0 (`CharZero F`), and a normed ℚ_[p]-algebra (`PadicField F p`). Note that `CharZero F` is omitted in D31–D35, D38, and D51, while `IsUltrametricDist F` is omitted in D39.
- σ : E →+* F is a ring homomorphism.
- `valuation` is the ℝ≥0-valued valuation x ↦ ‖x‖ of a normed field.
- "conj" is complex conjugation, `starRingEnd E`, on a CM field. From D51 on, E is assumed CM.

**EfgFormula part.** K, L are fields with `Algebra K L`, and w : `FinPlace L`. In D55, `NumberField K`, `NumberField L`, and `IsGalois K L` are additionally assumed (these are omitted in D54).

---

## D1. `New.Cohomology.algebraMap_ringOfIntegers_mem`

A is an explicit argument. For every x ∈ 𝓞K, the image of x in Ω lies in A.

*Proof.* A valuation subring is integrally closed in Ω. An element x ∈ 𝓞K is integral over ℤ, so its image in Ω is too. Integral closedness of A then places it in A.

## D2. `New.Cohomology.centrePrime`

Explicit arguments: a field K with `Algebra K Ω`, and A : `ValuationSubring Ω`. The result is an ideal of 𝓞K.

It is the preimage, under the ring map 𝓞K → A, of the maximal ideal of the local ring A. That map is x ↦ (image of x in Ω), with codomain restricted to A by D1.

## D3. `New.Cohomology.mem_centrePrime`

For x ∈ 𝓞K: x ∈ centrePrime K A ⇔ `valuationVia K A x` < 1. Here `valuationVia K A x` is the A-valuation of the image of x in Ω. The proof is the characterisation of the maximal ideal of a valuation ring by "valuation < 1" (`ValuationSubring.valuation_lt_one_iff`).

## D4. `New.Cohomology.instHasExtensionValueGroupComapAlgebraMapValuation_lib`

Instance. Let k be a field with `Algebra K k`, `Algebra k Ω` and `IsScalarTower K k Ω`. Let v_K be the pullback of the valuation of A along K → Ω, and v_k the pullback along k → Ω. Then v_k is an extension of v_K, meaning v_K is equivalent to the pullback of v_k along K → k.

*Proof.* By the tower condition, the structure map K → Ω factors through k. So v_K is literally the pullback of v_k, and the equivalence is reflexivity.

## D5. `New.Cohomology.isUniformiser_iff_of_isEquiv`

Implicit arguments: A, w, π. Hypotheses:
1. The pullback of A's valuation along K → Ω is equivalent to w.
2. Some p ∈ K has w(p) = exp(−1).

Conclusion: `IsUniformiser A π` ⇔ w(π) = exp(−1).

*Proof.* By equivalence, for x ∈ K:
- (i) A-valuation of x < 1 ⇔ w(x) ≤ exp(−1). This uses that in ℤᵐ⁰, "y < 1" and "y ≤ exp(−1)" coincide.
- (ii) A-valuation of x ≤ A-valuation of π ⇔ w(x) ≤ w(π).

So the uniformiser condition reads: for all x, w(x) ≤ exp(−1) ⇔ w(x) ≤ w(π).
- If w(π) = exp(−1), this is immediate.
- Conversely, take x = π to get w(π) ≤ exp(−1). Take x = p, where w(p) = exp(−1), to get exp(−1) ≤ w(π). Antisymmetry gives equality.

## D6. `New.instIsPrimeRingOfIntegersCentrePrime`

Instance: `centrePrime K A` is a prime ideal of 𝓞K. It is the preimage of a prime ideal under a ring homomorphism.

## D7. `New.IsPlaceOver.of_le_centrePrime`

Assume `NumberField K`, v : `FinPlace K`, and 𝔭_v ≤ centrePrime K A. Then `IsPlaceOver A v`.

*Proof.* 𝔭_v is maximal (a nonzero prime in a Dedekind domain), and centrePrime K A is proper, being prime. So the inclusion is an equality. The defining equivalence of `IsPlaceOver` is then D3 rewritten along that equality.

## D8. `New.IsPlaceOver.isPlaceOver_below`

Let u : `FinPlace L` with `IsPlaceOver A u`, where L is regarded as the base field. Then `IsPlaceOver A (u.below K)`.

*Proof.* For x ∈ 𝓞K, apply the hypothesis to the image of x in 𝓞L. Using the tower relation for the algebra maps and the description of membership in the pulled-back prime (`FinPlace.mem_comap`), this is the required equivalence.

## D9. `New.IsPlaceOver.centrePrime_liesOver`

From `IsPlaceOver A v`: the ideal centrePrime Ω A of 𝓞Ω lies over 𝔭_v. That is, 𝔭_v is the preimage of centrePrime Ω A under 𝓞K → 𝓞Ω.

*Proof.* Compare elements. For x ∈ 𝓞K, x ∈ 𝔭_v ⇔ the A-valuation of its image is < 1 (hypothesis) ⇔ its image is in centrePrime Ω A (D3).

## D10. `New.IsPlaceOver.isEquiv`

Assume `NumberField K` and `IsPlaceOver A v`. Then the pullback of A's valuation along K → Ω is equivalent to the v-adic valuation `v.valuation K`.

*Proof.*
1. For y ∈ 𝓞K, y ∈ 𝔭_v ⇔ (image of y = 0) or (inverse of the image ∉ A). This comes from the hypothesis and the description of non-units of a valuation ring.
2. The localisation of 𝓞K at 𝔭_v (the valuation subring of K at v) lies inside the preimage of A in K. An element a/s with s ∉ 𝔭_v has image of s⁻¹ in A, and images of integers lie in A by D1.
3. The preimage of A in K is not all of K. Otherwise every nonzero y ∈ 𝔭_v would have inverse image in A, contradicting step 1, and then 𝔭_v = 0, contradicting v being a nonzero prime.
4. A valuation subring contained in a proper valuation subring is equal to it (`ValuationSubring.eq_of_le_of_ne_top`). So the localisation equals the preimage of A.
5. Equivalence of valuations is equality of valuation subrings. Conclude using that the v-adic valuation has valuation subring the localisation at 𝔭_v.

## D11. `New.IsPlaceOver.valuationVia_eq_one_iff`

Assume `NumberField K`, `IsPlaceOver A v`, x ∈ K. Then `valuationVia K A x` = 1 ⇔ `v.valuation K x` = 1. This is D10 combined with the fact that equivalent valuations take value 1 simultaneously.

## D12. `New.IsPlaceOver.unique`

If `IsPlaceOver A v` and `IsPlaceOver A v′`, then v = v′.

*Proof.* By D9, 𝔭_v and 𝔭_{v′} are both the preimage of centrePrime Ω A in 𝓞K, so they are equal. Equality of finite places follows from equality of their ideals.

## D13. `New.IsPlaceOver.valuation_natCast_lt_one_iff`

Given `IsPlaceOver A v` and n ∈ ℕ: the A-valuation of n in Ω is < 1 ⇔ n (as an element of 𝓞K) lies in 𝔭_v. This is the hypothesis applied to n, after adjusting casts.

## D14. `New.IsPlaceOver.valuation_natCast_eq_one_iff`

Given `IsPlaceOver A v` and n ∈ ℕ: the A-valuation of n equals 1 ⇔ n ∉ 𝔭_v.

*Proof.* The valuation of an element of A is at most 1. Combined with D13, the value is 1 exactly when it is not < 1.

## D15. `New.IsPlaceOver.valuation_q_lt_one`

Assume `NumberField K` and `IsPlaceOver A v`. Then the A-valuation of v.q (the absolute norm of 𝔭_v) is < 1.

*Proof.* By D13, it suffices that the absolute norm of 𝔭_v lies in 𝔭_v. This is the lemma `absNorm_mem`.

## D16. `New.IsPlaceOver.isUniformiser_iff`

Assume `NumberField K`, `IsPlaceOver A v`, π ∈ K. Then `IsUniformiser A π` ⇔ `v.valuation K π` = exp(−1).

*Proof.* Apply D5 with w the v-adic valuation. Hypothesis 1 of D5 is D10. Hypothesis 2 is the existence of an element of v-adic valuation exp(−1) (`valuation_exists_uniformizer`).

## D17. `New.IsPlaceOver.smul`

Assume `SMulCommClass Γ K Ω`, `IsPlaceOver A v` and g ∈ Γ. Then `IsPlaceOver (g • A) v`.

*Proof.* For x ∈ 𝓞K, the element g·(image of x) equals the image of x, since Γ commutes with K. The identity "(g•A)-valuation of g·y < 1 ⇔ A-valuation of y < 1" (`smul_apply_smul_lt_one_iff`) then reduces the claim to the hypothesis for x.

## D18. `New.FinPlace.isPlaceOver_placeOver`

Assume `NumberField K`, an algebra structure K → `New.Ω`, and v : `FinPlace K`. Then the chosen valuation subring `placeOver v` of `New.Ω` lies over v.

*Proof.* By `isPlaceOver_placeOver_of_exists` it suffices to find some valuation subring of `New.Ω` over v.
1. Let R be the localisation of 𝓞K at 𝔭_v. By `exists_factor_valuationRing` applied to R → `New.Ω`, there is a valuation subring B of `New.Ω` dominating the image of R. In particular the induced map R → B is local (`h_loc`).
2. To show B lies over v, use D7. Let x ∈ 𝔭_v. Its image in R lies in the maximal ideal of R. If the image of x in B were a unit, locality would make the image in R a unit, a contradiction. So the image of x is in the centre prime of B.

## D19. `New.ratPlace`

Given a prime number p (implicit) and a proof of primality (explicit), this is a finite place of ℚ. It is the place whose prime ideal is the ideal generated by p in 𝓞ℚ. Primality of this ideal comes from two private lemmas: its absolute norm is p, and an ideal with irreducible absolute norm is prime.

## D20. `New.q_ratPlace`

For prime p, `(ratPlace hp).q = p`. It is the first private lemma, which gives the absolute norm of (p) as p.

## D21. `New.valuation_eq_one_of_ne_ratPlace`

For prime p and a finite place w of ℚ with w ≠ `ratPlace hp`: the w-adic valuation of p equals 1.

*Proof.* The valuation of an integer is 1 exactly when it is not in the prime ideal. Suppose p ∈ 𝔭_w. Then 𝔭_w divides (p). Two prime ideals where one divides the other are equal, so w = `ratPlace hp`, a contradiction.

## D22. `New.valuation_ratPlace`

For prime p, the `ratPlace hp`-adic valuation of p equals exp(−1).

*Proof.* The valuation of an element of the ring of integers is its integral valuation. For a generator of the prime's ideal (p ≠ 0, from p being prime), the integral valuation is exp(−1) (`intValuation_singleton`).

## D23. `New.isPlaceOver_ratPlace_of_valuation_lt_one`

Let p be prime and A a valuation subring of `New.Ω` with A-valuation of p less than 1. Then `IsPlaceOver A (ratPlace hp)`.

*Proof.* By D7 it suffices that the ideal (p) lies in centrePrime ℚ A, i.e. p ∈ centrePrime ℚ A. By D3 this is the hypothesis.

## D24. `New.exists_rat_place_of_prime`

For prime p there is a finite place v of ℚ with all of:
1. v.q = p, and every place w ≠ v has w-adic valuation of p equal to 1;
2. the v-adic valuation of p is exp(−1);
3. every valuation subring A of `New.Ω` with A-valuation of p < 1 lies over v.

*Proof.* Take v = `ratPlace hp`. The parts are D20 with D21, then D22, then D23.

## D25. `New.instIsAlgebraicRingOfIntegers_lib`

Instance. Under `NumberField K` and `Algebra.IsAlgebraic K Ω`, Ω is algebraic over 𝓞K. The proof transfers algebraicity from the fraction field K to 𝓞K (`IsFractionRing.comap_isAlgebraic_iff`).

## D26. `New.instIsGaloisGroupRingOfIntegers_lib`

Instance. Under the same context (with a topology on Γ and `IsProGalois Γ K Ω`), Γ is a Galois group of 𝓞Ω over 𝓞K.

*Proof.*
1. By D25 and the fact that 𝓞Ω is the integral closure of 𝓞K in Ω, the ring 𝓞Ω has fraction field Ω.
2. The Galois-group property then passes from the fields to the rings (`of_isFractionRing`).

## D27. `New.exists_isPlaceOver_of_val_ne_one`

K is an explicit argument. The context is `NumberField K` and `Algebra.IsAlgebraic K Ω` (`Γ` and `IsProGalois Γ K Ω` are omitted). Take a valuation subring A of Ω and x ∈ Ω with x ≠ 0 and A-valuation of x ≠ 1. Then some v : `FinPlace K` has `IsPlaceOver A v`.

*Proof.*
1. Take the ideal centrePrime K A, prime by D6. The place `IsPlaceOver` then follows from D7 with the trivial inclusion. It remains to show this ideal is nonzero.
2. Suppose it were 0. Then A's valuation is trivial on 𝓞K. Indeed, a nonzero y ∈ 𝓞K has image not in the maximal ideal, since y ∉ centrePrime. So the image is a unit of A and its valuation is 1.
3. A valuation that is trivial on 𝓞K and nontrivial at a nonzero x forces x to be transcendental over 𝓞K (`transcendental_of_ne_one`). This contradicts D25.

## D28. `New.finite_ramified`

Context: `NumberField K`, `IsProGalois Γ K Ω`, `Algebra.IsAlgebraic K Ω`, K implicit. Let U be an open subgroup of Γ. Then for all but finitely many nonzero primes v of 𝓞K, every valuation subring A of Ω lying over v has inertia group (`New.inertiaGroup Γ A`) contained in U.

*Proof.*
1. For each v let S_v be the union of the inertia groups of all A over v. Let ℓ be the filter on Γ obtained by letting v range over the cofinite filter and taking the principal filter of S_v.
2. If ℓ ≤ 𝓝(1), then U ∈ 𝓝(1) gives that S_v ⊆ U for cofinitely many v, which is the claim. So we show ℓ ≤ 𝓝(1).
3. Since Γ is compact, it suffices to show that any cluster point g of ℓ is 1.
4. By D26 the action of Γ on 𝓞Ω is faithful. So it suffices to show g·x = x for every x ∈ 𝓞Ω. Suppose g·x ≠ x for some x.
5. The map σ ↦ σ·x is locally constant, so ℓ frequently lies in {σ : σ·x = g·x}.
6. Let I be the contraction to 𝓞K of the principal ideal generated by g·x − x. It is nonzero, so only finitely many primes divide it.
7. Take v outside this finite set, A over v, and σ ∈ S_v with σ·x = g·x. The inertia condition says the A-valuation of σ·x − x is < 1. So g·x − x ∈ centrePrime Ω A.
8. By D9, I ⊆ 𝔭_v, so v divides I. This is a contradiction.

## D29. `New.IsPlaceOver.exists_above`

Assume `NumberField K`, `NumberField L`, the tower K → L → Ω, `Algebra.IsAlgebraic L Ω` (the hypothesis over K is not needed), and `IsPlaceOver A v` for v : `FinPlace K`. Then there is u : `FinPlace L` with `IsPlaceOver A u` and `u.below K = v`.

*Proof.*
1. Let n = absNorm 𝔭_v. Its image in Ω is nonzero. By the hypothesis and `absNorm_mem`, its A-valuation is < 1, hence ≠ 1.
2. D27, applied with L as base, gives u with `IsPlaceOver A u`.
3. By D8, A lies over `u.below K`. By D12, together with the hypothesis, `u.below K = v`.

## D30. `New.IsPlaceOver.exists_smul`

Γ is an explicit argument. Context: `NumberField K`, `IsProGalois Γ K Ω`, `Algebra.IsAlgebraic K Ω`. Assume `IsPlaceOver A v` and `IsPlaceOver A′ v`. Then there is g ∈ Γ with g•A = A′.

*Proof.*
1. Γ acts continuously on 𝓞Ω with its discrete structure, because stabilisers of elements are open.
2. By D9, centrePrime Ω A and centrePrime Ω A′ both lie over 𝔭_v. The transitivity result for profinite groups on primes above a given prime (`IsInvariant.exists_smul_of_under_eq_of_profinite`) gives g with centrePrime Ω A′ = g • centrePrime Ω A.
3. Fix x ∈ Ω. Let F be the fixed field of the stabiliser of x, an open subgroup. It is a number field finite over K, and x ∈ F.
4. By D29, applied to A′ in the tower K → F → Ω, there is a place w of F with A′ over w.
5. Show g•A is over w. For y ∈ 𝓞F, transport the equality of centre primes by g, using `smul_apply_smul_lt_one_iff`, D3, and the fact that membership in g•I is equivalent to g⁻¹-translate membership in I.
6. By D10 applied in the base F, the pullbacks of the valuations of g•A and A′ to F are both equivalent to the w-adic valuation, hence to each other. Evaluating this equivalence at the elements x and 1 shows x ∈ g•A ⇔ x ∈ A′.

---

## D31. `New.norm_le_one_of_isIntegral`

Here F is an ultrametric normed field. Take a commutative ring R, a ring homomorphism ι : R → F (explicit) and x ∈ R integral over ℤ. Then ‖ι x‖ ≤ 1.

*Proof.* The closed unit ball (valuation ring) of the pulled-back valuation is integrally closed. The element x is integral over ℤ, hence over that subring. So x belongs to it.

## D32. `New.norm_ringOfIntegers_le`

Here E is a field (without `[NumberField E]`) and F is an ultrametric normed field (without `[CharZero F]`, `p`, `[Fact p.Prime]`, or `[PadicField F p]`). For σ : E → F and x ∈ 𝓞E, ‖σ x‖ ≤ 1. This is D31 with ι = σ, using that elements of 𝓞E are integral over ℤ.

## D33. `New.placeOfEmb`

Definition, with σ : E → F explicit (without `[CharZero F]`), giving a finite place of E.
- Its ideal is `centrePrime E` of the valuation subring of E attached to x ↦ ‖σ x‖.
- Primality is a preimage of a prime.
- Nonzeroness: ‖σ(p)‖ = ‖p‖ < 1 (`norm_p_lt_one`), so p ∈ 𝓞E lies in the centre prime. If the ideal were 0, then p = 0 in 𝓞E, contradicting p ≠ 0.

Afterwards `placeOfEmb` is declared irreducible.

## D34. `New.isEquiv_placeOfEmb`

The valuation x ↦ ‖σ x‖ on E is equivalent to the `placeOfEmb σ`-adic valuation (`[CharZero F]` is omitted).

*Proof.* It is equivalent to the valuation of its own valuation subring. That subring lies over `placeOfEmb σ` by D7, taking Ω = E and the trivial inclusion. D10 then gives equivalence with the place-adic valuation. Compose the two equivalences.

## D35. `New.mem_placeOfEmb`

A simp lemma (`[CharZero F]` is omitted). For x ∈ 𝓞E: x ∈ 𝔭_{placeOfEmb σ} ⇔ ‖σ x‖ < 1. It is the membership criterion for the maximal ideal of the valuation subring.

## D36. `New.complexToCp`

Abbreviation. For p with `Fact p.Prime` and ι : ℂ ≃+* `PadicAlgCl p` (explicit), this is the ring homomorphism ℂ → ℂ_[p] obtained by composing ι with the canonical map `PadicAlgCl p` → ℂ_[p].

## D37. `New.inducedPrime`

Abbreviation. Assume an instance of `PadicIso p`. For σ : E → ℂ (explicit) it is the finite place `placeOfEmb` of the composite of σ with the chosen ring isomorphism ιℓ : ℂ ≃ `PadicAlgCl p`. Here F = `PadicAlgCl p`.

## D38. `New.natCast_mem_placeOfEmb`

A simp lemma of high priority (`[CharZero F]` is omitted). p ∈ 𝔭_{placeOfEmb σ}. It follows from D35 and ‖p‖ < 1 (`norm_p_lt_one`).

## D39. `New.instFiniteDimensionalPadicSubtypeMemIntermediateFieldAdjoinRangeCoeRingHom_lib`

Instance (`[CharZero F]` is assumed, while `[IsUltrametricDist F]` is omitted). The intermediate field of F over ℚ_[p] generated by σ(E) is finite-dimensional over ℚ_[p].

*Proof.*
1. The image σ(E) is a subfield of F over ℚ, isomorphic to E, so finite over ℚ.
2. The rank over ℚ_[p] of the field generated by an algebraic ℚ-extension is bounded by its rank over ℚ (`adjoin_rank_le_of_isAlgebraic_right`).
3. That rank is finite, so the extension is finite-dimensional.

## D40. `New.exists_placeOfEmb_extension`

There is a ring homomorphism φ from the completion of E at `placeOfEmb σ` into F such that:
- φ is continuous;
- φ restricted to E (via the canonical map into the completion) equals σ;
- every φ(x) lies in the field generated over ℚ_[p] by σ(E);
- the valuation x ↦ ‖φ x‖ is equivalent to the valuation `Valued.v` of the completion.

*Proof.*
1. Let L be the intermediate field generated by σ(E). It is finite-dimensional (D39), hence complete. σ factors through L.
2. By D34, the absolute values x ↦ ‖x‖ in the completion and x ↦ ‖σ x‖ on E are equivalent. So there is c > 0 with ‖x‖^c = ‖σ x‖ for x ∈ E.
3. Consequently σ → L tends to 0 at 0, and is uniformly continuous for the topology induced from the completion.
4. E is dense in the completion. So σ → L extends to a uniformly continuous ring homomorphism φ on the completion, which is continuous.
5. By density, ‖φ y‖ = ‖y‖^c for all y.
6. Composing φ with L ⊆ F, valuation equivalence follows from the power relation and monotonicity of t ↦ t^c.

## D41. `New.placeOfEmbExtension`

A ring homomorphism from the completion of E at `placeOfEmb σ` to F, namely a choice of φ as in D40.

## D42. `New.continuous_placeOfEmbExtension`

`placeOfEmbExtension σ` is continuous. This is the first property in D40.

## D43. `New.placeOfEmbExtension_algebraMap`

For x ∈ E, `placeOfEmbExtension σ` applied to the image of x in the completion equals σ x. This is the second property in D40.

## D44. `New.placeOfEmbExtension_mem_adjoin`

For every x in the completion, `placeOfEmbExtension σ x` lies in the field generated over ℚ_[p] by σ(E). This is the third property in D40.

## D45. `New.valuation_comap_placeOfEmbExtension_isEquiv`

The pullback of x ↦ ‖x‖ along `placeOfEmbExtension σ` is equivalent to `Valued.v`. This is the fourth property in D40.

## D46. `New.adeleExtension`

A ring homomorphism from the finite adeles of E to F: take the component at the place `placeOfEmb σ`, then apply `placeOfEmbExtension σ`.

## D47. `New.adeleExtension_algebraMap`

A simp lemma. For x ∈ E viewed as a finite adele, `adeleExtension σ x = σ x`. This follows from D43.

## D48. `New.continuous_adeleExtension`

Tagged for `fun_prop`. `adeleExtension σ` is continuous, as the composite of the continuous map in D42 with the continuous projection to the component at that place (`continuous_evalAt`).

## D49. `New.norm_adeleExtension_eq_iff`

For finite adeles x, y: ‖adeleExtension σ x‖ = ‖adeleExtension σ y‖ ⇔ the valuation `Valued.v` of the components of x and y at `placeOfEmb σ` agree.

*Proof.* Equality of real numbers is equivalent to equality of their ℝ≥0 lifts. D45 says equivalent valuations have the same equality relation.

## D50. `New.norm_adeleExtension_le_one`

For x in the subring Ô of integral finite adeles, ‖adeleExtension σ x‖ ≤ 1.

*Proof.* By D45, being ≤ 1 for the norm is equivalent to `Valued.v` at the component being ≤ 1. That holds at every place by the description of membership in Ô (`mem_Ô`).

## D51. `New.placeOfEmb_comp_star`

With E CM (`[CharZero F]` is omitted): `placeOfEmb (σ ∘ conj)` equals the conjugate of `placeOfEmb σ` under the involution `star` on finite places.

*Proof.* Compare ideals. For x ∈ 𝓞E, x lies in the first ideal ⇔ ‖σ(conj x)‖ < 1 (D35). It lies in the second ⇔ star x lies in `placeOfEmb σ` (`mem_star_place`) ⇔ ‖σ(star x)‖ < 1 (D35). The star on 𝓞E is conjugation (`coe_star_ringOfIntegers`), so these coincide.

## D52. `New.adeleExtension_star`

With E CM: for every finite adele x, `adeleExtension σ (star x)` equals `adeleExtension (σ ∘ conj) x`.

*Proof.* Both sides are continuous in x (D48 and continuity of star). A continuous map into a separated space is determined by its values on a dense set, and E is dense in the finite adeles (`denseRange_algebraMap_finAdele`). On E, `star_algebraMap_finAdele` and D47 reduce the claim to σ(star a) = σ(conj a), which holds by definition.

## D53. `New.weightEmbedding`

Abbreviation. Assume `NormedField F` (dropping `IsUltrametricDist F`, `CharZero F`, and `PadicField F p`) and a field E with `CMType E` (re-bound, without `NumberField E`). For a ring homomorphism ι : ℂ → F and an infinite place v of E (both explicit), it is the ring homomorphism E → F given by x ↦ ι(Φ_v(conj x)). Here Φ_v is the chosen complex embedding of the place v.

---

## D54. `instLiesOverRingOfIntegersAsIdealBelow`

Instance. For fields K, L with `Algebra K L` (without `NumberField K`, `NumberField L`, or `IsGalois K L`) and w : `FinPlace L`, the prime 𝔭_w of 𝓞L lies over the prime of 𝓞K attached to `w.below K`. This holds by definition, since `below` is the contraction of 𝔭_w.

## D55. `New.FinPlace.ncard_mul_ramificationIdx_mul_inertiaDeg`

Let w : `FinPlace L` (explicit), with K ⊆ L a Galois extension of number fields. Then

 #{u : `FinPlace L` | `u.below K = w.below K`} · (e · f) = [L : K],

where e is the ramification index and f the inertia degree of 𝔭_w over 𝓞K.

*Proof.*
1. For a place u of L, `u.below K = w.below K` ⇔ 𝔭_u divides the extension to 𝓞L of the ideal of `w.below K`. The backward direction uses that 𝔭_u lies over its contraction, so its contraction equals that of w by injectivity of ideal-to-place. The forward direction rewrites along the equality and uses D54.
2. So the set of such u is in bijection with the set of primes of 𝓞L over the prime of `w.below K`. This yields the equality of their cardinalities, via `equivPrimesOver` and `Set.ncard_congr'`.
3. Write [L : K] as the order of the Galois group Gal(L/K).
4. Apply the formula "number of primes above × ramification index × inertia degree = degree" in its Galois form (`ncard_primesOver_mul_ramificationIdxIn_mul_inertiaDegIn`). Then replace the group-wide indices by those at w, using `ramificationIdxIn_eq_ramificationIdx` and `inertiaDegIn_eq_inertiaDeg` for Gal(L/K).
