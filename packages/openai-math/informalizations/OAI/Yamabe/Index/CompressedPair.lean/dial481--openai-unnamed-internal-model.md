---
{
  "module": "OAI/Yamabe/Index/CompressedPair.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/CompressedPair.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Index/CompressedPair.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Index of a compressed Fredholm pair

We will restrict a pair by taking invariants of involutions. In our application the
gauge arrow lands in fixed vectors; the gauge-fixing row restricts to the fixed pair,
with its composition with the gauge arrow still Fredholm of index zero.

Suppose we have identified the augmentation up to isomorphism with an operator
`full`. Also suppose that we have split projections on source and target of `full`
intertwining it modulo compacts with an operator `red`.
If the projections correspond under the isomorphism to averaging for the involutions,
then the index of the fixed pair is the index of `red`.


### `near_fixedPair`

 Compact changes of pairs compress to compact changes. 

### `bijective_of_proj`

 Transporting a split projection across an isomorphism identifies the summands. 

### `index_of_square`

 Pull back index across a square that commutes modulo compacts. 

### `fixed_index_transfer`

 Fixed index transfer. The full pair `p` is the model near `actual`; `a` and `b`
identify its augmentation with `full`. The split projections `s` and `t` present the
smaller spaces corresponding to the invariant subspaces. 
