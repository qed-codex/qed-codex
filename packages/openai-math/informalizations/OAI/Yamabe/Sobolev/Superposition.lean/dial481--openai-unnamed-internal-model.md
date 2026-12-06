---
{
  "module": "OAI/Yamabe/Sobolev/Superposition.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Superposition.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Superposition.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local superposition in high regularity

The key nonlinear operation for the Mix calculus. Given a pointwise germ fit
by a C^{k+m} formula, we produce a corresponding operator on H^m maps with
C^k regularity (`superpose_local`). We use only the high regularity case
m > d/2 + 1. The formula may depend on parameters, in the Manifolds sense.

In the proof we extend the formula in the finite-dimensional input by
pre-composing with a smooth cut-off. The task is then to show C^k of the
superposition operator (on this extended domain). We first land in H^0 via
the continuous functions, then induct through the Sobolev orders, using
that multiplying an H^j section by an H^{m-1} section preserves H^j for
0 ≤ j ≤ m-1.


### `coef_derivative`

 One Fourier step: if the derivative of the nonlinearity is represented in order `s`,
    we can represent the spatial derivative of the output in order `s`. 

### `superpose_local`

 A pointwise superposition lemma.

If `ψ` has a C^{k+m} fit at `(p,e)`, then it lifts to an operator on `H^m`
maps having C^k fits at `(p,u)` for all `u`. The lift realizes pointwise
composition near `(p,e)` for **all** maps, where their values lie in the
appropriate germ. 
