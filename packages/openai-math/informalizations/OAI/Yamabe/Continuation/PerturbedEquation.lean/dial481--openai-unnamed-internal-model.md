---
{
  "module": "OAI/Yamabe/Continuation/PerturbedEquation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PerturbedEquation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PerturbedEquation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compactness interface for stabilized equations

`forced` is the Sobolev monopole residual after stabilization by an arbitrary
finite family of probe sources. `SolvesPerturbedEquation` means it vanishes, viewed as a
condition on the configuration quotient.

On a manifold diffeomorphic to the sphere we use canonical combined bundles
indexed by charge triples `k : Fin 3 → ℤ`. Consider solutions at arbitrary
charge ≤ target charge (−1,−1,−1), with a fixed stabilization and with
parameters (time and source weights) varying.

`Compactification` data lets us topologize these solutions modulo gauge using
the parameters and weak observations. Thus sequences limiting to bubbled
solutions see just the root (strictly smaller charge) and forget all bubbles.
Also includes nonvanishing of the trilinear spinor.


### `forced`

 Sobolev residual after forcing. 

### `SolvesPerturbedEquation`

 Solution modulo gauge. 

### `Orbit`

 Configuration quotient on a canonical bundle. 

### `Compactification`

 Weak observations with separation and compactness properties. 

### `Compactification.charges`

 For solutions with convergent parameters the charges stay bounded. 

### `Compactification.converges`

 Strong convergence within a charge, or a strict charge drop. 
