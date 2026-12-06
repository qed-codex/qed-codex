---
{
  "module": "OAI/Yamabe/TorusCap/Spectrum/BlockDecomposition.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Spectrum/BlockDecomposition.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Spectrum/BlockDecomposition.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Spectral decomposition from finite blocks

We avoid packet constructions, e.g. picking a half-lattice for Hartley
pairs: instead we have multipliers realizing arbitrary spectral projections
on blocks, and singleton projections already suffice to prove global density
of the eigenvectors' span.


### `Decomposition`

 `E`: trace space; `b`: mode block evaluation; `A`: block family of
a possibly unbounded operator; `pi`: spectral projections by multiplier. 
