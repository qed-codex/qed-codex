---
{
  "module": "OAI/Yamabe/Continuation/EnergyAccounting.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EnergyAccounting.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/EnergyAccounting.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Mass accounting for compactness

An abstract lemma for tracking charges when two energy densities
converge away from a null set and one is uniformly bounded.


### `EnergyProfile`

 Real charge vector and two energy densities for each component. 

### `density`

 Shifted difference density; if `plus ≤ C` this dominates `minus`. 

### `energy`

 Total minus mass in a region. 

### `Quantized`

 Quantized profile. `A` is a (positive) normalizing constant. 

### `Quantized.balance`

 Conservation identity written on an open set via its complement. 

### `energy_bdd`

 Uniform mass bound from the uniform plus bound and nonpositive charges,
assuming convergence of total volumes. 

### `charge_limit`

 Charge upper bound in the limit, and no minus concentration in case
of equality. It suffices to have convergence of the shifted difference
masses on compact sets away from the volume-null set `D`. 
