---
{
  "module": "OAI/Yamabe/Manifolds/LaplacianEuclideanIntegral.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianEuclideanIntegral.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianEuclideanIntegral.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A divergence theorem and a divergence formula on measurable sets

If a locally Lipschitz vector field has compact support on a measurable
set with uniqueness of derivatives and vanishes at boundary
points, its integral of divergence vanishes.
Instead of arguing that the boundary has measure zero (which may fail),
we prove the zero extension Lipschitz and apply Rademacher.

We also relate ordinary divergence and covariant divergence in coordinates,
using only metric compatibility, zero torsion and the density scaling law.


### `lipschitzWith_of_support`

 Propagating a Lipschitz bound off support. 

### `setIntegral_trace_eq_zero`

 Divergence integrates to zero for a compactly supported vector field on `s`
that vanishes outside the interior. The boundary need not be smooth. 

 ## Algebra of density-weighted divergence 

### `divergence_density`

 In a chart, the density times the covariant divergence of a vector field
is the ordinary divergence of the density times the vector field.

Here `A` is the Christoffel symbol applied to `Y x`; `hb` uses metric
compatibility, and `hN` uses zero torsion. 
