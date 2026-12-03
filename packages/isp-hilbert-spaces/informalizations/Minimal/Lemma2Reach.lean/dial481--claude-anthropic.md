---
{
  "module": "Minimal/Lemma2Reach.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Lemma 3.2(b) of the paper: Reach

Paper, Lemma 3.2(b) and its proof (condensed): "(b) *Reach.* If ‖v‖, ‖w‖ ≤ 2 and ‖V⁻v‖, ‖V⁺w‖ ≥ ½, some A ∈ I₁(S) has Re⟨Av, w⟩ ≥ µ.
*Proof.* S^{d²} = ε^d y^d. As (yv)_0 = −t v_0, vectors in ran S^{d²} have v_0 = 0. As
y[b]_{D−1} = [tb]_{D−1}, the last slot lies in ker S^{d²} = ran S^{Q−d²}. If v_0 ≠ 0 then
ℂ[S]v = ran S^k with k ≤ d² − 1, so S²ℂ[S]v ⊇ ran S^{d²+1} ⊇ ran S^{Q−d²} ∋ [w_{D−1}]_{D−1}, using
Q − d² ≥ d² + d. Thus φ(v, w) = max_{A ∈ I₁(S)} Re⟨Av, w⟩ is positive on the set of pairs in (b);
it is continuous and that set is compact; let µ be the minimum of φ on it."

Lean:
* `qual_reach` — the algebra: if `v_0 ≠ 0` and `w_{D−1} ≠ 0` then some `A ∈ S²ℂ[S]` has
  `⟪w, A v⟫ ≠ 0` (indeed `A v = [w_{D−1}]_{D−1}`), via `IsBlock.reach` with `k = d²`,
  `(y^d v)_0 = 0` and `y^d [b]_{D−1} = 0`.
* `reach_of_qual` — the compactness: on the compact set
  `{(v, w) : ‖v‖ ≤ 2, ‖w‖ ≤ 2, ‖V⁻v‖ ≥ ½, ‖V⁺w‖ ≥ ½}` the open sets
  `U_n = {(v, w) : ∃ A ∈ I₁(S), Re⟪w, A v⟫ > 1/(n+1)}` increase and cover, so one of them covers;
  `µ := 1/(n+1)`.  (This replaces "let µ be the minimum of φ" by the
  equivalent finite-subcover argument; no maximum function φ is defined.)
Inner products: the paper's `Re⟨Av, w⟩` is Mathlib's `(⟪w, A v⟫_ℂ).re`.


### `qual_reach`

 Paper (b), the algebraic half: `v_0 ≠ 0`, `w_{D−1} ≠ 0` ⇒ some `A ∈ S²ℂ[S]` has `⟪w, Av⟫ ≠ 0`. 

### `reach_of_qual`

 Paper (b), the compactness half, for a general finite-dimensional `E` with two maps `Pm, Pp`
(later `V⁻, V⁺`): if `Pm v ≠ 0, Pp w ≠ 0 ⇒ ∃ A ∈ T²ℂ[T], ⟪w, Av⟫ ≠ 0`, then there is `µ > 0` with:
`‖v‖, ‖w‖ ≤ 2`, `‖Pm v‖, ‖Pp w‖ ≥ ½` ⇒ `∃ A ∈ I₁(T), Re⟪w, Av⟫ ≥ µ`. 
