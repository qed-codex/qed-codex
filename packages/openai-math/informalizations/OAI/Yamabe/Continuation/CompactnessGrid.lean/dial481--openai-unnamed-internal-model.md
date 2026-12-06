---
{
  "module": "OAI/Yamabe/Continuation/CompactnessGrid.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/CompactnessGrid.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/CompactnessGrid.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compactness grids

An auxiliary formalism expressing compactness surrogates via ultrafilters.


### `Compactness`

 Sufficient ultrafilter compactness conditions.

* `sep`, `inj`: observations separate solutions.
* `stable`: along any ultrafilter of solutions whose parameter converges,
the slot is eventually constant.
* `compact`: along such an ultrafilter, now with slot fixed throughout,
there is convergence to a solution; either genuine convergence in the slot,
or convergence through observations to a solution in a higher-ranked slot.


### `Compactness.pull`

 Reindexing. 

### `Compactness.split`

 Splitting each slot into an open and a closed part (only required to
cover solutions). 

### `Compactness.extract`

 Consequence for an arbitrary ultrafilter of solutions. 

### `Compactness.embedding`

 Embedding into observation space on each slot. 

 ## Rankings 

### `NegativeCharge`

 Allowable simple charge vectors. 
