---
{
  "module": "OAI/Yamabe/NormedInstances/Basic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/NormedInstances/Basic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/NormedInstances/Basic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Scoped instances for the algebraic structures of normed spaces. 


# Optional instance shortcuts for normed hierarchies

Nested CLM expressions can be painfully slow to elaborate.  Even addition
of two 4x-nested CLMs can fail instance synthesis due to instance argument
diamonds. This module supplies an optional `open scoped Yamabe.NormedInstances`
which gives priority to deriving e.g. topology and addition by projection
from a `NormedAddCommGroup` whenever possible, and module structure from
a real normed space whenever possible. It memoizes these projection paths
with reducible instances, and provides direct shortcuts for real
`ContinuousLinearMap` and `ContinuousAlternatingMap` spaces based on
Mathlib's instances. There is no new mathematical content.

This can drastically accelerate instance synthesis and definitional equality
on nested CLM expressions, but your mileage may vary. As always with instance
priority tweaks:

* unrelated syntheses can slow down or run into diamonds.
* be alert to data instance changes (e.g., in contexts with multiple norms
  simultaneously).
* cross-file diamonds: discourage opening this scope on foundational APIs
  with many clients unless necessary, especially those already using custom
  instance priorities. Local `open scoped Yamabe.NormedInstances in` is an option.

Nothing takes effect without opening the scope.

