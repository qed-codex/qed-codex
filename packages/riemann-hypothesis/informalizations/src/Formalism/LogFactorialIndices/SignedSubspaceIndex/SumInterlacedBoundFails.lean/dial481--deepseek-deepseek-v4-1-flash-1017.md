---
module: "src/Formalism/LogFactorialIndices/SignedSubspaceIndex/SumInterlacedBoundFails.lean"
declarations: ["Formalism.LatticeIndexTer.ph_zero", "Formalism.LatticeIndexTer.ph_ge_neg_one", "Formalism.LatticeIndexTer.le_ph_sub", "Formalism.LatticeIndexTer.ph_mono", "Formalism.LatticeIndexTer.one_le_log", "Formalism.LatticeIndexTer.alt_bound", "Formalism.LatticeIndexTer.phm", "Formalism.LatticeIndexTer.phm_mono", "Formalism.LatticeIndexTer.phm_ge", "Formalism.LatticeIndexTer.sumInterlacedBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1f7439347529376b60d65c502fbc22bcad59c1abcd62b5edd12c684d3b8af809", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 1, "verified": 10, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LatticeIndexTer` and opens `Finset`. It is a noncomputable section; `phm` is noncomputable because it uses `ph`, and `chi` is placed in the same noncomputable section. No ambient variables or hypotheses are declared once for all; each declaration states its own. Here `ℕ` denotes natural numbers, `ℝ` real numbers, `Real.log` the real logarithm, and `Fin n` the type of natural numbers less than `n`. Finite sums are over the indicated `Fin` type. The theorem `alt_bound` is universe-polymorphic in its type parameter; no declaration forces a type to lie specifically in `Type` rather than an arbitrary universe.

D1. `Formalism.LatticeIndexTer.ph_zero`

The theorem states `ph 0 = 0`. It has no parameters. The proof unfolds the definition of `ph` and simplifies, using the standard simplification of the real logarithm at zero.

D2. `Formalism.LatticeIndexTer.ph_ge_neg_one`

For every real number `x`, with explicit hypothesis `0 ≤ x`, the conclusion is `-1 ≤ ph x`. The variable `x` is implicit in the Lean statement, while the hypothesis is explicit.

Proof: split into the cases `x = 0` and `0 < x`. In the zero case, simplify. In the positive case, apply `Real.log_le_sub_one_of_pos` to the positive number `1/x`, rewrite `Real.log (1/x)` using `Real.log_inv`, multiply the resulting inequality by the nonnegative number `x`, use `x * x⁻¹ = 1` from `mul_inv_cancel₀`, unfold `ph`, and finish by linear arithmetic.

D3. `Formalism.LatticeIndexTer.le_ph_sub`

For real numbers `a` and `b`, with explicit hypotheses `0 < a` and `a ≤ b`, the conclusion is

$$
(b-a)\log a \le ph(b)-ph(a).
$$

The variables `a` and `b` are implicit; the two hypotheses are explicit.

Proof: first derive `0 < b`. Apply `Real.log_le_sub_one_of_pos` to the positive quotient `a/b`, rewrite `Real.log (a/b)` using `Real.log_div`, multiply by the nonnegative number `b`, use the identity `b(a/b-1)=a-b`, unfold `ph`, and finish by linear arithmetic.

D4. `Formalism.LatticeIndexTer.ph_mono`

For real numbers `a` and `b`, with explicit hypotheses `1 ≤ a` and `a ≤ b`, the conclusion is `ph a ≤ ph b`. The variables `a` and `b` are implicit.

Proof: from `1 ≤ a` get `0 < a`; apply `Formalism.LatticeIndexTer.le_ph_sub` to obtain

$$
(b-a)\log a \le ph(b)-ph(a).
$$

Also `b-a ≥ 0` from `a ≤ b`, and `0 ≤ log a` from `1 ≤ a`. Hence the left-hand side is nonnegative, so `ph(a) ≤ ph(b)`.

D5. `Formalism.LatticeIndexTer.one_le_log`

For every real number `t`, with explicit hypothesis `3 ≤ t`, the conclusion is `1 ≤ Real.log t`. The variable `t` is implicit.

Proof: compute

$$
1 = \log(\exp 1)
$$

using `Real.log_exp`. The standard bound `Real.exp_one_lt_d9` together with `3 ≤ t` gives `\exp 1 ≤ t`. Since `\exp 1 > 0`, monotonicity of `Real.log` gives

$$
\log(\exp 1) \le \log t.
$$

Thus `1 ≤ Real.log t`.

D6. `Formalism.LatticeIndexTer.alt_bound`

Let `α` be a type in an arbitrary universe, equipped with a preorder. Let `f : α → ℝ` be a monotone function. Then for every natural number `k`, every function `a : Fin(k+1) → α`, every function `b : Fin k → α`, and every hypothesis

$$
\forall i : Fin k,\quad b(i) \le a(i.\mathrm{castSucc}) \ \text{and}\ a(i.\mathrm{succ}) \le b(i),
$$

the conclusion is the conjunction

$$
f(a(\mathrm{last}\,k)) \le \sum_{i:Fin(k+1)} f(a(i)) - \sum_{i:Fin k} f(b(i))
$$

and

$$
\sum_{i:Fin(k+1)} f(a(i)) - \sum_{i:Fin k} f(b(i)) \le f(a(0)).
$$

Here `Fin.last k` is the last element of `Fin(k+1)`, `castSucc` embeds `Fin k` into `Fin(k+1)` as the initial segment, and `succ` embeds it as the final segment shifted by one.

Proof: induction on `k`. For `k=0`, the sum over `Fin 0` is empty and the sum over `Fin 1` has one term, so both inequalities are equalities. For the successor step, apply the induction hypothesis to the initial segments obtained by composing `a` and `b` with `castSucc`, using the inherited interlacing hypotheses. Use the last interlacing hypothesis together with monotonicity of `f` to compare the last terms. Split each sum over the larger finite type into its initial segment plus the last term. Combining the induction inequalities and the monotonicity comparisons by linear arithmetic gives the two desired inequalities.

D7. `Formalism.LatticeIndexTer.phm`

The definition introduces a function `phm : ℝ → ℝ` by

$$
phm(x) = ph(\max(x,1)).
$$

The parameter `x` is explicit and real. There are no assumptions. The definition is noncomputable.

D8. `Formalism.LatticeIndexTer.phm_mono`

The theorem states that `phm` is monotone: for all real `x` and `y`, if `x ≤ y`, then `phm x ≤ phm y`.

Proof: show `max(x,1) ≤ max(y,1)`. Indeed, `x ≤ y ≤ max(y,1)`, and `1 ≤ max(y,1)`. Also `1 ≤ max(x,1)`. Then apply `Formalism.LatticeIndexTer.ph_mono` to the two maxima, after unfolding `phm`.

D9. `Formalism.LatticeIndexTer.phm_ge`

For every real number `x`, the theorem states

$$
-1 \le phm(x).
$$

The variable `x` is implicit.

Proof: since `0 ≤ 1 ≤ max(x,1)`, apply `Formalism.LatticeIndexTer.ph_ge_neg_one` to `max(x,1)`, and unfold `phm`.

D10. `Formalism.LatticeIndexTer.sumInterlacedBound`

The theorem proves the proposition `Formalism.LatticeIndexTer.Interlace`. Explicitly, for every natural number `k`, functions `c : Fin(k+1) → ℝ` and `c' : Fin k → ℝ`, real numbers `S` and `w`, if

$$
\forall i:Fin(k+1),\ 0 \le c(i) \le S
$$

and

$$
\forall i:Fin k,\quad c'(i) \le c(i.\mathrm{castSucc}) \ \text{and}\ c(i.\mathrm{succ}) \le c'(i),
$$

and if `1 ≤ w`, then

$$
\left|
\sum_{i:Fin(k+1)} ph(w+c(i)) -
\sum_{i:Fin k} ph(w+c'(i))
\right|
\le
(w+2S)\log(w+S+2).
$$

Proof: unpack the interlacing hypotheses to get the bounds on `c` and the inequalities between `c'` and the adjacent `c` values. From the bound on `c(0)`, derive `0 ≤ S`. For every `x ≥ 1`, the equality `phm(x)=ph(x)` holds because the maximum is the first argument. Apply `Formalism.LatticeIndexTer.alt_bound` to the monotone function `phm` and to the sequences `w+c(i)` and `w+c'(i)`. The interlacing hypotheses for these sequences follow from the original inequalities by adding `w`. This gives a two-sided bound in terms of `phm` sums. Replace each `phm` summand by the corresponding `ph` summand using `1 ≤ w` and nonnegativity of the relevant arguments; for the `c'` arguments, nonnegativity follows from `c(i.\mathrm{succ}) ≥ 0` and `c(i.\mathrm{succ}) ≤ c'(i)`. The lower bound is then `-1 ≤ phm(w+c(\mathrm{last}\,k))` from `Formalism.LatticeIndexTer.phm_ge`. The upper bound uses `Formalism.LatticeIndexTer.ph_mono` to show `ph(w+c(0)) ≤ ph(w+S)` and `Formalism.LatticeIndexTer.one_le_log` to get `1 ≤ \log(w+S+2)`. Monotonicity of the logarithm gives `\log(w+S) ≤ \log(w+S+2)`, and algebraic manipulation using nonnegative factors yields

$$
ph(w+S) \le (w+2S)\log(w+S+2).
$$

The same inequalities also show that the right-hand side is at least `1`. Combining these bounds with the two-sided inequality from `alt_bound` yields the claimed absolute-value inequality.

D11. `Formalism.LatticeIndexTer.chi`

The definition introduces a function `chi : ℕ → ℝ` by

$$
\chi(n)=
\begin{cases}
-1, & n=0,\\
0, & n\ne 0.
\end{cases}
$$

The parameter `n` is explicit and natural. There are no assumptions.
