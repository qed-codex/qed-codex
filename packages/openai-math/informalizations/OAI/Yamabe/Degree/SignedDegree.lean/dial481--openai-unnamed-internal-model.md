---
{
  "module": "OAI/Yamabe/Degree/SignedDegree.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SignedDegree.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SignedDegree.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Construction and properties of Fredholm degree

We use transverse approximation (Trans), conservation of signed counts
along transverse paths (Traversal), and stability of the setup under
small perturbation of families (Deform).


 ## Characterization 

 ## Irrelevance of orientation values away from zeros 

 ## Invariance under continuous deformation

Nearby fibers can actually be linked by a smooth path: interpolate the
equations and apply Deform to persist the other data, using uniqueness
to identify endpoints.


 ## Additivity

Use a jointly transverse perturbation for a union of isolated solution sets.
Persist the isolated solution sets separately; they stay disjoint. Then reduce
by invariance to additivity of signed counts.


 ## Absolute degree 
