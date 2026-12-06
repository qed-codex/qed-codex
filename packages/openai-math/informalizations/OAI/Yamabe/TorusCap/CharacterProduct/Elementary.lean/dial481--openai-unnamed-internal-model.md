---
{
  "module": "OAI/Yamabe/TorusCap/CharacterProduct/Elementary.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/Elementary.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/CharacterProduct/Elementary.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Rotation of a lowering-root equation to a product equation

In scalar coordinates at an interior slot, rotate
`z = 0` to `x * y = 0` using the equation `(1-t) z = t conj (κ x y)`.
The cubic stays nonnegative on zeros.



# Swap one edge coordinate


### `swap_eq`

 Criterion matching two points under swap. 


# Propagation on the slot path

Each vertex (slot) carries a degree, as does each edge between consecutive slots.
Suppose the following local rules:
* Slots match incident edges in defined-ness.
* Among a slot and its incident edges, if all but one are known zero then all are zero.

Then defined-ness propagates globally. Also, if all but one slot are known zero, then all
slots are zero. (Same would work on a tree.)


### `Left`

 Zero message from edge to left. 

### `none_at`

 Global defined-ness propagation. 

### `zero_at`

 Global zero message passing. 

### `SameVanishingAndFiniteness`

 Endpoint equivalence used in the slot proof. 
