---
{
  "module": "OAI/Yamabe/Manifolds/FilterLimit/Ascoli.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/Ascoli.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FilterLimit/Ascoli.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth convergence from derivative bounds

In finite dimension, pointwise convergence with locally uniform bounds through
order `n + 1` gives convergence through order `n`.


### `eventually_contDiff_of_bounded`

 Common step for interior and corner: the slices are smoothly parametrized
up to the boundary. 
