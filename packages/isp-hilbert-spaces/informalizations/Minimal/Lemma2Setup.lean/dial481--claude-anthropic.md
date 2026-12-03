---
{
  "module": "Minimal/Lemma2Setup.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Lemma 3.2 (step) of the paper: the set-up of its proof (x, y, y^D = 0, the operator S), on which (a) rests

Paper, Lemma 3.2 and its proof (condensed): "**Lemma 3.2 (step).** Let (K, t) be a block of dimension d, L = L(t), τ > 0, ‖t‖ + τ ≤ 1. There are
D ≥ 3, a block (K^D, S) and µ > 0 with: (a) ‖S − t ⊗ 1‖ ≤ τ, hence ‖S‖ ≤ 1. (b) Reach. … (c) Split. …
*Proof.* Take D, u_j from Lemma 3.1, Q = dD, and commuting operators x = t ⊗ 1,
(yv)_j = u_j t v_j + τ v_{j−1} (v_{−1} = 0).
*y^D = 0.* y − u_i x maps {v_j = 0, j < i} into {v_j = 0, j ≤ i}, so ∏_i (y − u_i x) = 0; by Lemma 3.1 and
x^d = 0 this product is y^D. *The operator S.* With e cyclic for t, the span of g_ij = x^i y^j [e]_0 (i < d, j < D)
is invariant under x, y, contains slot 0, and (y − u_j x)[b]_j = τ[b]_{j+1}; so the g_ij are a
basis. Let R g_{d−1,j} = g_{0,j+1} (with g_{0,D} = 0), R g_ij = 0 otherwise, and S = x + εR with
ε > 0, ε‖R‖ ≤ τ. Then S^{i+dj}[e]_0 = ε^j g_ij, so (K^D, S) is a block and S^d = εy. (a) ‖S − x‖ = ε‖R‖ ≤ τ and
‖S‖ ≤ ‖t‖ + τ ≤ 1."

Lean, in this file:
* `x = lift d t` (from `Minimal.Slots`) and `yOp t u η = coord (j ↦ u_j • t) + η • shift`, so
  `(yOp t u η v)_j = u_j t v_j + η v_{j−1}`; the paper's `y` is `yOp t u τ`.  `yOp_commute`: x, y commute.
* `flagProd y x u i = (y − u_{i−1} x) ⋯ (y − u_0 x)`, `homogenise`: if `∏(1 − u_j z) ≡ 1 mod z^d` and
  `x^d = 0` then this product is `y^D`; `yOp_pow_eq_zero`: `y^D = 0` ("maps {v_j = 0, j < i} into
  {v_j = 0, j ≤ i}" is `flagProd_apply_eq_zero`).
* `span_lift_yOp`: the `g_ij = x^i y^j [e]_0` span `K^D`.
* `exists_chain` (abstract): for commuting nilpotents `x` (order d) and `y` (order D) on a space of
  dimension dD spanned by the `x^i y^j e`, the operator `R` with `R g_{d−1,j} = g_{0,j+1}`, `R g_ij = 0`
  otherwise, makes `S = x + εR` a block of size `dD` with `S^d = ε y`, for every `ε ≠ 0`.
* `exists_S`: assembled for `K^D`, together with the two facts used in (b):
  `(y^d v)_0 = 0` (`yOp_pow_apply_zero`) and `y^d [b]_{D−1} = 0` (`yOp_pow_sing_last`).
Part (a) proper (`‖S − x‖ ≤ τ` with `ε‖R‖ ≤ τ`, and `‖S‖ ≤ 1`) is concluded in `Minimal.Lemma2`.


### `flagProd`

 The ordered product `(Φ - w (k-1) • T) * ... * (Φ - w 0 • T)`; with `Φ = y`, `T = x`, `w = u` this
is the paper's `∏_{i<k} (y − u_i x)`. 

### `yDiag`

 The diagonal part `(u_j t)_j` of `y`, i.e. `t ⊗ diag(u)`. 

### `yOp`

 Paper: `(y v)_j = u_j t v_j + τ v_{j−1}` (`v_{−1} = 0`); here with a general complex weight `η` in
place of `τ`. 

### `homog`

 The homogenisation of `p` in degree `k`, evaluated at `(T, Φ)`. 

### `shift_eq_zero`

 If `ζ` vanishes below `k` then its shift vanishes below `k + 1`. 

### `yOp_pow_sing_zero`

 `Φ ^ i (sing 0 x0)` vanishes above `i` and equals `η ^ i • x0` at `i`. 

### `exists_chain`

 Paper, proof of Lemma 3.2, "The operator S", abstract core: "Let R g_{d−1,j} = g_{0,j+1}, R g_ij = 0
for i < d − 1 … S = x + εR … S^{i+dj}[e]_0 = ε^j g_ij … (K^D, S) is a block … S^d = εy."  Here `L` is
the paper's `x`, `Φ` is `y`, `q` is `d`, `e` is `[e]_0` and the basis is `b (a, i) = x^a y^i e`. 

### `exists_S`

 Paper, proof of Lemma 3.2 ("y^D = 0", "The operator S") assembled on `K^D`: given a block `(K, t)` of size `q`, multipliers `u` as in
Lemma 3.1 (with `D = d + 1 ≥ 2q + 1`… only the congruence is used here) and a weight `η ≠ 0`, there is
`R` such that for every `ε ≠ 0`, `S = x + εR` is a block of size `Q = q(d+1)` with `S^q = ε y`. 
