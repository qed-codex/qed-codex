---
{
  "module": "OAI/Yamabe/Monopole/GlobalPotentialEstimate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/GlobalPotentialEstimate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/GlobalPotentialEstimate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Globalization of the potential estimate

At each graded representative we prove growth on short normals, using
the Hessian theorem. The zero-penalty estimate uses the classification
theorem. This gives global growth toward the union of orbits after
choosing the penalty sufficiently large.

We also choose the loss scale, and package the surface with the parameters.


### `Normal`

 Orthogonal to orbit. 

### `near_orbit`

 Transfer an eventual predicate on normals (with distance given by the
norm) to a neighborhood of the orbit (using distance to orbit), provided
we can establish it also after gauge action. 

 ## Estimate on the three orbits 

 ## Off orbit: positivity at zero penalty 

 ## Global estimate 

### `exists_penalty`

 Coercivity with a uniform penalty. 

 ## Choosing parameters 

### `Parameters`

 Parameters of the construction. 

### `Parameters.p`

 Penalty coefficient. 

### `Parameters.σ`

 Scale factor for the tolerance. 
