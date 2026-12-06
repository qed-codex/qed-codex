---
{
  "module": "OAI/Yamabe/TorusCap/Flux/Total.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Total.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Total.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Estimating the total boundary flux

Main comparison argument for the total boundary flux, based on identities
proved in `Functional`. The file `Estimate` will use these results to deduce
the per-sector bounds.


 Low-mode/hard splitting lemmas. 

### `energy_lowMode_split`

 Decomposition when `s` is soft and `d` hard, possibly for a *different* center. 


## Low-mode/hard comparison

Compare two small traces near an axial reference `t`. Use soft/hard splitting
at a *nearby* center `r`. If their hard parts are related by transmission,
the hard quadratic-energy gain dominates the hard cubic change, provided the
soft difference also carries the small (1-h) factor. Thus mere monotonicity
of both energy and cubic on the soft parts suffices to compare total fluxes.

This abstracts both the exterior-test estimate (h=0, second centered
trace 0, `t` varying even through walls) and transmission
(fixed nonresonant reference, h throughout [0,1]).


### `Pairing`

 Hypotheses for total flux comparison. Inputs `w w'` are centered
traces, `p n` their respective allowed hard modes. 

### `compare_near`

 The local comparison lemma. 


## Low-mode coordinates for the cubic

Two cases:
* Axial displacement zero: cubic equals the soft spinor cubic.
* No spinor modes, soft data related by transmission: cubics agree exactly.
  This motivates the asymmetric transmission factors h² and h.


### `transmission_lowMode`

 Cubic cancellation and a bound on the change in low-mode energy under transmission. 


## Estimates on the total flux

For transmission, the local comparison lemma applies directly. Exterior
comparisons are instead made with the reference trace; here we also need
preservation of the soft cubic sign as modes become soft.

