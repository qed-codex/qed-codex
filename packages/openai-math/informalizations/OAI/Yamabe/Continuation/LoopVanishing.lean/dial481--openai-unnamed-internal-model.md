---
{
  "module": "OAI/Yamabe/Continuation/LoopVanishing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LoopVanishing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LoopVanishing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Connected-kernel factorization


### `slc`

 Strong local contractibility ascends through a local homeomorphism. 

### `charts`

 If the kernel shrinks to an open subgroup, local sections for the composite
give local charts for the smaller quotient. 

### `factor`

 Connected-kernel factorization by quotienting by the identity component
of the kernel. 


# Vanishing for a loop component, via covering groups

For the application to the based gauge group, the third iterated loop space
of an S³-factor is required, specifically its trivial component. We know
vanishing above degree one on the *second* loop space. This module passes
to an acyclic covering group, so that the acyclic-kernel theorem suffices
for the third loop space as well. No computation of the component group
of the third loop space is needed.

Key shortcut: a covering homomorphism of path-connected topological groups
induces **surjective** cohomology pullback (Alexander–Spanier with rational
coefficients; metrizable base). We first make a cocycle upstairs invariant
at cochain level, then descend. Invariance is arranged by transfinite
induction on deck transformations, using equivariant chain homotopies
provided by translation paths.


### `acyclic_ker₀`

 If the base has Alexander–Spanier rational cohomology vanishing in degrees ≥ 2, then
the identity loop component (modeled by the kernel component) is acyclic. 
