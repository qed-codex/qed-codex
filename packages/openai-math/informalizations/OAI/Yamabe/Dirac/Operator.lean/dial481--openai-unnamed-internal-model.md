---
{
  "module": "OAI/Yamabe/Dirac/Operator.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Operator.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Operator.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Chiral Dirac operator

This file defines the unbundled Dirac operator and its symbol. We only
need:

* manifold model X with solder θ;
* principal bundle P, structure group K, representation on the source;
* connection A on P;
* symbol σ.

Thus liberal applications are possible (e.g., solder or connection only
defined on some set; nonsquare σ; no metric on spinors; connection not
inducing LC).

Also abbreviations with a `CR` or `CliffordAction`.


### `operatorWithin`

 Dirac operator, as a raw section, within s.

In an orthonormal basis of the solder fiber E, with eᵢ the corresponding
tangent vectors (`(θ x).inverse (b i)`):
`∑ i, σ (b i) (∇ᵨ v x eᵢ)`. 

### `principalSymbol`

 Dirac principal symbol: takes a covector to a map S → T. 
