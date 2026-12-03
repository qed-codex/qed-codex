---
{
  "module": "Minimal/Lemma2.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Lemma 3.2 (step) of the paper, assembled

Paper: "**Lemma 3.2 (step).** Let (K, t) be a block of dimension d, L = L(t), τ > 0, ‖t‖ + τ ≤ 1. There are D ≥ 3,
a block (K^D, S) and µ > 0 with:
(a) ‖S − t ⊗ 1‖ ≤ τ, hence ‖S‖ ≤ 1.
(b) *Reach.* If ‖v‖, ‖w‖ ≤ 2 and ‖V⁻v‖, ‖V⁺w‖ ≥ ½, some A ∈ I₁(S) has Re⟨Av, w⟩ ≥ µ.
(c) *Split.* For A± ∈ I₁(t) some G ∈ I₁(S) has ‖G − A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊‖ ≤ 24Lτ."

Lean: `lemma2`.  `K^D` is `Pw d K` with `D = d + 1` (so "D ≥ 3" is `2 ≤ d`), `t ⊗ 1` is `lift d t`,
`L(t)` is `Lconst t`, `Re⟨Av, w⟩` is `(⟪w, A v⟫_ℂ).re`, `A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊` is `sepOp d A₊ A₋`.
Here the block `(K, t)` has dimension `q`; the conclusion records the size `Q = q·D` of the block `(K^D, S)`,
which the Construction needs to iterate.  `τ ≤ 1`, needed where Lemma 3.1
(`τ ∈ (0, 1]`) and the estimates of (c) are invoked, follows from `‖t‖ + τ ≤ 1`.


### `lemma2`

 **Lemma 3.2 (step)** of the paper. 
