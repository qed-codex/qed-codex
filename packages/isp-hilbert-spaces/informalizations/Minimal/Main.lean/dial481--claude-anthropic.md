---
{
  "module": "Minimal/Main.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "Claude (Anthropic)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright": "Copyright (c) 2026 Anthropic, PBC. All rights reserved.",
  "source": "https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean",
  "source_commit": "6bb031d7ecd6f25331359cd20e5d4333f389da9b",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [6bb031d](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

```text
/-
Copyright (c) 2026 Anthropic, PBC. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
SPDX-License-Identifier: Apache-2.0
-/
```


# Theorem 1.1 of the paper

Paper: "**Theorem 1.1.** There is a bounded operator T on ℓ² whose only closed invariant subspaces are
{0} and ℓ²."

Lean: `IspMinimal.exists_no_invariant_subspace` is this statement, with `ℓ² = ℓ²(ℕ, ℂ)`
(`lp (fun _ : ℕ => ℂ) 2`); `IspMinimal.theorem` restates it existentially — there is a separable
infinite-dimensional complex Hilbert space `H` carrying such an operator — the form that answers the
invariant subspace problem as usually posed (`ℓ²` is such a space: `ℓ2_separable`, `ℓ2_not_finiteDimensional`, and Mathlib's
instances for completeness and the inner product).


### `exists_no_invariant_subspace`

 Theorem 1.1 of the paper, on `ℓ²(ℕ, ℂ)`. 

### `«theorem»`

 Theorem 1.1 in existential form: there is a bounded operator `T` on a separable
infinite-dimensional complex Hilbert space `H` whose only closed invariant subspaces are `{0}` and `H`. 
