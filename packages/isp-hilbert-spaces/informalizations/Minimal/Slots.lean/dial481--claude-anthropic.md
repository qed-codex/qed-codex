---
{
  "module": "Minimal/Slots.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Notation on `K^D`  (paper, §2, last paragraph)

Paper, §2 (condensed): "On K^D write v = (v_0, …, v_{D−1}), [b]_j for b in slot j, V⁻v = √2 v_0, V⁺v = √2 v_{D−1},
and E₋, E₊ for the projections onto the first and last slot."

Lean: `Pw d K` is the Hilbert sum of `D = d + 1` copies of `K` (`PiLp 2`), slots indexed by
`Fin (d + 1)`, slot `0` first and `Fin.last d` last.  `prj j` is `v ↦ v_j`, `sing j` is `b ↦ [b]_j`,
`coord A` is the block-diagonal operator `(A_j)_j`, `lift d A = A ⊗ 1`, `shift` is `[b]_j ↦ [b]_{j+1}`,
`Vminus = √2 • prj 0`, `Vplus = √2 • prj (Fin.last d)`, `Eminus`/`Eplus` the slot projections as
operators on `Pw d K`, `Vmap b = ([b]_0 + [b]_{D−1})/√2` (the embedding `K ⊂ K^D` of the
Construction), and `sepOp d Ap Am = Am ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ Ap` (the operator `A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊` of
Lemma 3.2(c); mind the argument order: plus first).


### `Pw`

 The Hilbert sum of `d + 1` copies of `K`: the paper's `K^D` with `D = d + 1`. 

### `prj`

 `v ↦ v_j`. 

### `mkPi`

 An operator into `Pw d K` from its coordinates. 

### `sing`

 `b ↦ [b]_j`: `b` in slot `j`. 

### `coord`

 The block-diagonal operator `(coord A v)_j = A_j v_j`. 

### `lift`

 `A ⊗ 1`: `A` in every slot. 

### `shift`

 The slot shift `(shift v)_0 = 0`, `(shift v)_{j+1} = v_j` (so `[b]_j ↦ [b]_{j+1}`,
`[b]_{D-1} ↦ 0`). 

### `isq2`

 The scalar `1/√2` as a complex number. 

### `sq2`

 The scalar `√2` as a complex number. 

### `Vminus`

 Paper: `V⁻ v = √2 v_0`. 

### `Vplus`

 Paper: `V⁺ v = √2 v_{D−1}`. 

### `Eminus`

 Paper: `E₋`, the projection onto the first slot. 

### `Eplus`

 Paper: `E₊`, the projection onto the last slot. 

### `Vmap`

 The Construction's embedding `b ↦ ([b]_0 + [b]_{D−1})/√2`. 

### `sepOp`

 `Am ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ Ap`: `Ap` in the last slot, `Am` in slot `0`, zero elsewhere. 

 ### Norms and inner products on `Pw d K` 

### `norm_Vmap`

 The embedding `b ↦ ([b]_0 + [b]_{D−1})/√2` is an isometry (`D ≥ 2`). 

### `Vminus_Vmap`

 Paper (3), first part: `V⁻ b = b` for `b` in the image of the embedding. 

### `Vplus_Vmap`

 Paper (3), first part: `V⁺ b = b` for `b` in the image of the embedding. 

### `pyth_V`

 Paper (3), second part: `½ (‖V⁻ v‖² + ‖V⁺ v‖²) ≤ ‖v‖²`. 

### `inner_sepOp_V`

 `⟪w, (A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊) v⟫ = ½ ⟪V⁺ w, A₊ V⁺ v⟫ + ½ ⟪V⁻ w, A₋ V⁻ v⟫`: the operator
`A₋ ⊕ 0 ⊕ ⋯ ⊕ 0 ⊕ A₊` is `½ ((V⁻)* A₋ V⁻ + (V⁺)* A₊ V⁺)`, stated through inner products. 
