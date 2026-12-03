---
{
  "module": "Minimal/Tower.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# The tower (what the Construction delivers), and the steps "Fibers" and "Splitting"
(paper, §4 "The construction" and §5 "Proof of the theorem")

This file is written against an abstract record `Tower` of what the paper's Construction (§4) produces:
spaces `K_n` with operators `T_n`, the embeddings `K_n ⊂ K_{n+1}`, the maps `V⁻_{n+1}, V⁺_{n+1}`,
the constants `τ_n, µ_n, L_n = L(T_n), γ_{n+1} = 24 L_n τ_{n+1}`, and, as further fields of the record
(hypotheses for this file, all proved for the actual construction in `Minimal.Construction`): the paper's
Lemma 3.2 (a) in the form of the two consequences the proof uses (`‖T_{n+1} b − T_n b‖ ≤ τ_{n+1}‖b‖`
for `b ∈ K_n` and `‖p(T_{n+1})‖ ≤ ‖p(T_n)‖ + (Σ i|c_i|) τ_{n+1}`), (b) Reach, (c) Split in bilinear form,
the identity `V±_m b = b` and inequality (3), the paper's bookkeeping `τ_0 = µ_0 = 1`, `τ_{n+1} ≤ τ_n/2`,
`γ_{n+1} ≤ 2^{−n−3} µ_k` for every `k ≤ n` (i.e. `≤ 2^{−n−3} min(µ_0, …, µ_n)`), `‖T_n‖ + τ_{n+1} ≤ 1`,
and `dim K_n < dim K_{n+1}` (used to make the closed union of the `K_n` infinite-dimensional).  `Minimal.Construction`
builds such a record from Lemma 3.2; `Minimal.Limit` embeds the `K_n` in `ℓ²`, builds `T` and finishes the proof.  Here:

Paper, §5, Fibers (condensed): "For s ∈ {±}^{N−n} let V^s = V^{s_{n+1}}_{n+1} ⋯ V^{s_N}_N : K_N → K_n, and let E_s be
the mean over s. By (3), E_s‖V^s v − a‖² = E_s‖V^s(v − a)‖² ≤ 1/64, so ‖V^s v − a‖ ≥ ¼ for at most a
quarter of the s; likewise for w, b. For the remaining s (at least half), ‖V^s v‖ ≤ 5/4 and
‖V⁻_n V^s v‖ ≥ 7/8 − √2/4 > ½, likewise for w with V⁺_n, so Reach gives A_s ∈ I₁(T_n) with
Re⟨A_s V^s v, V^s w⟩ ≥ µ. Put A_s = 0 otherwise. Then C = E_s (V^s)* A_s V^s has Re⟨Cv, w⟩ ≥ µ/2."

Paper, §5, Splitting (condensed): "For any family A_s ∈ I₁(T_n) there is A ∈ I₁(T_N) with
‖A − C‖ ≤ ρ_N := Σ_{n<m≤N} γ_m. For N = n take A = C. For N > n, sort by s_N:
C = C₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ C₊ with C± of the same form at level N − 1. Replacing C± by the A± ∈ I₁(T_{N−1}) given by induction
costs max± ‖A± − C±‖ ≤ ρ_{N−1}, and Split gives A = G at a further cost γ_N."

Lean (namespace `IspMinimal.Tower`, for a tower `𝔗`, a base level `b` and a height `k`, so that
the paper's `n` is `b` and `N` is `b + k`; sign strings are `s : Fin k → Bool`, `true = +`, index `0` the
top level):
* `up b k : K b → K (b + k)` the composite embedding; `Vs b k s : K (b + k) →L K b` the map `V^s`;
  `Vs_up`: `V^s a = a` for `a ∈ K_b`; `sum_norm_sq_Vs_le`: `E_s ‖V^s u‖² ≤ ‖u‖²` (from (3)).
* `sep n B₊ B₋ = ½((V⁺)* B₊ V⁺ + (V⁻)* B₋ V⁻)`, the operator `B₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ B₊` on `K_{n+1}` written
  without coordinates; `Cop b k A` the operator `C = E_s (V^s)* A_s V^s`, *defined* by the recursion
  "sort by s_N" (the top sign) and shown to have the averaging formula in `inner_Cop`.
* `splitting`: the paper's Splitting, with `rho b k = Σ_{j<k} γ_{b+1+j}`.
* `fibers`: the paper's Fibers: given `a, b ∈ K_b`… (here the base data are called `a0 b0 : K b`, and
  `v w` live in `K (b + 1 + k)`), the family `A_s` with `Re⟪w, C v⟫ ≥ µ_{b+1}/2`.  The counting
  ("at most a quarter … at least half") is done through the pointwise inequality
  `Re⟨A_s V^s v, V^s w⟩ ≥ µ(1 − 16‖V^s v − a‖² − 16‖V^s w − b‖²)`, which holds for good and bad `s`
  alike and averages to `≥ µ(1 − ¼ − ¼)`; this is the same estimate as the paper's count.


### `Tower`

 What the paper's Construction delivers (see the file header).  Indexing: `V n` embeds `K n` in
`K (n+1)`; `Vm n`, `Vp n` are `V⁻_{n+1}, V⁺_{n+1} : K_{n+1} → K_n`; `τ n`, `μ n` are `τ_n, µ_n`; the paper's
`γ_{n+1} = 24 L_n τ_{n+1}` is `24 * Lconst (T n) * τ (n + 1)` (see `Tower.gam`). 

### `Tower.K`

 the spaces `K_n` 

### `Tower.T`

 the operators `T_n` 

### `Tower.V`

 the isometric embedding `K_n ⊂ K_{n+1}`, `b ↦ ([b]_0 + [b]_{D−1})/√2` 

### `Tower.Vm`

 `V⁻_{n+1} : K_{n+1} → K_n` 

### `Tower.Vp`

 `V⁺_{n+1} : K_{n+1} → K_n` 

### `Tower.τ_zero`

 Paper: `τ_0 = 1` 

### `Tower.μ_zero`

 Paper: `µ_0 = 1` 

### `Tower.τ_half`

 Paper: "choose … 0 < τ_{n+1} ≤ τ_n/2" 

### `Tower.γ_le`

 Paper: "γ_{n+1} := 24 L_n τ_{n+1} ≤ 2^{−n−3} min(µ_0, …, µ_n)" 

### `Tower.norm_T`

 Paper, §4: "‖T_n‖ + τ_{n+1} ≤ Σ_{1≤m≤n+1} τ_m < 1" 

### `Tower.inter`

 from Lemma 3.2(a), `‖S − t ⊗ 1‖ ≤ τ` applied to the embedded `b`: `‖T_{n+1} b − T_n b‖ ≤ τ_{n+1} ‖b‖`, `b ∈ K_n` 

### `Tower.aeval_le`

 from Lemma 3.2(a) and (1): `‖p(T_{n+1})‖ ≤ ‖p(T_n ⊗ 1)‖ + (Σ i|c_i|)‖T_{n+1} − T_n ⊗ 1‖` 

### `Tower.Vm_V`

 Paper (3): `V⁻_m b = b` for `b ∈ K_{m−1}` 

### `Tower.Vp_V`

 Paper (3): `V⁺_m b = b` for `b ∈ K_{m−1}` 

### `Tower.pyth`

 Paper (3): `½ Σ± ‖V±_m v‖² ≤ ‖v‖²` 

### `Tower.reach`

 Paper, Lemma 3.2(b) Reach, for the block `(K_{n+1}, T_{n+1})` with constant `µ_{n+1}` 

### `Tower.split`

 Paper, Lemma 3.2(c) Split, from `(K_n, T_n)` to `(K_{n+1}, T_{n+1})` with constant `24 L_n τ_{n+1}`,
  the operator `A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊ = ½((V⁺)*A₊V⁺ + (V⁻)*A₋V⁻)` being described by its bilinear form
  (`Tower.split_op` restates this with the operator norm) 

### `Tower.rank_lt`

 `dim K_n < dim K_{n+1}` (so the closure of `⋃ K_n`, which is `ℓ²` in `Minimal.Limit`, is infinite-dimensional) 

### `gam`

 The paper's `γ_m`: `γ_0 = 0` (unused) and `γ_{n+1} = 24 L_n τ_{n+1}`. 

### `gam_le`

 `γ_{n+1} ≤ 2^{−n−3} µ_0 ≤ 1/8`. 

### `sum_gam_le`

 Paper (2): "Σ_{m>n} γ_m ≤ µ_n/4", in the finite form `Σ_{j<k} γ_{n+1+j} ≤ µ_n/4 · (1 − 2^{−k})`… we only
need `Σ_{j<k} γ_{n+1+j} ≤ µ_n (¼ − 2^{−k−2})`. 

 ### The composite embeddings and the maps `V^s` 

### `up`

 `K_b ⊂ K_{b+k}`: the composite of the embeddings. 

### `W`

 `V^{±}_{n+1}` according to a sign: `true ↦ V⁺`, `false ↦ V⁻`. 

### `Vs`

 Paper: `V^s = V^{s_{n+1}}_{n+1} ⋯ V^{s_N}_N : K_N → K_n`, for `s : Fin k → Bool` (index `0` = top level
`N = b + k`). 

### `Vs_up`

 Paper: `V^s a = a` for `a ∈ K_n` (from `V±_m b = b`). 

### `sum_cons`

 Sums over sign strings of length `k + 1` split by the top sign. 

### `sum_norm_sq_Vs_le`

 Paper, Fibers: "Applying (3) level by level, E_s ‖V^s u‖² ≤ ‖u‖²" (as a sum: `Σ_s ‖V^s u‖² ≤ 2^k ‖u‖²`). 

### `norm_Vm_le`

 `‖V⁻ u‖ ≤ √2 ‖u‖`, from (3). 

### `norm_Vp_le`

 `‖V⁺ u‖ ≤ √2 ‖u‖`, from (3). 

 ### The operator `B₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ B₊` in coordinate-free form, and `C = E_s (V^s)* A_s V^s` 

### `sep`

 `sep n B₊ B₋ = ½((V⁺_{n+1})* B₊ V⁺_{n+1} + (V⁻_{n+1})* B₋ V⁻_{n+1})`: the paper's `B₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ B₊`
on `K_{n+1} = K_n^D`. 

### `opNorm_le_of_inner_le`

 An operator whose bilinear form is bounded by `c‖v‖‖w‖` has norm at most `c`. 

### `inner_sep_le`

 `|⟪w, (B₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ B₊) v⟫| ≤ M‖v‖‖w‖` when `‖B±‖ ≤ M` (Cauchy–Schwarz and (3)). 

### `norm_sep_le`

 Paper, §2 ("its norm is max ‖A±‖") and Splitting ("costs max± ‖A± − C±‖"), as: `‖B±‖ ≤ M ⇒ ‖sep B₊ B₋‖ ≤ M`. 

### `split_op`

 Lemma 3.2(c) Split for the tower, with the operator norm:
`∃ G ∈ I₁(T_{n+1}), ‖G − (A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊)‖ ≤ γ_{n+1}`. 

### `Cop`

 Paper: `C = E_s (V^s)* A_s V^s`, defined by "sort by s_N": `C = C₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ C₊` with
`C±` the same construction at height `k` for the sub-families `s ↦ A_{(±, s)}`.  The averaging formula
is `inner_Cop`. 

### `inner_Cop`

 Paper: `⟨Cv, w⟩ = E_s ⟨A_s V^s v, V^s w⟩`, i.e. `⟪w, C v⟫ = 2^{−k} Σ_s ⟪V^s w, A_s V^s v⟫`. 

### `rho`

 Paper: `ρ_N := Σ_{n<m≤N} γ_m` with `n = b`, `N = b + k`: `rho b k = Σ_{j<k} γ_{b+1+j}`. 

### `splitting`

 **Splitting** (paper): for any family `A_s ∈ I₁(T_n)` there is `A ∈ I₁(T_N)` with
`‖A − C‖ ≤ ρ_N`. 

 ### Fibers 

### `fibers`

 **Fibers** (paper).  Base level `b` (the paper's `n − 1`), so Reach is used for the block
`K_{b+1} = K_b^D` with constant `µ_{b+1}`; height `k`, so `N = b + 1 + k`; `a0, b0 ∈ K_b` are the paper's
`a = P_{n−1}ξ`, `b = P_{n−1}ζ` seen in `K_{n−1}`, with `7/8 ≤ ‖a0‖ ≤ 1` (from `‖ξ‖ = 1`,
`‖ξ − a‖ ≤ 1/8`); `v, w ∈ K_N` with `‖v − a‖, ‖w − b‖ ≤ 1/8`.  Conclusion: a family `A_s ∈ I₁(T_{b+1})`
whose averaged operator `C` has `Re⟨Cv, w⟩ ≥ µ_{b+1}/2`. 
