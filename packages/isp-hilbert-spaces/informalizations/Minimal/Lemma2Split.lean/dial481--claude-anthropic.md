---
{
  "module": "Minimal/Lemma2Split.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Lemma 3.2(c) of the paper: Split

Paper, Lemma 3.2(c) and its proof (condensed): "(c) *Split.* For A± ∈ I₁(t) some G ∈ I₁(S) has ‖G − A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊‖ ≤ 24Lτ.
*Proof.* Let σ = E₊ − E₋, Z = xσ. Then ‖y − Z‖ ≤ 2τ, ‖y‖ ≤ 2, Z² ± xZ = 2x²E±. So
W± = ½(y² ± Sy) ∈ S²ℂ[S] (as y = S^d/ε) and ‖W± − x²E±‖ ≤ ½(6τ + 3τ). Put
G₀ = Σ± p_{A±}(S) W± and C = Σ± p_{A±}(x) x² E± = A₋ ⊕ 0 ⊕ ⋯ ⊕ A₊. By (1),
‖G₀ − C‖ ≤ 2(9/2 + 1)Lτ ≤ β := 12Lτ. As ‖C‖ ≤ 1, G = G₀/(1 + β) ∈ I₁(S) and ‖G − C‖ ≤ 24Lτ."

Lean: `split` below proves this statement, for any `S` with the properties that the proof of Lemma 3.2 provides (listed in
`split`'s docstring), with `sepOp d A₊ A₋` for `A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊` and the constant `24 * L * τ`,
following the same route: `sigma`, `Zop` (= xσ), `norm_y_sub_Z_le` (‖y − Z‖ ≤ 2τ), `norm_yOp_le_two`,
`Z_sq_add_smul_xZ` (Z² + eZx = 2x²E_e for e = ±1), `Wop`, `Wop_mem` (W± ∈ S²ℂ[S] from S^d = εy),
`norm_W_sub_le`, then `G₀`, `β = 12Lτ` and `G = G₀/(1+β)`.
The constants are the paper's: ‖y² − Z²‖ ≤ ‖y‖‖y − Z‖ + ‖y − Z‖‖Z‖ ≤ 6τ and
‖Sy − xZ‖ = ‖S(y − Z) + (S − x)Z‖ ≤ 2τ + τ = 3τ (using ‖S‖ ≤ 1 from (a)), so
‖W± − x²E±‖ ≤ ½(6τ + 3τ), each sign contributes (9/2 + 1)Lτ, and ‖G₀ − C‖ ≤ 11Lτ ≤ β = 12Lτ.


### `norm_W_sub_aux`

 The norm computation of (c) in the abstract: the paper's "‖W± − x²E±‖ ≤ ½(6τ + 3τ)" for
`W = ½(y² + e Sy)` against `½(Z² + e xZ)`, from `‖y‖ ≤ 2, ‖Z‖ ≤ 1, ‖S‖ ≤ 1, ‖y − Z‖ ≤ 2τ, ‖S − x‖ ≤ τ`. 

### `norm_mul_sub_mul_le`

 `A(W − W') + (A − B)W' = AW − BW'` with the corresponding norm bound. 

### `sigma`

 `σ_j`: `+1` on the last slot, `−1` on slot 0, `0` elsewhere (the diagonal of `σ = E₊ − E₋`). 

### `Zop`

 Paper: `Z = xσ`, i.e. `(Z v)_j = σ_j t v_j`. 

### `x2E`

 `x² E_s` for a slot `s`: `t²` in slot `s`, zero elsewhere. 

### `Wop`

 Paper: `W± = ½ (y² ± S y)`, with `e = ±1`. 

### `sigma_rel_plus`

 `σ_j² + σ_j = 2·[j = last]`. 

### `sigma_rel_minus`

 `σ_j² − σ_j = 2·[j = 0]`. 

### `Z_sq_add_smul_xZ`

 Paper: "Z² ± xZ = 2x²E±", as `Z² + e•(xZ) = 2 • x²E_s` whenever `σ_j² + eσ_j = 2·[j = s]`. 

### `norm_yOp_le_two`

 Paper: "‖y‖ ≤ 2" (from `|u_j| ≤ 1`, `‖t‖ ≤ 1`, `‖η‖ ≤ 1`). 

### `norm_y_sub_Z_le`

 Paper: "‖y − Z‖ ≤ 2τ". 

### `Wop_mem`

 Paper: "W± ∈ S²ℂ[S] (as y = S^d/ε)". 

### `x2E_eq`

 `x²E_s = ½ (Z² + e xZ)`. 

### `norm_W_sub_le`

 Paper: "‖W± − x²E±‖ ≤ ½(6τ + 3τ)". 

### `split_one_sign`

 One sign of (c): for `A = p(t)t²` with `Σ(i+1)|c_i| ≤ L` (as for `A ∈ I₁(t)` under `CoeffBound t L`),
`G_e := p(S) W_e` is in `S²ℂ[S]` and within `(9/2 + 1)Lτ` of `p(x) x² E_s` = "A in slot s"
(Paper: "By (1)"). 

### `split`

 **Lemma 3.2(c) (Split)** of the paper, for the operator `S` built in the proof of Lemma 3.2: for `A₊, A₋ ∈ I₁(t)` there
is `G ∈ I₁(S)` with `‖G − (A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊)‖ ≤ 24 L τ`.  Hypotheses: `D = d + 1 ≥ 2`, `‖t‖ ≤ 1`,
`u` as in Lemma 3.1 with bound `τ ≤ 1`, the shift weight `η` with `‖η‖ ≤ τ` (the paper takes `η = τ`),
`‖S − x‖ ≤ τ`, `‖S‖ ≤ 1`, `S^q = ε y` with `ε ≠ 0`, `q ≥ 1`, and `CoeffBound t L` (i.e. `L = L(t)`). 
