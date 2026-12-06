---
{
  "module": "OAI/Yamabe/TorusCap/Flux/BoundaryIntegrals.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/BoundaryIntegrals.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/BoundaryIntegrals.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Boundary fluxes on the hexagonal torus

We track Chern–Simons separately at each node and one scalar boundary term
from the spinor energy identity. Orientation is out of the exterior piece,
so in transmission estimates the cap terms must be subtracted.

Inputs are full traces in the periodic frame; in particular the
Chern–Simons reference is zero throughout this file.


### `chargeD`

 Frame Chern–Simons density without background subtraction,
normalized for the node characteristic form `2⟨F∧F⟩`. 

### `charge`

 Chern–Simons flux. 

### `dirac`

 Nonlinear tangential Dirac operator. 

### `spin`

 Dirac energy flux. 

### `EnergyBoundsAt`

 Flux control with tolerance `η`; `u` exterior, `v` cap. With exterior trace
tests only, use `v = 0`. Also records harmless pointwise spinor bounds. 
