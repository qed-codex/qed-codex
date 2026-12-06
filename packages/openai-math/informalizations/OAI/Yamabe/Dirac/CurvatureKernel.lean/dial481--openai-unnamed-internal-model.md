---
{
  "module": "OAI/Yamabe/Dirac/CurvatureKernel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/CurvatureKernel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/CurvatureKernel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bochner argument (without boundary hypothesis)

Use the scalar Laplacian, in sign convention div grad, on squared length.
If the manifold has boundary we need the integral over the manifold of
this Laplacian to be nonpositive; on the cigar this hypothesis will stem
from the boundary conditions.

