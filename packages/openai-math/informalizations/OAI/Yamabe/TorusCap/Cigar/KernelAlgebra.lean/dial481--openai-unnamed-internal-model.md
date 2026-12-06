---
{
  "module": "OAI/Yamabe/TorusCap/Cigar/KernelAlgebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelAlgebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelAlgebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Abstract lemmas for the cut problem

Most importantly, `mass_bridge`: given suitable spectral index criteria on both sides
(primal and adjoint operators), and vanishing lemmas of Stokes/Bochner type, deduce
bijectivity on the right-hand side by adding an off-diagonal mass on the left-hand side.
Everything is phrased entirely on the same high Sobolev levels; this avoids questions of
weak adjoint boundary regularity. Also some transport lemmas.


### `ProjectionIdentities`

 Complementary projections. 

### `solve`

 Massive trick: add off-diagonal compact terms and use an injectivity hypothesis. 

### `bvp`

 Pair boundary-value problem with coupled test row. 

### `Criterion`

 Fredholmness/index comparison for any boundary test with Fredholm incoming part. 

### `Polar`

 Full spectral polarisation, including soft choice. `bh` is the tangential principal
part after order normalisation. 

### `criterion_of_transmission`

 Use a transmission index theorem in different boundary coordinates. 

### `mass_bridge`

 The right primal problem is bijective.

* Subscripts ₁ (left; exterior), ₂ (right; cigar).
* D primal, A adjoint.
* Compact operators U, V: left Sobolev inclusions.
* P, Q: complementary projections on the full trace space T. P selects primal incoming
  on right; Q on left. For adjoint this is reversed.
* row: right primal boundary condition, pins incoming data as witnessed by `i`.
* `green`: left vanishing for massive problem with complementary spectral conditions.
* `primal`, `adj`: right kernel vanishings.


### `IntertwinesOperatorAndTrace`

 Intertwining from induced problem on fields to Dirac problem. 

### `fredholm_incoming`

 Pass the Fredholm property of a tangential test from a parametrization of incoming
tangential data to precomposition by full spectral projections. Incoming tangential data
must lift, and span everything up to compacts. 
