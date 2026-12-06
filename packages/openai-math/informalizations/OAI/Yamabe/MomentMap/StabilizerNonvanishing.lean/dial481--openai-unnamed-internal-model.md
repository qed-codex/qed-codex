---
{
  "module": "OAI/Yamabe/MomentMap/StabilizerNonvanishing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerNonvanishing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerNonvanishing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Global nonvanishing and properness of the companion moment

We prove that the companion moment vanishes only at the origin
by maximizing the dimension of the diagonal infinitesimal stabilizer among
hypothetical nonzero zeros. Rank-nullity gives an additional Hermitian
stabilizer. Diagonalizing its nonzero off-diagonal components successively
preserves the old diagonal stabilizer and produces a strictly larger one.

This argument yields the constant in the companion paper’s curvature gap
estimate. The classification of the three calibrated orbits is a separate question.


### `enlarge`

 Diagonalize the off-diagonal components in the finite set s. 

### `nonvanishing`

 The companion moment has no nonzero common zero. 

### `coercivity`

 An attained positive constant controls the full norm of every spinor. 
