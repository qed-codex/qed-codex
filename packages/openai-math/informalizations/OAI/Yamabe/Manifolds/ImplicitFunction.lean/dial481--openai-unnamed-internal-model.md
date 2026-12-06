---
{
  "module": "OAI/Yamabe/Manifolds/ImplicitFunction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ImplicitFunction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ImplicitFunction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Implicit and inverse function theorems with parameters

* Continuous parameters: `Implicit.implicit_cont`, `Implicit.inverse_cont`.
* Mixed smooth and continuous parameters: `Parametric.implicit`, `Parametric.inverse`.
* Manifolds parameters: `SmoothAt.implicit`, `SmoothAt.inverse`, `SmoothWithin.implicit`, `SmoothWithin.inverse`.
  The `_of_graph` variants show continuous solutions are smooth.


### `implicit_cont`

 Given a continuous family of maps which are differentiable in the second variable,
at a zero where the derivative in the second variable is jointly continuous
and invertible we can locally solve for that variable continuously in the first. 

### `inverse_cont`

 Given a continuous family of maps which are differentiable in the second variable,
at a point where the derivative in the second variable is jointly continuous and
invertible we have a continuous family of local inverses. 

### `hasFDerivAt_graph`

 Derivative formula for a continuous implicit solution. 

### `Parametric.eventually_isInvertible_right`

 Invertibility of the vertical derivative persists on a neighborhood. 

### `Parametric.implicit`

 Implicit function theorem with parameters for `Parametric`. 

### `Parametric.inverse`

 Inverse function theorem with parameters for `Parametric`. 

### `SmoothWithin.implicit`

 Implicit function theorem with parameters within a set. 

### `SmoothWithin.inverse`

 Inverse function theorem with parameters within a set. 
