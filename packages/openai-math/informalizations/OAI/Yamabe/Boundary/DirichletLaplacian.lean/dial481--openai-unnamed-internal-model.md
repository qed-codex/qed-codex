---
{
  "module": "OAI/Yamabe/Boundary/DirichletLaplacian.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/DirichletLaplacian.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/DirichletLaplacian.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Dirichlet connection Laplacian


 ## Separating the two sides 

 ## Positivity for Dirac Laplacians 

### `positive`

 Dirichlet Laplacian kernel lies in the kernel of the Dirac operator. 

 ## Applying this to gauge derivative 

### `parallel`

 The Dirac operator here is the negative gradient. If it vanishes, we have
a parallel section. 

 ## Pair and conclusion 


# Invertibility of gauge Laplacian with Dirichlet conditions

On either piece of a torus gluing geometry,
compose the gauge orbit derivative at a smooth reference connection
with the corresponding gauge-fixing row.
This is a connection Laplacian, and is bijective with Dirichlet conditions
by the BVP theorem (index zero on the pair of pieces) and positivity.

