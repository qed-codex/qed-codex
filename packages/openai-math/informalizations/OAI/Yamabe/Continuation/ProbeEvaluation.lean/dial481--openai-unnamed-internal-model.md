---
{
  "module": "OAI/Yamabe/Continuation/ProbeEvaluation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeEvaluation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ProbeEvaluation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Proofs: evaluation properties of resolvent probes

* Pointwise bound: independent of the configuration, by induction and maximum principle.
* For smooth parameter dependence of iterated probe fields we again induct on probes. If the
  configuration varies in Sobolev order m+1 then the self-dual curvature varies in
  order m; applying the resolvent gains two derivatives. `MixedSection` expresses the
  smooth dependence on parameters into these Sobolev spaces.
* Consequently at a single configuration of order m+1 the probes are of order m+2
  and satisfy the resolvent PDE. This is for any m high; in particular for smooth
  configurations the probes are smooth. Uniqueness here is simply `IteratedProbe.eval_unique`
  (build a finite tail-closed family and apply PDE uniqueness one probe at a time).
* A source uses finitely many probes and the spinor itself, still giving order m+1.
* Finally covariance under gauge follows from that of curvature and the resolvent.

Even under the weaker assumption of a C¹ configuration (rather than Sobolev),
we show covariance, pointwise bound and uniqueness. These statements do not
require existence of classical solutions to all the resolvent equations.


 ## Bounds and uniqueness 

### `IteratedProbe.bdd_eval`

 Each auxiliary field is uniformly bounded over all configurations, bundles, and
equation data. 

### `IteratedProbe.eval_unique`

 Characterization by a simultaneous finite system. 

 ## Smoothness in families 

 ## Single configurations and equation 

 ## Equivariance 
