---
{
  "module": "OAI/Yamabe/Elliptic/Adjoint.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/Adjoint.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/Adjoint.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Existence of formal adjoints

Proof outline.


 ### Flux 

 ### Descent 

### `descend`

 A functional on sections that respects multiplication by functions
(at a point) factors through evaluation in the fiber. No extension or
cutoff needed: the section has a frame expansion that holds *everywhere*. 

 ### Adjoint construction 

 ### Consequences 

 ### L² pairing 

 ### Integration by parts 


# Formal adjoints and integration by parts for first-order operators


### `FirstOrder.adjoint`

 Given metrics, one obtains a formal adjoint. 

### `FirstOrder.exists_adjoint`

 Existence (including metrics) on compact manifolds. 

 ### L² pairing 

### `eq_zero_of_l2Pairing_eq_zero`

 Nondegeneracy against smooth sections. 

 ### Integration by parts 

### `Adjoint.l2Pairing_eq`

 Integration by parts on a closed manifold. 
