---
{
  "module": "Minimal/Limit.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# The spaces `K_m` inside `ℓ²`, the operator `T`, the step "Limit", and the Theorem
(paper, end of §4 and §5 "Proof of the theorem")

Paper, §4–§5 (condensed): "The completion of ⋃ K_m is separable and infinite-dimensional; so it is unitarily
equivalent to ℓ². We fix such an equivalence and regard K_0 ⊂ K_1 ⊂ ⋯ as subspaces of ℓ²; the coordinates of ℓ²
play no role below. Let P_m be the orthogonal projection onto K_m; P_m ξ → ξ for all ξ ∈ ℓ². For A ∈ B(K_n),
A ⊗ 1 extends A with the same norm; iterating, A extends to Â ∈ B(ℓ²), and A ↦ Â is an isometric unital
homomorphism. By (a), T = lim T̂_n exists in norm, ‖T‖ ≤ 1, ‖T − T̂_n‖ ≤ 2τ_{n+1}. (4)
*Proof of the theorem.* Let M be a closed subspace of ℓ² invariant under T, {0} ≠ M ≠ ℓ²; take unit vectors
ξ ∈ M, ζ ⊥ M, so ⟨q(T)ξ, ζ⟩ = 0 for all polynomials q. Fix n ≥ 1 with a = P_{n−1}ξ, b = P_{n−1}ζ within 1/8 of ξ, ζ.
Put µ = µ_n. For N ≥ n let v = P_N ξ, w = P_N ζ, δ_N = ‖ξ − v‖ + ‖ζ − w‖ → 0. [Fibers, Splitting]
*Limit.* With q = z²p_A, Â = q(T̂_N), and (1), (4) give ‖q(T) − Â‖ ≤ 4L_N τ_{N+1} ≤ γ_{N+1}. As ‖Â‖ ≤ 1,
by (2) Re⟨q(T)ξ, ζ⟩ ≥ µ/2 − ρ_N − γ_{N+1} − δ_N ≥ µ/4 − δ_N > 0 for large N, a contradiction."

Lean.  The argument is written for any complete inner product space, the type variable `H` of this file, with
compatible isometries `J n : K_n → H` of dense union, and `H` is then taken to be `ℓ²(ℕ, ℂ) = lp (fun _ : ℕ => ℂ) 2`:
`exists_embed` gives isometries `J n : K_n → ℓ²` with `J (n+1) ∘ V n = J n` and dense union (built from nested
orthonormal bases), so the `K_m` sit inside `ℓ²` directly and the paper's passage through the completion of
⋃ K_m and a unitary equivalence is not needed; `P_m = J_m J_m*` (`proj`, `norm_sub_proj_le`,
`proj_tendsto`).  `exists_limit_op` gives `T` with `‖T‖ ≤ 1` and `‖T(J_n b) − J_n(T_n b)‖ ≤ 2τ_{n+1}‖b‖`
— this is the paper's (4), `‖T − T̂_n‖ ≤ 2τ_{n+1}`, restricted to `K_n`, which is all the proof uses; the
operators `Â` on `ℓ²` are not constructed (**form deviation**, see DEVIATIONS.md: instead of
`‖q(T) − Â‖ ≤ 4 L_N τ_{N+1}` the proof uses `‖q(T)(J_N v) − J_N(q(T_N) v)‖ ≤ 2(Σ i|q_i|)τ_{N+1}‖v‖ ≤ 4L_Nτ_{N+1}‖v‖`,
`aeval_inter`, and `‖q(T)‖ ≤ ‖q(T_N)‖ + 4L_Nτ_{N+1}`, `aeval_norm`).  `Tower.limit_step` is the displayed
inequality in contrapositive form — from `⟨q(T)ξ, ζ⟩ = 0` for all `q` it concludes
`µ/4 ≤ 2δ_N`, i.e. `µ/2 − ρ_N − γ_{N+1} − 2δ_N ≤ 0`, with `2δ_N` where the paper has `δ_N` (the paper uses
`‖Â‖ ≤ 1`; here `‖q(T)‖ ≤ 2` is used instead, since `Â` is not built) — and `Tower.no_invariant_subspace`
is the Theorem for any tower (`δ_N → 0` gives the contradiction either way).


### `ℓ2`

 The Hilbert space `ℓ²(ℕ, ℂ)`. 

 ### Embedding the spaces `K_n` into `ℓ²` 

### `IsEmbed`

 `J n` embeds the spaces `K n` compatibly into a complete inner product space `H` (a type variable; `ℓ²` in
`exists_embed` and in `Minimal.Main`), with dense union: the Lean form of the paper's "regard K_0 ⊂ K_1 ⊂ ⋯ as
subspaces of ℓ²", whose union is dense. 

### `embed_extend`

 An orthonormal basis of `E`, pushed through an isometry `V : E → F`, extends to an
orthonormal basis of `F`. 

### `embed_e`

 The standard unit vectors of `ℓ²`. 

### `embed_iso`

 The isometry sending the `i`-th vector of an orthonormal basis to the `i`-th unit vector. 

### `exists_embed`

 Paper, §4: "The completion of ⋃ K_m is separable and infinite-dimensional; so it is unitarily equivalent to ℓ².
We fix such an equivalence and regard K_0 ⊂ K_1 ⊂ ⋯ as subspaces of ℓ²."  Here, directly: compatible isometries
`J n : K_n → ℓ²` with dense union, for any sequence of finite-dimensional spaces with isometries
`V n : K_n → K_{n+1}` of increasing dimension. 

 ### The projections `P_m = J_m J_m*` 

### `adj`

 `J*` for an isometry `J`. 

### `proj`

 Paper: `P_m`, the orthogonal projection onto `K_m ⊂ ℓ²`; here `J J*` for an isometry `J : E → H`. 

### `inner_sub_proj`

 `x − P x` is orthogonal to the range of `J`. 

### `norm_sub_proj_le`

 Best approximation: `‖x − P x‖ ≤ ‖x − J u‖` for every `u`. 

 ### The limit operator 

### `exists_up'`

 A vector of level `n` seen at a higher level `m`, with the accumulated defect
`Σ_{n<j≤m} τ_j ≤ 2τ_{n+1} − 2τ_{m+1}`. 

### `exists_compress`

 The operator `J_n T_n J_n*` on `H`, i.e. `T_n` extended by zero (the paper's `T̂_n` instead acts as
`T_n ⊗ 1 ⊗ ⋯ ⊗ 1` on each `K_m`, `m > n`; see the module docstring and DEVIATIONS.md, F1). 

### `exists_limit_op`

 Paper, §4 and (4): "T = lim T̂_n exists in norm and ‖T‖ ≤ 1, ‖T − T̂_n‖ ≤ 2τ_{n+1}" — here as the strong limit
of the compressions `J_m T_m J_m*`, with `‖T‖ ≤ 1` and `‖T(J_n b) − J_n(T_n b)‖ ≤ 2τ_{n+1}‖b‖`. 

### `IsLimit`

 What the Limit step uses about `T`: `‖q(T) − q(T̂_N)‖ ≤ (Σ i|q_i|)‖T − T̂_N‖ ≤ 2(Σ i|q_i|)τ_{N+1}`
(from (1) and (4)) restricted to `K_N` (`aeval_inter`), and the norm bound `‖q(T)‖ ≤ ‖q(T_N)‖ + 2(Σ i|q_i|)τ_{N+1}`
(`aeval_norm`). 

 ### The Limit step and the Theorem 

### `adj_J_up`

 `P_N a = a` for `a ∈ K_n ⊂ K_N`: `J_N* (J_n a) = a` seen in `K_N`. 

### `proj_tendsto`

 Paper: "δ_N → 0": `‖x − P_N x‖ → 0`. 

### `limit_step`

 **Limit step** (paper), at base level `b` (the paper's `n − 1`) and height `k` (`N = b + 1 + k`): if
`⟨q(T)ξ, ζ⟩ = 0` for all `q`, `‖ξ‖ = ‖ζ‖ = 1`, and `P_b ξ, P_b ζ` are within `1/8` of `ξ, ζ`, then
`µ_{b+1}/4 ≤ 2 δ_N` where `δ_N = ‖ξ − P_Nξ‖ + ‖ζ − P_Nζ‖`.  In the proof, `a = P_bξ`, `b = P_bζ` are
`adj (J b) ξ`, `adj (J b) ζ` seen in `K_b`, and `v = P_Nξ`, `w = P_Nζ` are `adj (J N) ξ`, `adj (J N) ζ` in `K_N`. 

### `no_invariant_subspace`

 **The Theorem, for any tower**: the limit operator `T` on `H` has no closed invariant subspace
other than `{0}` and `H` (with `H = ℓ²` this is Theorem 1.1, `Minimal.Main`). 
