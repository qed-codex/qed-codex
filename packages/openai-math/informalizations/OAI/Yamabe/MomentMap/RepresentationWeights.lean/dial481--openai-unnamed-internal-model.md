---
{
  "module": "OAI/Yamabe/MomentMap/RepresentationWeights.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/RepresentationWeights.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/RepresentationWeights.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Counting the weights fixed by a diagonal subalgebra

This is an alternative route to nonvanishing of the companion moment.
The count uses only the weights of the matter representation and applies
to any real diagonal subspace.

If `t` is a maximal diagonal stabilizer of a nonzero zero of the moment,
the complexified centralizer tangent and the radial vector should form an
isotropic space of dimension `4 + 2N - dim(t) + 1`. Here `N` counts the
simple factors with identically zero diagonal coordinate on `t`. The weight
count below gives a strictly smaller bound on the possible isotropic dimension.


### `diagValue`

 Diagonal eigenvalues on the full complex coefficient representation. 

### `tri`

 One weight from each quaternionic pair, grouped by the C or D sign. 

### `keep`

 Coordinates needed to reconstruct every diagonal in t. 

### `fixed_weight_bound`

 Half the fixed-space dimension is at most the centralizer dimension
minus the diagonal stabilizer dimension. 
