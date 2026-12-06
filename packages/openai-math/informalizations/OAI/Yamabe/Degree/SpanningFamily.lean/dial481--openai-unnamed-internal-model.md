---
{
  "module": "OAI/Yamabe/Degree/SpanningFamily.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SpanningFamily.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SpanningFamily.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Equivariant equation deformations

We construct perturbations even independently of an auxiliary parameter.
The equations need not vanish on the given compact set: it is enough to
have free points upstairs and good pairs.

Consider *all* finite-dimensional perturbations. This family is directed
by joining perturbations. At a single point of interest they can yield any
target-space vector by the bump lemma. The cokernel to be covered is finite
dimensional since the derivative is a row block of a Fredholm operator.
Thus a single finite-dimensional perturbation spans there, hence also near
that point by openness of surjectivity. Finally use compactness and transfer
across gauge orbits.


### `Frame`

 Bundle a finite-dimensional equivariant perturbation. 

### `supplement`

 A directed family of supplemental columns covering the range space
must span the finite-dimensional deficiency at finite stage. 
