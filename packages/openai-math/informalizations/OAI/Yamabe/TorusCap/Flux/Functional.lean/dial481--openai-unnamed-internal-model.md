---
{
  "module": "OAI/Yamabe/TorusCap/Flux/Functional.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Functional.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Functional.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Identities for the total boundary flux

* Recentering around the axial reference displays the total flux as the
  sum of Hessian energy and the cubic on *centered* fields.
* On parallel modes the cubic is point-independent with parallel gradient.

With these inputs the main estimates will follow from soft finite-dimensional
analysis together with spectral information on the hard energy.



## Total boundary flux and its nonlinear term

The reweighting argument lets us work with a single total flux. Its nonlinear
part is purely cubic with no derivatives. We realize this cubic as a
trilinear form on tangential fields.


### `nonlin`

 Quadratic term of tangential Dirac. 

 Recenter identity via expansion and integration by parts. 

### `recenter`

 Total flux in centered coordinates. 

 Parallel behavior via gauge equivariance. 
