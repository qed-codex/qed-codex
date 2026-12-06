---
{
  "module": "OAI/Yamabe/TorusCap/CigarArea.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CigarArea.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CigarArea.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Bochner argument for cigar

Use the flux sign and the curvature correction to force a solution to
be parallel and to vanish in a subspace, propagating the latter off the
curved locus by parallelism of the corresponding projection.

Here we formulate an abstract criterion in terms of the required
positivity and commutation properties, including a version for a sum
of two Dirac blocks.


### `vanish_prod`

 Two-block criterion: on the first block, curvature correction is
`kappa` times a parallel orthogonal projection; on the matter block it
is scalar, half of `kappa`. 


# Curvature correction on the two blocks

On the anti-self-dual block it is the Gauss curvature times an orthogonal
projection (one for each chirality), and on the matter block it
is half the Gauss curvature times the identity.

We also record the algebraic part of parallelism of the projections:
they commute with the connection coefficients in this frame.



# Vanishing of the meridian-cost components

Apply the same product criterion with the Dirac representation (`cc`)
and with its flipped version for the adjoint (`dd`).

