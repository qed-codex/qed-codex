---
{
  "module": "OAI/Yamabe/Fredholm/ContractibleBase.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ContractibleBase.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ContractibleBase.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# More sign local system tools

In particular, any coherent system admits sections over contractible spaces.


### `lim_map_iff`

 A continuous family of isomorphisms also reflects convergence. 

### `Coherent.cont_pathTransport`

 Sections extend along a homotopy of good bases. 

### `Coherent.pathTransport_map`

 Naturality of transport. 

### `Coherent.segmentTransport_map`

 Naturality of transport along segments.

Instantiate with e.g. `f = segmentAt a b`. To avoid dependent casts in the conclusion,
leave `o` universally quantified (e.g. `have e := hd.segmentTransport_map ...`)
and use `rw [mixI_zero,mixI_one] at e` (`simp` unreliable due to dependency).

