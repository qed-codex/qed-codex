---
{
  "module": "OAI/Yamabe/Uhlenbeck/AugmentedDefs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/AugmentedDefs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/AugmentedDefs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The augmented monopole equation couples the spinor and gauge connection to a field in an
associated bundle. The additional field satisfies a covariant Laplace equation with a smooth
right-hand side.


### `source`

 Input representation of the extra terms. 

### `target`

 Representation for the extra terms, equivalently for the residual. 

### `RegularBackgroundOn`

 Smoothness, equivariance and validity on a subset.
Bundle goodness and openness are separate. 

### `RegularBackground`

 Global validity. 

### `res`

 Left minus right side of the augmented system. 

### `Solves`

 A solution on an open set. Assume separately equation validity,
openness, compatibility of rotation bundles. 

### `slice`

 Restrict a family of equations to a parameter value. 

### `plain`

 A non-augmented equation as an augmented equation, with trivial
representation on the extra field. 

### `pull`

 Pull an equation along a base map. 

### `frame`

 Transport to a different rotation bundle, along a bundle isomorphism. 
