---
{
  "module": "Minimal/Lemma1.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Lemma 3.1 (multipliers) of the paper, by the paper's route

Paper: "**Lemma 3.1 (multipliers).** For d ≥ 1, τ ∈ (0, 1] there are D ≥ 2d + 1 and u_0 = −1,
u_{D−1} = 1, |u_j| ≤ τ otherwise, with ∏_j (1 − u_j z) ≡ 1 (mod z^d)."

Lean: `exists_multipliers q r hr : ∃ d, 2 * q ≤ d ∧ 1 ≤ d ∧ ∃ u : Fin (d + 1) → ℂ, u 0 = -1 ∧
u (Fin.last d) = 1 ∧ (∀ t, t ≠ 0 → t ≠ Fin.last d → ‖u t‖ ≤ r) ∧ X ^ q ∣ (∏ t, (1 - C (u t) * X)) - 1`,
i.e. the paper's statement with `D = d + 1`, `d = q`, `τ = r` (the hypotheses `d ≥ 1`, `τ ≤ 1` are not needed
in the statement: the proof runs the paper's argument with `τ = min r 1`, and `q = 0` is trivial).

The paper's argument, condensed (with `d` the order of vanishing, `τ ∈ (0,1]`):

> Let `g = 1 + Σ_{k=1}^{d-1} c_k z^k` be the truncation of `(1 - z²)^{-1/ν}`, so
> `|c_k| ≤ 1/ν` and `(1 - z²) g^ν ≡ 1`. Write `g = ∏ (1 - λ_i z)`. If `|λ_i| > τ` then
> `1 ≤ Σ |c_k| |λ_i|^{-k} < d τ^{-d} / ν ≤ 1` (the paper fixes `ν ≥ d τ^{-d}` in advance), a contradiction.
> Take `ν` copies of the `λ_i` and `2d - 1` zeros as the middle entries.

How each step is realised here (`q` is the paper's `d`, `r` its `τ`, and `d + 1` its `D`):

* `(1 + w)^{-1/ν}` is Mathlib's `PowerSeries.binomialSeries ℂ (-1/ν)`; additivity in the exponent
  gives `((1 + w)^{-1/ν})^ν · (1 + w) = 1` (`binomialSeries_inv_pow`). Its coefficients are
  `Ring.choose (-1/ν) k = (-1/ν)(-1/ν - 1)⋯(-1/ν - k + 1) / k!`, of absolute value `≤ 1/ν` for `k ≥ 1`
  (`norm_choose_le`).
* `G` is its truncation below degree `N`, so `G^ν (1 + w) ≡ 1 (mod w^N)` (`trunc_pow_mul`), and
  `g(z) := G(-z²)` — the truncation of `(1 - z²)^{-1/ν}` below degree `2N` — satisfies
  `g^ν (1 - z²) ≡ 1 (mod z^{2N})` (`gPoly_dvd`). We take `N = ⌊(q-1)/2⌋ + 1`, so that for `q ≥ 1`
  `g` is exactly the truncation below degree `q` and `2N ≥ q`. (For `q = 0`, where the paper's `g` would be
  empty, we still keep the constant term; the conclusion `X^0 ∣ _` is trivial anyway.)
* Over `ℂ` a polynomial with constant term `1` is `∏ (1 - ρ⁻¹ z)` over its roots `ρ`, with multiplicity
  (`eq_prod_one_sub_inv_roots`); the `λ_i` are the `ρ⁻¹`.
* If `g(ρ) = 0` and `|ρ⁻¹| > τ` then `1 = |Σ_{k≥1} c_k ρ^{2k}| ≤ Σ |c_k| τ^{-2k} ≤ N' τ^{-2N'} / ν`
  (`N' = N - 1` nonconstant terms), impossible once `ν > N' τ^{-2N'}` (`gPoly_inv_root_le`). This is the
  paper's "`1 ≤ Σ |c_m| |λ_i|^{-m} < d τ^{-d}/ν`" (`(number of terms) · (max |c_k|) · τ^{-(top degree)}`, up to the
  harmless slack `d - 1 ≤ d`). It uses `τ ≤ 1`; the target statement allows any `r > 0`, so we run the argument
  with `τ = min r 1`.
* Middle entries: `ν` copies of the `λ_i` (from `g^ν`) and `2q - 1` zeros; the end entries `-1, 1`
  supply `(1 + z)(1 - z) = 1 - z²`.


 ### The coefficients of `(1 + w)^{-1/ν}`: `|c_k| ≤ 1/ν` 

### `descPochhammer_smeval_eq_prod`

 `(descPochhammer ℤ n)(a) = ∏_{j<n} (a - j)`. 

### `norm_choose_le`

 The paper's `|c_k| ≤ 1/ν`: for `k ≥ 1` the `k`-th coefficient of `(1 + w)^{-1/ν}` has absolute
value at most `1/ν`. 

 ### `((1 + w)^{-1/ν})^ν (1 + w) = 1` and its truncation 

### `binomialSeries_inv_pow`

 `h = (1 + w)^{-1/ν}` satisfies `h^ν (1 + w) = 1` as formal power series. 

### `X_pow_dvd_sub_of_trunc_eq`

 Polynomials whose power series agree below degree `n` are congruent modulo `X^n`. 

### `trunc_pow_mul`

 The truncation `G` of `(1 + w)^{-1/ν}` below degree `N` satisfies `G^ν (1 + w) ≡ 1 (mod w^N)`. 

### `comp_neg_sq`

 Substituting `w = -z²`: if `w^N ∣ G^ν (1 + w) - 1` then `z^{2N} ∣ G(-z²)^ν (1 - z²) - 1`. 

 ### `g`, the truncation of `(1 - z²)^{-1/ν}` 

### `gPoly`

 `g(z) = Σ_{k ≤ N'} c_k (-z²)^k`: the truncation of `(1 - z²)^{-1/ν}` below degree `2N' + 1` (equivalently,
below degree `2N' + 2`). 

### `gPoly_dvd`

 The paper's `(1 - z²) g^ν ≡ 1`. 

### `one_le_of_root`

 If `Σ_{i ≤ N'} c_i w^i = 0` with `c_0 = 1`, `|c_i| ≤ ε` for `i ≥ 1`, and `|w| ≤ B` with `B ≥ 1`, then
`1 ≤ N' B^{N'} ε`. (The paper: `1 ≤ Σ |c_m| |λ_i|^{-m} < d τ^{-d} / ν`.) 

### `gPoly_inv_root_le`

 The root bound: once `ν > N' τ^{-2N'}`, every root `ρ` of `g` has `|ρ⁻¹| ≤ τ`, i.e. every
`λ_i` in `g = ∏ (1 - λ_i z)` has `|λ_i| ≤ τ`. 

 ### `g = ∏ (1 - λ_i z)` over `ℂ` 

### `eq_prod_one_sub_inv_roots`

 Over `ℂ`, a polynomial with constant term `1` is the product of `1 - ρ⁻¹ X` over its roots `ρ`
(with multiplicity). 

 ### Products of factors `1 - v X` with `‖v‖ ≤ r` (bookkeeping) 

### `RootsGood`

 `p` is a product of factors `1 - v X` with `‖v‖ ≤ r`. 

 ### Lemma 3.1 

### `exists_multipliers`

 **Lemma 3.1 (multipliers)** of the paper (`D = d + 1`, `d = q`, `τ = r`). 
