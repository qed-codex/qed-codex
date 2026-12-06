---
{
  "module": "OAI/Yamabe/Degree/TransversePaths.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/TransversePaths.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/TransversePaths.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Transverse paths

We now put together equivariant perturbations, sliced Sard,
and persistence of isolated solution sets and orientations.

`LocallySmoothFamily` describes a smooth family germ suitable for building links.
We use it first locally to produce a path to a transverse representative.
Next we deform an arbitrary path fibrewise, using an additive
perturbation spanning the cokernels uniformly in time, rescaled at the
ends to keep them fixed. When both ends are transverse, a sufficiently
small generic parameter makes the path transverse (jointly in time and
space).


### `LocallySmoothFamily`

 Smooth family germ for building paths. 

### `LocallySmoothFamily.near`

 Readiness at a parameter extends to nearby parameters. For joint
smoothness on a moving cluster, first argue on quotient neighborhoods
and then transfer to all representatives. 

### `along`

 If a smooth pullback of the equation is transverse, so is the equation itself. 

### `Joint`

 Transversality in each time slice when parameter directions are included. 

### `slow`

 Slow the deformation to preserve the endpoints. 

### `deform_path`

 Additive perturbation spanning uniformly in time, then persistence. 
