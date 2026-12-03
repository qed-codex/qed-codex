---
{
  "module": "Minimal/Construction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Construction  (paper, §4 "The construction")

Paper, §4 (condensed): "Let K_0 = ℂ, T_0 = 0, τ_0 = µ_0 = 1. Given the block (K_n, T_n) and µ_0, …, µ_n, choose
L_n = L(T_n), then 0 < τ_{n+1} ≤ τ_n/2 with γ_{n+1} := 24 L_n τ_{n+1} ≤ 2^{−n−3} min(µ_0, …, µ_n), then, by
Lemma 3.2, K_{n+1} = K_n^D, T_{n+1} = S, µ_{n+1} = µ. The hypothesis of Lemma 3.2 holds at each step by induction:
‖T_n‖ + τ_{n+1} ≤ Σ_{1≤m≤n+1} τ_m < 1. For m > n, γ_m ≤ 2^{−m−2} µ_n, so Σ_{m>n} γ_m ≤ µ_n/4. (2)
Embed K_{m−1} ⊂ K_m isometrically by b ↦ ([b]_0 + [b]_{D−1})/√2; then
V±_m b = b (b ∈ K_{m−1}), ½ Σ± ‖V±_m v‖² = ‖v_0‖² + ‖v_{D−1}‖² ≤ ‖v‖² (v ∈ K_m). (3)"

Lean: `baseLevel` is `(ℂ, 0)` with `τ_0 = µ_0 = 1`; `Level.exists_next` performs one step of the recursion
(choosing `τ_{n+1} = min(τ_n/2, 2^{−n−3} min(µ_0..µ_n) / (24 L_n))` and applying `lemma2`); `levelSeq`
iterates it with `Classical.choice`; `tower` packages the result as an `IspMinimal.Tower`, verifying each of
that record's fields from Lemma 3.2 and the identities of `Minimal.Slots` (`Vminus_Vmap`, `pyth_V`,
`inner_sepOp_V`, …).  The invariant carried through the recursion is `‖T_n‖ + τ_n ≤ 1` together with the
running minimum `µmin_n = min(µ_0, …, µ_n)`.


### `Level`

 One level `(K_n, T_n)` of the recursion with its constants `τ_n, µ_n` and the running minimum
`µmin_n = min(µ_0, …, µ_n)`; invariant `‖T_n‖ + τ_n ≤ 1`. 

### `baseLevel`

 Paper: "K_0 = ℂ, T_0 = 0, τ_0 = µ_0 = 1". 

### `Link`

 The data joining level `n` to level `n + 1`: the embedding, `V∓`, and the conclusions of Lemma 3.2
with `τ = τ_{n+1}`, plus the paper's choice of `τ_{n+1}`. 

### `Level.exists_next`

 Paper, §4: "Given the block (K_n, T_n) … choose … τ_{n+1} … then, by Lemma 3.2, K_{n+1} = K_n^D,
T_{n+1} = S, µ_{n+1} = µ. The hypothesis of Lemma 3.2 holds at each step by induction." 

### `levelSeq`

 The levels, by recursion with choice. 

### `linkSeq`

 The links between consecutive levels. 

### `tower`

 **The Construction** of the paper, packaged as a `Tower` (see `Minimal/Tower.lean`). 
