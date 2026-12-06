---
{
  "module": "OAI/Yamabe/Clutching/ChernWeil.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/ChernWeil.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/ChernWeil.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Chern–Weil forms and charge

We use the projected bundle with structure group `AdjointGaugeGroup`. Curvature
is an adjoint-valued 2-form. The Euclidean inner product of the
node projections is invariant; pairing curvature with itself gives
a characteristic 4-form. On oriented closed 4-manifolds its integral,
divided by `-8π²`, is the charge component.

`chernSimonsWithin` is the relative Chern–Simons transgression, with all formulas
usable on subdomains.


### `chargePairing`

 Inner product on node projections. 

### `connectionDifference`

 Connection difference, as an adjoint-valued 1-form. 

### `connectionSquare`

 The quadratic term in curvature: `connectionSquare a x (u,v) = [a x u, a x v]`. 

### `chernWeilWithin`

 Node characteristic form. 

### `chernSimonsWithin`

 Relative Chern–Simons form transgressing `chernWeilWithin`. 

### `cornerTransgression`

 Codimension-two primitive for the triangle formula. 

### `charge`

 Charge vector of a gauge-adjoint bundle. Intended on oriented closed
4-manifolds. 
