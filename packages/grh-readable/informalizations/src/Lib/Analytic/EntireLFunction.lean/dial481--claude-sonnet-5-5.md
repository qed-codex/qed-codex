---
module: "src/Lib/Analytic/EntireLFunction.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1286cae1f2c201d12672cb29ada34a0fd229e6332e7758253d3c9c14b251dbe4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 1, "verified": 11, "wrong": 0}
---

# Setting

Everything lies in the namespace `New`. The following namespaces are open throughout: `ArithmeticFunction`, `DirichletCharacter`, `Complex`, `Set`, `Filter`, `MeasureTheory`, `Metric`, `ProbabilityTheory`, `Nat`, `Topology`, `ComplexOrder`, `AnalyticOnNhd`, `Real`. In particular Λ is the von Mangoldt function. Nothing is declared noncomputable, and no type is forced to lie in `Type` rather than a general universe.

Ambient variables, in order:
- an implicit natural number N;
- an explicit Dirichlet character χ of level N with values in ℂ;
- an explicit natural number d, with the instance hypothesis that d is prime;
- an implicit real function E : ℝ → ℝ;
- the instance hypothesis N ≠ 0;
- an implicit complex number s.

Each declaration takes only those variables that its statement mentions. I list its arguments explicitly below.

Notation: for a character χ and an integer or natural n, χ(n) is the value at the residue class of n. `New.entireL χ` is the entire function equal to L(s,χ) when χ is nonprincipal, and to the continuation of (s−1)L(s,χ) when χ is principal.

---

## D1. `New.quadTwist_apply`

Arguments: implicit N; explicit χ and d (d prime); explicit n ∈ ℤ.

Statement: the twisted character `quadTwist χ d` evaluated at n equals χ(n) · (n/d), where (n/d) is the Legendre symbol cast into ℂ.

Proof.
1. By unfolding the definitions, the cast Legendre symbol at n is literally the value at n of `chiK d` composed with the ring map ℤ → ℂ. Rewrite using this.
2. Split on whether n is coprime to N·d.
3. Coprime case: unfold `quadTwist`, a product of two characters, and use the pointwise formula for products of multiplicative characters. For each factor, the lemma `changeLevel_eq_cast_of_dvd'` says that, for n coprime to the larger modulus, the level-changed character at n is the original character at n. Applying it twice gives equality of the two sides.
4. Non-coprime case: the left side is 0, because a Dirichlet character vanishes at integers not coprime to its modulus. The right side is a product that vanishes when either factor does. Using the multiplicativity of coprimality in the second argument, the failure of coprimality to N·d becomes "n is not coprime to N or n is not coprime to d". Each alternative makes the corresponding factor zero, again by the vanishing criterion.

## D2. `New.quadTwist_ne_one`

Arguments: implicit N; explicit χ, d (d prime); hypotheses d ≠ 2 and gcd(N,d) = 1.

Statement: `quadTwist χ d` is not the trivial character of level N·d.

Proof, by contradiction. Suppose it is trivial.
1. Since d is an odd prime, the ring ZMod d has characteristic ≠ 2. So `quadraticChar_exists_neg_one` supplies a ∈ ZMod d whose quadratic character is −1.
2. By the Chinese remainder theorem (`chineseRemainder`, using coprimality of N and d) pick a natural n with n ≡ 1 (mod N) and n ≡ a.val (mod d).
3. Hence the class of n in ZMod N is 1, and its class in ZMod d is a.
4. By D1, the twisted character at n is χ(n) times the Legendre symbol, which is 1 · (−1) = −1.
5. A trivial character is idempotent for the pointwise product, so its value v at n satisfies v·v = v.
6. With v = −1 this reads (−1)(−1) = −1, a numerical falsehood.

## D3. `New.IsPolar`

A definition of a proposition, with two explicit arguments: a real function E : ℝ → ℝ and a complex function r : ℂ → ℂ. It is the conjunction of:

1. E is measurable;
2. there exist a real number C and a function Φ : ℂ → ℂ such that
   - (a) Φ is meromorphic;
   - (b) for every real v ≥ 0, |E(v)| ≤ C·e^v;
   - (c) for every complex s with Re s > 2, Φ(s) = ∫₀^∞ E(v)·e^{(1−s)v} dv;
   - (d) for every complex ρ with Re ρ > 0, (z−ρ)Φ(z) tends to r(ρ) as z → ρ with z ≠ ρ.

## D4. `New.integrableOn_laplace_of_abs_le`

Arguments: implicit E, s, C ∈ ℝ; hypotheses: E measurable; |E(v)| ≤ C·e^v for all v ≥ 0; Re s > 2.

Conclusion: v ↦ E(v)·e^{(1−s)v} is integrable on (0,∞).

Proof. Since 2 − Re s < 0, the real exponential v ↦ e^{(2−Re s)v} is integrable on (0,∞) (`integrableOn_exp_mul_Ioi`); scale by C. Apply the domination criterion for integrability (`Integrable.mono'`): measurability is obtained automatically, and for each v > 0:
- the norm of the integrand is |E(v)|·e^{(1−Re s)v}, using the formula for the modulus of a complex exponential;
- by the growth bound this is at most C·e^v·e^{(1−Re s)v};
- by additivity of the exponent this equals C·e^{(2−Re s)v}.

## D5. `New.laplace_pow`

Arguments: implicit s ∈ ℂ; hypothesis Re s > 0; explicit k ∈ ℕ.

Statement: ∫₀^∞ t^k e^{−st} dt = k!/s^{k+1} in ℂ.

Proof.
1. Let μ be Lebesgue measure restricted to (0,∞). Consider the complex moment generating function of the identity function with respect to μ.
2. The set {Re z < 0} is open, and for z in it, t ↦ e^{zt} is integrable on (0,∞). Hence −s lies in the interior of the set where the exponential of the identity is integrable.
3. By `integral_exp_mul_complex_Ioi`, on {Re z < 0} the moment generating function equals z ↦ −1/z.
4. By `iteratedDeriv_complexMGF`, the integral in question is the k-th iterated derivative of the moment generating function at −s.
5. Since the function agrees with −1/z on an open set, their k-th iterated derivatives agree at −s (`EqOn.iteratedDeriv_of_isOpen`).
6. Compute the k-th derivative of −1/z at −s explicitly (iterated differentiation of a power, together with s ≠ 0 and a sign adjustment); it equals k!/s^{k+1}.

## D6. `New.analyticAt_entireL`

Tagged for the `fun_prop` tactic. Arguments: implicit N, explicit χ, hypothesis N ≠ 0, explicit s ∈ ℂ.

Statement: `entireL χ` is analytic at s.

Proof. A complex-differentiable function on all of ℂ is analytic at every point, so it suffices to show `entireL χ` is differentiable everywhere. Unfold the definition and split on χ = 1. For the principal character use `differentiable_LFunctionTrivChar₁`; otherwise use `differentiable_LFunction` with χ ≠ 1.

## D7. `New.entireL_ne_zero`

Arguments: implicit N, explicit χ, hypothesis N ≠ 0, implicit s, hypothesis 1 ≤ Re s.

Statement: `entireL χ` does not vanish at s.

Proof. Unfold and split on χ = 1.
- χ = 1, s = 1: use `LFunctionTrivChar₁_apply_one_ne_zero`.
- χ = 1, s ≠ 1: the function equals (s−1) times the L-function of the trivial character there. The factor s−1 is nonzero, and the other factor is nonzero by `LFunction_ne_zero_of_one_le_re` (valid since s ≠ 1 and Re s ≥ 1).
- χ ≠ 1: apply `LFunction_ne_zero_of_one_le_re` directly.

## D8. `New.LSeriesHasSum_mul_vonMangoldt`

Arguments: implicit N, explicit χ, hypothesis N ≠ 0, implicit s, hypothesis Re s > 1.

Statement: the L-series of n ↦ χ(n)Λ(n) (n ∈ ℕ) converges at s with sum
$$\frac{\delta_\chi}{s-1}-\frac{(\mathrm{entireL}\,\chi)'(s)}{\mathrm{entireL}\,\chi(s)},$$
where δ_χ is 1 if χ is principal and 0 otherwise; the last quotient is the logarithmic derivative `logDeriv`.

Proof.
1. By `LSeriesHasSum_iff`, it suffices to show summability and to identify the value. Summability is `LSeriesSummable_twist_vonMangoldt` for Re s > 1.
2. Re s > 1 forces s ≠ 1.
3. For Re s > 1, the L-function agrees with the L-series, and its derivative with the derivative of the L-series. Combined with `LSeries_twist_vonMangoldt_eq`, the L-series of χΛ at s equals −L′(s)/L(s) with L the L-function of χ.
4. L(s) ≠ 0 by `LFunction_ne_zero_of_one_le_re`.
5. Unfold `entireL` and `logDeriv`, and split on χ = 1.
   - Principal: both conditionals resolve to their principal branches. Use `deriv_LFunctionTrivChar₁_apply_of_ne_one`, and unfold `LFunctionTrivChar₁` at s ≠ 1 as (s−1) times the trivial-character L-function. Clear denominators (s−1 ≠ 0) and finish by ring arithmetic.
   - Nonprincipal: the conditional is 0, `entireL` is the L-function, and the identity follows by simplification with sign manipulation of the fraction.

## D9. `New.tendsto_sub_mul_of_continuousAt`

Arguments: implicit s ∈ ℂ, implicit f : ℂ → ℂ, hypothesis that f is continuous at s.

Statement: (z−s)·f(z) → 0 as z → s through z ≠ s.

Proof. As z → s, z − s → 0 and f(z) → f(s), so the product tends to 0·f(s) = 0 in the full neighbourhood filter. Restrict to the punctured neighbourhood by monotonicity of filters.

## D10. `New.analyticOrderAt_entireL_ne_top`

Arguments: implicit N, explicit χ, hypothesis N ≠ 0, explicit s.

Statement: the analytic order of `entireL χ` at s is not ∞.

Proof. Suppose it were ∞. Since `entireL χ` is analytic (D6), `analyticOrderAt_eq_top_iff_eq_zero` shows it vanishes identically. Evaluate at 1 and contradict D7, whose hypothesis Re 1 ≥ 1 holds.

## D11. `New.analyticOrderNatAt_entireL_eq_zero_iff`

Arguments: implicit N, explicit χ, hypothesis N ≠ 0, explicit s.

Statement: the natural-number analytic order of `entireL χ` at s is 0 if and only if `entireL χ` is nonzero at s.

Proof.
1. By D6, the analytic order at s is 0 exactly when the function is nonzero at s.
2. By D10 the order is finite, so the cast into ℕ∞ of the natural-number order equals the order itself (`Nat.cast_analyticOrderNatAt`).
3. A natural number whose cast to ℕ∞ is 0 is itself 0 (`Nat.cast_eq_zero`), which transfers the equivalence.

## D12. `New.tendsto_sub_mul_logDeriv_entireL_analyticOrderNatAt`

Arguments: implicit N, explicit χ, hypothesis N ≠ 0, explicit s ∈ ℂ.

Statement: as z → s through z ≠ s, (z−s)·(entireL χ)′(z)/entireL χ(z) tends to the natural number m = analyticOrderNatAt(entireL χ, s), regarded in ℂ.

Proof.
1. By D6 and D10, there is a function g analytic at s with g(s) ≠ 0 such that, on a neighbourhood of s, `entireL χ` coincides with z ↦ (z−s)^m · g(z).
2. The logarithmic derivative g′/g is a quotient of analytic functions with nonvanishing denominator at s, hence continuous at s. By D9, (z−s)·(g′/g)(z) → 0. Adding the constant m shows that m + (z−s)·(g′/g)(z) → m along the punctured neighbourhood.
3. It remains to show the two functions coincide eventually on the punctured neighbourhood. Take z ≠ s so close to s that the local identity holds near z (so the function and its derivative agree with those of the model), g(z) ≠ 0, and g is analytic at z. Then:
   - the log-derivative of `entireL χ` at z equals the log-derivative of w ↦ (w−s)^m g(w) at z;
   - by the product rule for logarithmic derivatives (`logDeriv_mul`) this is the sum of the log-derivative of (w−s)^m and that of g at z;
   - by `logDeriv_fun_pow`, the first summand is m/(z−s);
   - multiplying by z−s and clearing denominators (z−s ≠ 0) gives m + (z−s)·(g′/g)(z).
4. Conclude with `Tendsto.congr'`, which transfers the limit across eventual equality.
