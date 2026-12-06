---
{
  "module": "OAI/Yamabe/Continuation/WangSequence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/WangSequence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/WangSequence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Wang derivation and rational periodicity

For the path fibration over S³ (more generally for acyclic-total-space
clutched bundles), take two restrictions φ, ψ to the overlap, normalized
to agree at one fiber. The difference is of the form
ψ(y) − φ(y) = s φ(Dy) by the product formula at n=2.
The square-zero property and commutativity with s make D a derivation.
Mayer–Vietoris implies that D is injective in positive degrees and has
a slice x of degree 2 (Dx = 1). Consequently one has an Euler formula
x Dy = (|y|/2) y; this gives the periodicity of multiplication by x.

D is only used relationally below.


### `GradedCommutative`

 Degree-two commutativity input. 
