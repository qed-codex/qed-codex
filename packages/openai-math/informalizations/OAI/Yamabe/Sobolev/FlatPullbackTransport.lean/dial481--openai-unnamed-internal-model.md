---
{
  "module": "OAI/Yamabe/Sobolev/FlatPullbackTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/FlatPullbackTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/FlatPullbackTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pullback preparatory estimates

An elementary local L² change of variables bound, proved by averaging
along a transverse slice and changing variables there.

Specifically, at a submersion point choose a linear right inverse L of
the derivative. Then for nearby x, t ↦ f(x + Lt) on a fixed small ball D
about zero in the *target* is injective with derivative close to the
identity. The Jacobian theorem bounds the corresponding integral of
v(f(x + Lt)) over D for any nonnegative v. Fubini and translation
invariance turn that slice estimate into the required estimate on the
source neighborhood. See `slice`, `average`, and `PullTransport.transport`.
Although we only need fixed pullbacks we give a version uniform in
additional parameters, since the proof is essentially identical.


### `slice`

 A same-dimensional parametrization close to the identity distorts
volume on the torus by at most a factor two. 

### `transport`

 Near a regular point of a continuous family of submersions, pullback
is locally bounded on L². More generally any continuous nonnegative
integrand obeys the corresponding integral bound. 

 Continuity of pullback in L² given a measure distortion bound. 

### `exists_pull_l2`

 An abstract L² pullback extension lemma.
The Banach representation of continuous functions on X has norm dominated
by L²; the representation on Y is dense and dominates L². Given a local
measure distortion bound, obtain a continuous linear map realizing pullback
times cutoff on those representatives. 

 Smooth cutoffs on tori. 

### `exists_localCut`

 A smooth cutoff on a torus supported in an arbitrary neighborhood. 

### `exists_extend_periodic`

 A finite-order germ has a periodic extension of the same order. 
