---
{
  "module": "Statement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# A bounded operator on ℓ² without non-trivial closed invariant subspaces

Definitions and statements, using Mathlib only. The proofs are in Solution.lean.


### `L2`

 The Hilbert space of square-summable complex sequences. 

### `OnL2`

 Theorem 1.1 of the paper: on `ℓ²(ℕ, ℂ)` there is a bounded operator whose only closed invariant subspaces
are `⊥` and `⊤`. 

### `ISP`

 The invariant subspace problem as usually posed: every bounded operator on every separable
infinite-dimensional complex Hilbert space has a closed invariant subspace other than `{0}` and the
whole space. 

### `HilbertSpaceForm`

 Existential form: some separable infinite-dimensional complex Hilbert space carries such an operator. 
