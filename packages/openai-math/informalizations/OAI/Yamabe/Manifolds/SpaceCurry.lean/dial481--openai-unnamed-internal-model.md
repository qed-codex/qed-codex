---
{
  "module": "OAI/Yamabe/Manifolds/SpaceCurry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceCurry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceCurry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Currying a compact parameter of a smooth family

A family of smooth functions with parameter in a compact Hausdorff space
can be viewed as a smooth function valued in a continuous-function space,
and conversely in finite dimension. This is useful for integrating, solving
integral equations etc. with smooth parameters.

We glue local representatives by continuous partitions of unity on the
parameter space.

