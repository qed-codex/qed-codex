---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DomPow.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldiagExt", "Formalism.GradedWeylDivisibility.ldiag_ext_fin", "Formalism.GradedWeylDivisibility.dominancePowerProduct_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5e818240e59779bfbec547cb2c00046ec2ccc5150920b3953301c544fb0fec58", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 3, "wrong": 5}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens `Finset`, and is placed in a `noncomputable section`. There are no global variables or additional ambient assumptions. The main types used are the natural numbers `ℕ`, the real numbers `ℝ`, and the finite types `Fin r` for `r : ℕ`. In D3 and D4, an arbitrary type `α` with a distinguished zero is used; this `α` is universe-polymorphic and may lie in any universe. Sums and products written over a range mean sums and products over `Finset.range`; sums over elements of `Fin r` satisfying `a.val < k` mean sums over the finite set of such elements. Exponentiation is real-base with natural exponent in the real-valued statements, and natural subtraction is used in the exponent occurring in D1.

## D1. `Formalism.GradedWeylDivisibility.antitone_prod_pow_dominance`

For functions `t : ℕ → ℝ`, `μ : ℕ → ℕ`, and `λ : ℕ → ℕ`, assume:

1. `0 ≤ t a` for every natural number `a`;
2. `t` is antitone: if `a ≤ b`, then `t b ≤ t a`.

Then, for every natural number `N`, if for every `k ≤ N` one has

$$
\sum_{a=0}^{k-1} \mu(a) \le \sum_{a=0}^{k-1} \lambda(a),
$$

then for every real number `c`, if

3. `0 ≤ c`;
4. `c ≤ t a` for every natural number `a < N`,

then

$$
\left(\prod_{a=0}^{N-1} t(a)^{\mu(a)}\right)
 c^{\,\sum_{a=0}^{N-1}\lambda(a)-\sum_{a=0}^{N-1}\mu(a)}
\le
\prod_{a=0}^{N-1} t(a)^{\lambda(a)}.
$$

The exponent of `c` is the natural-number subtraction

$$
\left(\sum_{a=0}^{N-1}\lambda(a)\right)-\left(\sum_{a=0}^{N-1}\mu(a)\right).
$$

The proof is by induction on `N`. The case `N = 0` is immediate because both products are empty. In the successor step, one restricts the prefix-sum hypothesis to `N`, denotes the products up to `N` by `Pμ` and `Pλ`, and denotes the corresponding sums by `M` and `L`. One uses the prefix-sum hypothesis at `N + 1` to know `M + μ(N) ≤ L + λ(N)`. Then one splits into the two cases `μ(N) ≤ λ(N)` and `λ(N) ≤ μ(N)`.

In the first case, the exponent identity

$$
L+\lambda(N)-(M+\mu(N)) = (L-M)+(\lambda(N)-\mu(N))
$$

is used. The induction hypothesis with the same `c` bounds `Pμ * c^(L-M)` by `Pλ`. Also, since `c ≤ t(N)`, one obtains

$$
t(N)^{\mu(N)} c^{\lambda(N)-\mu(N)} \le t(N)^{\lambda(N)}.
$$

Multiplying these two inequalities gives the desired result.

In the second case, the induction hypothesis is applied with `c` replaced by `t(N)`. Antitonicity gives `t(N) ≤ t(a)` for all `a < N`. Since `c ≤ t(N)`, the factor involving `c` is bounded by the corresponding factor involving `t(N)`. An algebraic rewriting using powers then factors the product into `Pμ * t(N)^(L-M) * t(N)^(λ(N))`, and the induction hypothesis bounds `Pμ * t(N)^(L-M)` by `Pλ`. Multiplying by the nonnegative factor `t(N)^(λ(N))` completes the step.

## D2. `Formalism.GradedWeylDivisibility.ldiag_domPow_nat`

For functions `t : ℕ → ℝ`, `μ : ℕ → ℕ`, and `λ : ℕ → ℕ`, assume:

1. `0 ≤ t a` for every natural number `a`;
2. `t` is antitone.

For a natural number `N`, assume:

3. for every `k ≤ N`,

$$
\sum_{a=0}^{k-1} \mu(a) \le \sum_{a=0}^{k-1} \lambda(a);
$$

4. the total sums agree:

$$
\sum_{a=0}^{N-1} \mu(a) = \sum_{a=0}^{N-1} \lambda(a).
$$

Then

$$
\prod_{a=0}^{N-1} t(a)^{\mu(a)}
\le
\prod_{a=0}^{N-1} t(a)^{\lambda(a)}.
$$

The proof applies D1 with `c = 0`. The conditions `0 ≤ 0` and `0 ≤ t a` are immediate. The total-sum equality makes the exponent

$$
\sum_{a=0}^{N-1}\lambda(a)-\sum_{a=0}^{N-1}\mu(a)
$$

equal to zero, so the extra factor is `0^0 = 1`, and the inequality reduces to the stated product inequality.

## D3. `Formalism.GradedWeylDivisibility.ldiagExt`

For an arbitrary type `α` with a zero element, a natural number `r`, a function `f : Fin r → α`, and a natural number `a`, define `ldiagExt f a` to be `f a` if `a < r`, and to be `0` otherwise. More precisely, in the case `a < r`, the value is `f` applied to the element of `Fin r` with underlying natural number `a` and proof `a < r`.

The parameters are: `α` implicit and universe-polymorphic, the zero structure on `α` implicit, `r` implicit, `f` explicit, and `a` explicit. The result lies in `α`.

## D4. `Formalism.GradedWeylDivisibility.ldiag_ext_fin`

Let `α` be an arbitrary type with a zero element, let `r : ℕ`, let `f : Fin r → α`, and let `a : Fin r`. Then

$$
\operatorname{ldiagExt}(f)(a.\mathrm{val}) = f(a).
$$

Equivalently, evaluating the natural-number extension of `f` at the underlying natural number of an element `a : Fin r` returns the original value `f a`.

The proof unfolds `ldiagExt` and uses the proof that `a.val < r` to select the positive branch.

## D5. `Formalism.GradedWeylDivisibility.ldiag_sum_filter_lt_eq_range`

Let `r : ℕ`, let `f : Fin r → ℕ`, let `k : ℕ`, and assume `k ≤ r`. Then

$$
\sum_{\substack{a : \mathrm{Fin}\,r \\ a.\mathrm{val}<k}} f(a)
=
\sum_{a=0}^{k-1} \operatorname{ldiagExt}(f)(a).
$$

The proof rewrites the filtered sum over `Fin r` as a sum of conditional terms. For each `a : Fin r`, D4 identifies `ldiagExt f a.val` with `f a`. The sum over `Fin r` is then converted to a sum over `range r` using the standard finite-sum identity. Finally, because `k ≤ r`, the condition `a < k` on `range r` cuts out exactly `range k`, so the filtered sum over `range r` equals the sum over `range k`.

## D6. `Formalism.GradedWeylDivisibility.ldiag_sum_univ_eq_range`

Let `r : ℕ` and let `f : Fin r → ℕ`. Then

$$
\sum_{a : \mathrm{Fin}\,r} f(a)
=
\sum_{a=0}^{r-1} \operatorname{ldiagExt}(f)(a).
$$

The proof applies D5 with `k = r` and `k ≤ r` being reflexive. The condition `a.val < r` is automatic for `a : Fin r`, so the filtered sum over `Fin r` is the full sum, and the range `k` becomes `range r`.

## D7. `Formalism.GradedWeylDivisibility.ldiag_prod_univ_eq_range`

Let `r : ℕ`, let `t : Fin r → ℝ`, and let `μ : Fin r → ℕ`. Then

$$
\prod_{a : \mathrm{Fin}\,r} t(a)^{\mu(a)}
=
\prod_{a=0}^{r-1}
\operatorname{ldiagExt}(t)(a)^{\operatorname{ldiagExt}(\mu)(a)}.
$$

The proof rewrites the right-hand product as a product over `Fin r` using the standard identity equating products over `range r` with products over `Fin r`. Then it applies product congruence and uses D4 twice, once for `t` and once for `μ`, to identify the extended values with the original values.

## D8. `Formalism.GradedWeylDivisibility.dominancePowerProduct_holds`

The theorem has type `Formalism.GradedWeylDivisibility.DomPow`. Expanding that proposition, it states the following.

For every natural number `r`, every function `t : Fin r → ℝ`, and every pair of functions `μ, λ : Fin r → ℕ`, assume:

1. `0 ≤ t a` for every `a : Fin r`;
2. `t` is antitone: if `a ≤ b` in `Fin r`, then `t b ≤ t a`;
3. for every natural number `k`,

$$
\sum_{\substack{a : \mathrm{Fin}\,r \\ a.\mathrm{val}<k}} \mu(a)
\le
\sum_{\substack{a : \mathrm{Fin}\,r \\ a.\mathrm{val}<k}} \lambda(a);
$$

4. the total sums agree:

$$
\sum_{a : \mathrm{Fin}\,r} \mu(a)
=
\sum_{a : \mathrm{Fin}\,r} \lambda(a).
$$

Then

$$
\prod_{a : \mathrm{Fin}\,r} t(a)^{\mu(a)}
\le
\prod_{a : \mathrm{Fin}\,r} t(a)^{\lambda(a)}.
$$

The proof rewrites both products using D7, turning them into products over `range r` of the natural-number extensions `ldiagExt t`, `ldiagExt μ`, and `ldiagExt λ`. It then verifies the hypotheses needed for D2 for these extended functions. Nonnegativity of `ldiagExt t` follows because either the value is `t a`, which is nonnegative by hypothesis, or the value is `0`. Antitonicity of `ldiagExt t` is checked by cases: if the second index is `< r`, antitonicity follows from that of `t`; if the second index is not `< r`, the extended value is `0`, and nonnegativity of the first extended value gives the required order. The prefix-sum condition is transferred using D5 for both `μ` and `λ`, and the total-sum equality is transferred using D6 for both. Applying D2 with `N = r` gives the desired inequality between the products over `range r`, which is exactly the rewritten form of the original inequality.
