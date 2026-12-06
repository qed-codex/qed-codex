---
{
  "module": "OAI/Yamabe/Gauge/ContractibleComplement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ContractibleComplement.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/ContractibleComplement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A contractible complement

To contract an open subset U in a separable Banach space obtained
by deleting finitely many closed subspaces of infinite codimension:

* choose a countably generated dense subspace S;
* choose v outside each bad subspace plus S, by Baire;
* approximate the identity on U by a continuous map into S,
  close enough for a straight-line homotopy in U;
* continue by straight lines to v, which stay in U by choice of v.

Used for configurations with two spinor projections nonvanishing
(as sections).


### `ManyTests`

 Many independent continuous tests vanishing on `K`. 

### `contractible_complement`

 The complement of countably many subspaces, each of infinite
codimension (witnessed by continuous tests), is contractible if it is open. 

### `manyTests_eval`

 Pointwise linear evaluations with arbitrarily localized spikes. 

### `contractible_two_eval`

 Two nonvanishing conditions, tested by evaluations indexed by points of
an infinite space. Each condition separately has arbitrarily localized
witnesses; hence the set where both hold is contractible (assuming open). 
