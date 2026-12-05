---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ValBasic.lean"
declarations: ["Formalism.DivisionValues.ValuationRepresentative.cO_apply", "Formalism.DivisionValues.ValuationRepresentative.cO_cO", "Formalism.DivisionValues.ValuationRepresentative.conjPl_conjPl", "Formalism.DivisionValues.ValuationRepresentative.dvd_map_iff", "Formalism.DivisionValues.ValuationRepresentative.vw_zero", "Formalism.DivisionValues.ValuationRepresentative.vw_mul", "Formalism.DivisionValues.ValuationRepresentative.vw_inv", "Formalism.DivisionValues.ValuationRepresentative.vw_one", "Formalism.DivisionValues.ValuationRepresentative.vw_int_nonneg", "Formalism.DivisionValues.ValuationRepresentative.vw_star_int", "Formalism.DivisionValues.ValuationRepresentative.vw_star", "Formalism.DivisionValues.ValuationRepresentative.lw_conjPl", "Formalism.DivisionValues.ValuationRepresentative.gramR_eq", "Formalism.DivisionValues.valuation_basic_properties", "Formalism.DivisionValues.gram_matrix_change", "Formalism.DivisionValues.finite_sum_conjugation"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d74fb7299f06be512a30052960b864e2e02e1b36729d513c9b23600d3f4d8c53", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 1, "verified": 16, "wrong": 4}
---

# Setting

This module is a noncomputable section. It opens `Module`, `NumberField`, and `IsDedekindDomain`, and uses the scoped `Matrix` notation. The declarations D1–D18 are in the namespace `Formalism.DivisionValues.ValuationRepresentative`; after that namespace is closed, D19–D21 are in `Formalism.DivisionValues` with `ValuationRepresentative` opened.

Throughout D1–D15 and D17, the ambient type `K` lies in `Type` and is equipped with field, number-field, and star-ring structures. These structures and `K` are implicit parameters; the displayed arguments such as `x`, `I`, `w`, `a`, `b`, `J`, and `n` are explicit. D16 is independent of `K`: its ring `S` lies in an arbitrary universe `Type*`, and is a commutative Dedekind domain that is free and finite as a `ℤ`-module. D18 also has a local `K` with only field and star-ring structures; its natural numbers `D` and `m` are implicit, while `Γ` and `e` are explicit. D19–D21 are theorems whose conclusions are the reference propositions `ValBasic`, `GramChange`, and `FinsumConj`, respectively.

I use the reference definitions `cO`, `conjPl`, `vw`, `lw`, and `gramR`, and the reference propositions `ValBasic`, `GramChange`, and `FinsumConj`. Also, `𝓞 K` denotes the ring of integers of `K`, and `HeightOneSpectrum (𝓞 K)` denotes its height-one spectrum.

---

## D1. `Formalism.DivisionValues.ValuationRepresentative.cO_apply`

Let `K` be a type in `Type` with field, number-field, and star-ring structures. For every `x : 𝓞 K`,

$$
((cO(K)(x) : \mathfrak O_K) : K) = \operatorname{star}(x : K).
$$

The proof is by definitional equality.

---

## D2. `Formalism.DivisionValues.ValuationRepresentative.cO_cO`

Let `K` be as above. For every `x : 𝓞 K`,

$$
cO(K)(cO(K)(x)) = x
$$

as elements of `𝓞 K`.

The proof applies `RingOfIntegers.ext` to reduce the equality to the underlying equality in `K`, then rewrites twice using D1 and uses the fact that the star operation is involutive.

---

## D3. `Formalism.DivisionValues.ValuationRepresentative.map_cO_map_cO`

Let `K` be as above. For every ideal `I` of `𝓞 K`,

$$
(I.\mathrm{map}(cO(K))).\mathrm{map}(cO(K)) = I.
$$

The proof extends the equality to elements, uses the characterization of membership in an ideal mapped by a ring equivalence, and proves both inclusions. The forward inclusion uses D2; the reverse inclusion also uses D2.

---

## D4. `Formalism.DivisionValues.ValuationRepresentative.conjPl_conjPl`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K`,

$$
\operatorname{conjPl}(\operatorname{conjPl}(w)) = w.
$$

The proof uses `HeightOneSpectrum.ext` and reduces the equality of height-one spectra to the equality of their underlying ideals, which is D3.

---

## D5. `Formalism.DivisionValues.ValuationRepresentative.map_cO_le_iff`

Let `K` be as above. For ideals `I` and `J` of `𝓞 K`,

$$
I.\mathrm{map}(cO(K)) \le J.\mathrm{map}(cO(K))
\quad\Longleftrightarrow\quad
I \le J.
$$

For the forward direction, the proof applies `Ideal.map_mono` to the assumed inequality and then rewrites using D3 twice. For the reverse direction, it applies `Ideal.map_mono` directly.

---

## D6. `Formalism.DivisionValues.ValuationRepresentative.dvd_map_iff`

Let `K` be as above. For a height-one spectrum `v` of `𝓞 K`, an ideal `J` of `𝓞 K`, and a natural number `n`,

$$
(v.\mathrm{asIdeal}.\mathrm{map}(cO(K)))^n \mid J.\mathrm{map}(cO(K))
\quad\Longleftrightarrow\quad
v.\mathrm{asIdeal}^n \mid J.
$$

The proof rewrites the left power using `Ideal.map_pow`, converts both divisibility statements into ideal inequalities using `Ideal.dvd_iff_le`, and then applies D5.

---

## D7. `Formalism.DivisionValues.ValuationRepresentative.count_map`

Let `K` be as above. Let `v` be a height-one spectrum of `𝓞 K`, let `J` be an ideal of `𝓞 K`, and assume `J ≠ 0`. Then

$$
\operatorname{count}_K\!\left(\operatorname{conjPl}(v),
(J.\mathrm{map}(cO(K)))_{\mathrm{frac}}\right)
=
\operatorname{count}_K\!\left(v, J_{\mathrm{frac}}\right),
$$

where the ideals are regarded as fractional ideals of `K`.

The proof first shows that `J.map(cO(K))` is nonzero, using injectivity of `cO(K)` and `J ≠ 0`. It rewrites both `FractionalIdeal.count` values using `FractionalIdeal.count_coe`. It then proves equality by checking all natural-number thresholds: it uses `eq_of_forall_le_iff`, applies `Associates.prime_pow_dvd_iff_le` for both `conjPl(v)` and `v` (using nonzero and irreducibility), rewrites powers and the associated ordering into divisibility, and finally applies D6.

---

## D8. `Formalism.DivisionValues.ValuationRepresentative.vw_zero`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K`,

$$
vw(w, 0) = 0.
$$

The proof unfolds `vw` and uses `FractionalIdeal.spanSingleton_zero` and `FractionalIdeal.count_zero`.

---

## D9. `Formalism.DivisionValues.ValuationRepresentative.vw_mul`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K`, all `a b : K`, and assumptions `a ≠ 0` and `b ≠ 0`,

$$
vw(w, a b) = vw(w, a) + vw(w, b).
$$

The proof shows that the fractional ideals spanned by `a` and by `b` are nonzero, using `FractionalIdeal.spanSingleton_eq_zero_iff`. It unfolds `vw`, rewrites using `FractionalIdeal.spanSingleton_mul_spanSingleton`, and applies `FractionalIdeal.count_mul`.

---

## D10. `Formalism.DivisionValues.ValuationRepresentative.vw_inv`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K` and every `a : K`,

$$
vw(w, a^{-1}) = -vw(w, a).
$$

The proof unfolds `vw`, rewrites using `FractionalIdeal.spanSingleton_inv`, and applies `FractionalIdeal.count_inv`.

---

## D11. `Formalism.DivisionValues.ValuationRepresentative.vw_one`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K`,

$$
vw(w, 1) = 0.
$$

The proof unfolds `vw`, rewrites using `FractionalIdeal.spanSingleton_one`, and applies `FractionalIdeal.count_one`.

---

## D12. `Formalism.DivisionValues.ValuationRepresentative.vw_int`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K` and every `x : 𝓞 K`,

$$
vw(w, x : K)
=
\operatorname{count}_K\!\left(w,
\left((x) : \mathrm{Ideal}(\mathfrak O_K)\right)_{\mathrm{frac}}\right),
$$

where `(x)` denotes the principal ideal generated by `x`.

The proof rewrites the fractional ideal associated to the principal ideal using `FractionalIdeal.coeIdeal_span_singleton` and then uses definitional equality.

---

## D13. `Formalism.DivisionValues.ValuationRepresentative.vw_int_nonneg`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K` and every `x : 𝓞 K`,

$$
0 \le vw(w, x : K).
$$

The proof rewrites using D12 and applies `FractionalIdeal.count_coe_nonneg`.

---

## D14. `Formalism.DivisionValues.ValuationRepresentative.vw_star_int`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K` and every `x : 𝓞 K`,

$$
vw(w, \operatorname{star}(x : K)) = vw(\operatorname{conjPl}(w), x : K).
$$

If `x = 0`, both sides vanish by D8. If `x ≠ 0`, the proof lets `J` be the principal ideal generated by `x` and notes `J ≠ 0`. It applies D7 to `conjPl(w)` and `J`, simplifies using D4, rewrites both integer valuations using D12, rewrites `star(x : K)` as the coercion of `cO(K)(x)` using D1, and uses `Ideal.map_span` to identify the mapped principal ideal.

---

## D15. `Formalism.DivisionValues.ValuationRepresentative.vw_star`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K` and every `a : K`,

$$
vw(w, \operatorname{star}(a)) = vw(\operatorname{conjPl}(w), a).
$$

The proof uses `IsFractionRing.div_surjective` to write `a = x / y` with `x : 𝓞 K` and `y` in the nonzero divisors of `𝓞 K`. It proves the denominator has nonzero image in `K`. If the numerator image is zero, both sides vanish by D8. Otherwise, it rewrites `star(a)` as `star(x) / star(y)`, applies a private division lemma `vw_div` (derived from D9 and D10) to both valuations, and then applies D14 to `x` and to `y`.

---

## D16. `Formalism.DivisionValues.ValuationRepresentative.absNorm_map_ringEquiv`

Let `S` be a commutative ring in an arbitrary universe, assumed to be a Dedekind domain and free and finite as a `ℤ`-module. Let `g : S ≃+* S` be a ring automorphism and let `I` be an ideal of `S`. Then

$$
\operatorname{absNorm}(I.\mathrm{map}(g)) = \operatorname{absNorm}(I).
$$

The proof expresses `Ideal.absNorm` as the cardinality of the quotient using `Ideal.absNorm_apply` and `Submodule.cardQuot_apply` on both sides. It then uses the quotient equivalence `Ideal.quotientEquiv I (I.map g) g` induced by `g`, and concludes equality of natural cardinalities via `Nat.card_congr`.

---

## D17. `Formalism.DivisionValues.ValuationRepresentative.lw_conjPl`

Let `K` be as above. For every height-one spectrum `w` of `𝓞 K`,

$$
lw(\operatorname{conjPl}(w)) = lw(w).
$$

The proof unfolds `lw`, rewrites the underlying ideal of `conjPl(w)` as `w.asIdeal.map(cO(K))` by definition, and applies D16 with `g = cO(K)` and `I = w.asIdeal`.

---

## D18. `Formalism.DivisionValues.ValuationRepresentative.gramR_eq`

Let `K` be a type in `Type` with field and star-ring structures. Let `D` and `m` be natural numbers, let `Γ` be a `D × D` matrix over `K`, and let `e` be a family `Fin m → Fin D → K`. Then

$$
gramR(\Gamma, e)
=
\det\!\left(
(\mathrm{Matrix.of}(e)).\mathrm{map}(\operatorname{star})
\cdot \Gamma
\cdot (\mathrm{Matrix.of}(e))^{T}
\right).
$$

Here `Matrix.of(e)` is the `m × D` matrix whose `i`-th row is the vector `e(i)`.

The proof unfolds `gramR` and proves equality of the two matrices entrywise. It expands the dot product, matrix product, and matrix-vector multiplication, commutes the relevant finite sums, and finishes by ring simplification.

---

## D19. `Formalism.DivisionValues.valuation_basic_properties`

The theorem states the reference proposition `Formalism.DivisionValues.ValBasic`. Expanded, it says: for every type `K` in `Type` with field, number-field, and star-ring structures, and for every height-one spectrum `w` of `𝓞 K`, the following conjunction holds:

1. for all `a b : K`, if `a ≠ 0` and `b ≠ 0`, then
   

$$
vw(w, ab) = vw(w,a) + vw(w,b);
$$

2. for every `a : K`,
   

$$
vw(w, \operatorname{star} a) = vw(\operatorname{conjPl}(w), a);
$$

3. 

$$
lw(\operatorname{conjPl}(w)) = lw(w);
$$

4. 

$$
\operatorname{conjPl}(\operatorname{conjPl}(w)) = w;
$$

5. 

$$
vw(w,1) = 0;
$$

6. for every `a : K`,
   

$$
vw(w,a^{-1}) = -vw(w,a);
$$

7. for every `a : 𝓞 K`,
   

$$
0 \le vw(w, a : K).
$$

The proof assembles this conjunction from D9, D15, D17, D4, D11, D10, and D13, in that order.

---

## D20. `Formalism.DivisionValues.gram_matrix_change`

The theorem states the reference proposition `Formalism.DivisionValues.GramChange`. Expanded, it says: for every type `K` in `Type` with field and star-ring structures, every natural numbers `D` and `m`, every `Γ : Matrix (Fin D) (Fin D) K`, every family `e : Fin m → Fin D → K`, and every `γ : Matrix (Fin m) (Fin m) K`,

$$
gramR\!\left(\Gamma,\; i \mapsto \sum_k \gamma_{k i}\, e_k\right)
=
\operatorname{star}(\det \gamma)\cdot \det \gamma \cdot gramR(\Gamma,e).
$$

Here the inner sum is the vector `∑_k γ_{k i} • e(k)`.

The proof first records that the new family has matrix form

$$
\mathrm{Matrix.of}\!\left(i \mapsto \sum_k \gamma_{k i} e_k\right)
=
\gamma^{T}\cdot \mathrm{Matrix.of}(e).
$$

It also records that entrywise star respects this matrix product, that

$$
\det((\gamma^{T}).\mathrm{map}(\operatorname{star}))
=
\operatorname{star}(\det \gamma),
$$

and that the middle product can be reassociated. Applying D18 to both sides, rewriting the new family by the matrix identity, splitting the determinant using multiplicativity, and simplifying the determinant factor gives the stated formula.

---

## D21. `Formalism.DivisionValues.finite_sum_conjugation`

The theorem states the reference proposition `Formalism.DivisionValues.FinsumConj`. Expanded, it says: for every type `K` in `Type` with field, number-field, and star-ring structures, and for every function

$$
f : \mathrm{HeightOneSpectrum}(\mathfrak O_K) \to \mathbb R,
$$

one has

$$
\sum_{w}{}^{*} f(\operatorname{conjPl}(w))
=
\sum_{w}{}^{*} f(w),
$$

where the sums are finite sums over height-one spectra.

The proof views `conjPl` as a permutation of the height-one spectrum, using D4 to prove that it is involutive. It then applies `finsum_comp_equiv` to the induced permutation and concludes the equality.
