---
{
  "module": "OAI/Yamabe/Manifolds/ParameterDomains.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ParameterDomains.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ParameterDomains.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Further utilities: parameter domains


### `ParamTarget`

 Good target for parameters. Equivalently, each `emb x` is continuous on a
neighborhood of its center (the bare `Space` only requires continuity at it).

Towards such a target, continuous maps from `Param P` are automatically smooth.
For instance, `Param P → X` smoothness follows just from continuity, so
smoothness results for families on `X` can be applied to continuous paths in it. 

### `ParamSource`

 Parameter-like source (also for products of parameters).
Towards a `ParamTarget`, continuous maps are automatically smooth. 

### `paramTarget_of_reg`

 A regular manifold is a good target for parameters. Thus, for instance,
a smooth family on the manifold gives a continuous family along any path.
Applies even in infinite dimension or with corners. 
