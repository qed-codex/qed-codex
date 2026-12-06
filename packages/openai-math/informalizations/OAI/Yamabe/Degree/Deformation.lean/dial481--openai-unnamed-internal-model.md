---
{
  "module": "OAI/Yamabe/Degree/Deformation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/Deformation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/Deformation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Deformation of isolated clusters

Consider an equivariant Fredholm equation on an affine configuration space
with gauge action by a Lie group. Under the regularity conditions of our degree theory,
an isolated compact isolated solution set of zeros in the free quotient
persists as a cluster under perturbation. This is important to set up
the count: one need not prove global compactness of the perturbed problem.
No transversality of solutions or nonvanishing of degree is assumed (the cluster
may become empty!).

Orientations persist too, by determinant-line transport. Thus a
`OrientedEquation` isolated solution set extends to a neighborhood of the parameter in the perturbed family.
Furthermore one can do this starting with a compact parameter set (e.g., perturb
a path of equations).


### `OrientedEquation.deform`

 Persistence and compactness for an isolated cluster and an equation deformation. 

### `exists_deform_prod`

 Persistence in families, e.g. along a path. 

### `IsolatedLocus.deform`

 Without orientations or index. 

### `OrientedFamilyAt.eventually`

 Given isolated clusters at all nearby parameters, and equivariance throughout,
the rest of the family property is open. 

### `OrientedFamilyAt.reorientAt`

 Reorientation for two families that agree at a parameter. 
