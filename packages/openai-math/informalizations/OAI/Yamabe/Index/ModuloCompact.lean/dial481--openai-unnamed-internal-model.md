---
{
  "module": "OAI/Yamabe/Index/ModuloCompact.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/ModuloCompact.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/ModuloCompact.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Compact difference as a congruence on real continuous linear maps. Namespace `Yamabe.Index.CompactDifference`,
notation `≈ₖ` scoped to `Yamabe.Index`.

This small API is convenient for diagram chases modulo compact operators,
e.g. carrying information on principal symbols into the Fredholm calculations.
The definition deliberately unfolds to `IsCompactOperator` at the CLM difference.
Use `change` at API boundaries to avoid coercion-inference problems.

```
open Yamabe.Index
-- given hA : A ≈ₖ A', hB : B ≈ₖ B'
calc
  _ = A ∘L B ∘L C := ...
  _ ≈ₖ A' ∘L B' ∘L C := hA.comp (hB.pre _)
  _ = _ := ...
```

