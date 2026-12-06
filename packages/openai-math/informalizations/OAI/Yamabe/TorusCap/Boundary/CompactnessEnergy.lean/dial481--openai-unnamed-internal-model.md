---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CompactnessEnergy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessEnergy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CompactnessEnergy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A rapid decay bootstrap on a collar

The ODE on each mode is encoded by `ModeSystem`. We use a boundary
flux sign and a pair of scalar energies on hard modes (`collar_energy`),
plus a Volterra equation for longitudinal modes. With a tame estimate
for the forcing at truncated weights we obtain `rapid_decay`.


### `terminal_energy`

 Energy estimate with cutoff already incorporated (terminal value zero).
Both energies have upper bounds on their derivatives from expanding
`‖u' + Bu‖²` and estimating mixed terms. Control one energy from
the initial end, the other from the terminal end. 

### `collar_energy`

 One-frequency collar energy estimate. We gain 1/2 derivative pointwise. 

### `HalfSystem`

 Properties of one collar mode block. 

### `ModeSystem.refine_decay`

 Weighted estimate improving decay by combining the hard-mode
energy estimate and the Volterra estimate using ellipticity. 

### `bootstrap`

 Elementary self-improvement abstracted out of the exponentially
weighted sup norm estimate. 

### `Decay`

 Uniform decay on a closed time interval. 

### `gain_half`

 Gain half a derivative on any shorter collar given a weighted tame estimate. 

### `rapid_decay`

 Gain all derivatives on shorter collars. 

 ## Pairing collars 

### `FamilyHalf`

 Hypotheses for a family of collar mode equations on one side. 

### `FamilyHalf.rapid_pair`

 Two families where only the total boundary flux has the required sign. 
