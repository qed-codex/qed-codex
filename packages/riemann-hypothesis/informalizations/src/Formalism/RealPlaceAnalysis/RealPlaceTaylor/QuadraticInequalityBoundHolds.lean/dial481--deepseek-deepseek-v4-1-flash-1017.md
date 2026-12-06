---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/QuadraticInequalityBoundHolds.lean"
declarations: ["Formalism.REAL.iteratedGrowthBound_holds", "Formalism.REAL.taylorSummable_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "178e696e29236ea89183d2196b41afa5b45c3fa4875a4a9f8a786207bb4f96da", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.REAL`, opens `Finset`, and is a `noncomputable section`. No ambient variables or assumptions are declared; all variables are bound inside the two theorem statements. Both declarations are theorems, not definitions or structures. The `open Finset` command is in force, but no `Finset` notation occurs in the two statements. In the proposition `Formalism.REAL.GrowthIter`, the quantified type `V` is an ordinary type in `Type` (Type 0), not an arbitrary universe `Type u`; it is equipped with a normed additive commutative group structure and a complex normed space structure.

## D1. `Formalism.REAL.iteratedGrowthBound_holds`

This theorem has type `Formalism.REAL.GrowthIter`. Unfolded, it asserts the following.

Let `V` be an ordinary type in `Type`, with a normed additive commutative group structure and a complex normed space structure. Let `X` be a complex-linear endomorphism of `V`, let `U : ℕ → Submodule ℂ V` be a sequence of complex submodules of `V`, and let `B C : ℝ`. Assume:

1. `0 ≤ B`;
2. `0 ≤ C`;
3. for every `j : ℕ` and every `w ∈ U j`, one has
   

$$
Xw \in U(j+1)
   \quad\text{and}\quad
   \|Xw\| \le C\,(B+j)\,\|w\|,
$$

   where the natural number `j` is coerced to a real in the arithmetic.

Then for every `j k : ℕ` and every `w ∈ U j`,

$$
\|X^k w\| \le C^k\,(B+j+k)^k\,\|w\|,
$$

again with `j` and `k` coerced to real numbers in the arithmetic.

Proof. The proof fixes all data and proceeds by induction on `k`, generalizing `j`.

- For `k = 0`, one has `X^0 w = w`, and the right-hand side is `C^0 (B+j+0)^0 ‖w‖ = ‖w‖`, so the inequality reduces to equality.

- For the successor step, assume the result for `k` and all starting indices. Fix `j` and `w ∈ U j`. The growth hypothesis gives `Xw ∈ U(j+1)` and
  

$$
\|Xw\| \le C(B+j)\|w\|.
$$

  Apply the induction hypothesis with starting index `j+1` and vector `Xw`. This gives
  

$$
\|X^k(Xw)\| \le C^k\bigl(B+(j+1)+k\bigr)^k\|Xw\|.
$$

  Since `X^{k+1}w = X^k(Xw)`, and since
  

$$
B+(j+1)+k = B+j+(k+1),
$$

  set `L = B+j+(k+1)`. Using the nonnegativity of `j`, `k`, `B+j`, and `L`, together with `B+j ≤ L` and `0 ≤ C`, one chains
  

$$
\begin{aligned}
  \|X^{k+1}w\|
  &= \|X^k(Xw)\| \\
  &\le C^k L^k \|Xw\| \\
  &\le C^k L^k \bigl(C(B+j)\|w\|\bigr) \\
  &\le C^k L^k \bigl(C L \|w\|\bigr) \\
  &= C^{k+1} L^{k+1}\|w\| \\
  &= C^{k+1}\bigl(B+j+(k+1)\bigr)^{k+1}\|w\|.
  \end{aligned}
$$

  This is the desired inequality for `k+1`.

The proof uses the endomorphism-power identity `X^{k+1} = X^k ∘ X`, the induction hypothesis, elementary cast identities for natural numbers into real numbers, nonnegativity of natural-number casts, monotonicity of multiplication by nonnegative factors, and ring simplification for the final power identity. No other result from this module is used.

## D2. `Formalism.REAL.taylorSummable_holds`

This theorem has type `Formalism.REAL.TaylorRadius`. Unfolded, it asserts the following.

For all real numbers `C`, `m`, and `t`, if

1. `0 ≤ C`;
2. `0 ≤ m`;
3. `0 ≤ t`;
4. `C t e < 1`, where `e = Real.exp 1`,

then the sequence

$$
k \longmapsto \frac{(C t)^k (m+k)^k}{k!}
$$

is summable over `k : ℕ`. Here `k` is coerced to a real number in `m+k`, and `k!` is coerced to a real number in the denominator.

Proof. Assume `0 ≤ C`, `0 ≤ m`, `0 ≤ t`, and `C t e < 1`. First, `0 ≤ C t` follows from `0 ≤ C` and `0 ≤ t`, and hence `0 ≤ C t e`. Since `C t e < 1`, the geometric series with ratio `C t e` is summable. Multiplying its terms by the constant `Real.exp m` gives the summable majorant

$$
k \longmapsto e^m (C t e)^k.
$$

For each `k`, the term

$$
\frac{(C t)^k (m+k)^k}{k!}
$$

is nonnegative. Let `x = m+k`. Since `m ≥ 0` and `k ≥ 0`, we have `x ≥ 0`. The inequality

$$
\frac{x^k}{k!} \le e^x
$$

for nonnegative `x` is applied with `x = m+k`. Multiplying by the nonnegative factor `(C t)^k` gives

$$
\frac{(C t)^k (m+k)^k}{k!}
= (C t)^k \frac{(m+k)^k}{k!}
\le (C t)^k e^{m+k}.
$$

Using `e^{m+k} = e^m e^k = e^m (e^1)^k`, this becomes

$$
(C t)^k e^{m+k}
= e^m (C t e)^k.
$$

Thus every term of the original sequence is bounded above by the corresponding term of the summable geometric majorant. By the comparison test for nonnegative summable sequences, the original sequence is summable.

The proof uses `Real.pow_div_factorial_le_exp` for the factorial-exponential bound, `Real.exp_add` and `Real.exp_nat_mul` for the exponential identity, `summable_geometric_of_lt_one` for summability of the geometric series, and `Summable.of_nonneg_of_le` for the comparison argument. No other result from this module is used.
