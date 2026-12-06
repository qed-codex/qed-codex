---
{
  "module": "OAI/Yamabe/Gauge/TransportBootstrap.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TransportBootstrap.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TransportBootstrap.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A bootstrap criterion for transport equations

Matrix unknowns `u` are sections of a vector bundle, depending on parameters `p`.
In each fixed local frame, assume an equation

    D u = C(p) u

holds throughout a neighborhood, for all solutions. Here `C` is affine in
parameters and a smooth family with Sobolev spatial regularity of order `m`.

* `Bootstrap.regular` batches many bootstrap steps: starting with a solution of
  class C¹⁶, it has Sobolev regularity `m+1`.
* `Bootstrap.estimate` assumes solutions are pointwise bounded uniformly over
  parameters. It gives control in Sobolev `m+1` via the abstract Estimate
  criterion in the imported file.

For both we use a scaling trick: the data `(r, r•p, a•u)`, with the last entry
of Sobolev order m, determines `r•a•u` continuously in order m+1. Moreover this
continuous lift works on the closure of this set. This follows by mixed regularity calculus:
family `r•a•u` has a formula for its spatial derivative in terms of these data
which also holds for limits; now use the local criterion for Sobolev regularity
in terms of that of the derivative.


### `Bootstrap.of_pots`

 Construct the bootstrap datum from a transport equation in local frames. 
