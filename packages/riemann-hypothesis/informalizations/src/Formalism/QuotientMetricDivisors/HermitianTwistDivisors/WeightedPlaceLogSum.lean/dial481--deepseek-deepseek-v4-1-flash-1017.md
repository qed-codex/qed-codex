---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/WeightedPlaceLogSum.lean"
declarations: ["Formalism.DivisionValues.WeightedPlaceLogSum", "Formalism.DivisionValues.prime_log_sum_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9f4bccb2a42554fb38e7b73641b4bd6df56f0fb653f5ad48fc7475b8faad13c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 2, "wrong": 2}
---

# Setting

The module is a noncomputable section. It opens the namespaces `Finset`, `NumberField`, and `IsDedekindDomain`. All declarations live under the namespace `Formalism.DivisionValues`; the declarations `mean_le`, `lw_nonneg`, and `vw_nat_nonneg` live further inside the nested namespace `place_log_sum`. There are no ambient variables or global assumptions. The module introduces no new definitions, structures, or classes; it only proves the five statements below. Standard notation is used: `𝓞 K` denotes the ring of integers of a number field `K`, and `HeightOneSpectrum (𝓞 K)` denotes its height-one prime spectrum.

## D1. `Formalism.DivisionValues.place_log_sum.mean_le`

Let `E` be a type with a finite-type instance and a nonempty instance. Let `u : E → ℝ` be a real-valued function and let `B : ℝ`. If for every `s : E` one has `u s ≤ B`, then

$$
\frac{\sum_{s\in E} u(s)}{|E|} \le B,
$$

where `|E|` is the cardinality of `E`, coerced to a real number.

The proof first notes that `|E|` is positive as a real number, since `E` is nonempty and finite. It rewrites the desired inequality as a multiplication by this positive denominator. Then it bounds the sum termwise using the hypothesis `u s ≤ B`; the sum of the constant `B` over all elements of `E` is `B · |E|`. The final equality is obtained by rewriting `Finset.sum_const`, `Finset.card_univ`, and `nsmul_eq_mul`, followed by ring simplification.

## D2. `Formalism.DivisionValues.WeightedPlaceLogSum`

This theorem is a proof of the reference proposition `Formalism.DivisionValues.LPrimeBound`. Unfolding that proposition, the theorem asserts the following universal statement.

For all real numbers `x`, `L`, `b`, `a`, `rd`, `La`, `g`, `nV`, `L'`, `Cg`, `Cn`, suppose:
- `1 ≤ x`;
- `0 ≤ L`;
- `b = exp L`;
- `a = x b`;
- `1 ≤ rd`;
- `La = log(a rd)`;
- `0 < g`;
- `log g ≤ Cg L`;
- `0 < nV`;
- `log nV ≤ Cn log x`;
- `0 ≤ Cg`;
- `0 ≤ Cn`;
- `L' = log(b rd g nV)`.

Then

$$
L' \le (1+Cg+Cn)\,La
$$

and

$$
L \le La.
$$

The proof introduces all the quantified real variables and hypotheses. From `1 ≤ x` and `1 ≤ rd` it gets `x > 0` and `rd > 0`. From `b = exp L` it gets `b > 0` and `log b = L`. It also obtains `log x ≥ 0` and `log rd ≥ 0`. Using multiplicativity of the real logarithm, it rewrites

$$
La = \log x + L + \log rd
$$

and

$$
L' = L + \log rd + \log g + \log nV.
$$

The second required inequality `L ≤ La` follows immediately from these expressions and the nonnegativity of `log x` and `log rd`. For the first inequality, the proof substitutes these expressions and uses the bounds `log g ≤ Cg L` and `log nV ≤ Cn log x`, together with the nonnegativity of `Cg`, `Cn`, `log x`, `log rd`, and `L`. A final linear arithmetic step with the nonnegative products `Cg log x`, `Cg log rd`, `Cn L`, and `Cn log rd` gives the claim.

## D3. `Formalism.DivisionValues.prime_log_sum_bound`

This theorem is a proof of the reference proposition `Formalism.DivisionValues.PrimeLogSum`. Unfolding that proposition, it states:

For every real number `Y` with `1 ≤ Y`, and for every finite set `s` of natural numbers such that every `p ∈ s` is prime and satisfies `(p : ℝ) ≤ Y`, one has

$$
\sum_{p\in s} \frac{\log p}{p} \le \log Y + \log 4.
$$

The proof sets `n = ⌊Y⌋₊`. Since `1 ≤ Y`, it obtains `1 ≤ n`; also `0 < (n : ℝ)` and `(n : ℝ) ≤ Y`. Every `p ∈ s` is prime and satisfies `p ≤ Y`, hence `p ≤ n`, so `s` is contained in the finite set of primes at most `n`. Extending the sum from `s` to all primes at most `n` is valid because each term `log p / p` is nonnegative. The reference result `Formalism.LogFactorialBounds.sum_primesLE_log_div_le` applied to `n` and the inequality `1 ≤ n` gives

$$
\sum_{p\in \mathrm{primesLE}(n)} \frac{\log p}{p} \le \log n + \log 4.
$$

Finally, since `n ≤ Y` and `n > 0`, monotonicity of the real logarithm gives `log n ≤ log Y`, so the desired bound follows.

## D4. `Formalism.DivisionValues.place_log_sum.lw_nonneg`

Let `K` be a type with a field structure and a number-field structure. For every height-one prime `w` of `𝓞 K`, one has

$$
0 \le lw(w),
$$

where `lw(w)` is the reference function

$$
lw(w) = \frac{\log(\operatorname{absNorm}(w.\mathrm{asIdeal}))}{\operatorname{finrank}_{\mathbb Q} K}.
$$

Here the absolute norm is a natural number coerced to `ℝ`, and the denominator is the natural number `finrank ℚ K` coerced to `ℝ`.

The proof applies nonnegativity of division. The numerator is nonnegative because it is the logarithm of a natural-number cast, using `Real.log_natCast_nonneg`. The denominator is nonnegative because it is a natural-number cast, using `Nat.cast_nonneg`. Thus the quotient is nonnegative.

## D5. `Formalism.DivisionValues.place_log_sum.vw_nat_nonneg`

Let `K` be a type with a field structure and a number-field structure. For every height-one prime `w` of `𝓞 K` and every natural number `n`, one has

$$
0 \le vw\bigl(w, (n : K)\bigr),
$$

where the inequality is taken in `ℤ`. The function `vw(w, a)` is the reference function assigning to `a : K` the integer count of the height-one prime `w` in the principal fractional ideal generated by `a`.

The proof first identifies the natural number `n` viewed in `K` with the image in `K` of the natural number `n` viewed in `𝓞 K`, using `map_natCast`. It unfolds the definition of `vw`. Then it rewrites the principal fractional ideal generated by this integral element as the coercion of the ordinary ideal of `𝓞 K` generated by that element, using `FractionalIdeal.coeIdeal_span_singleton`. Finally, it applies `FractionalIdeal.count_coe_nonneg`, which says that the count of a height-one prime in a fractional ideal coming from an ordinary integral ideal is nonnegative.
