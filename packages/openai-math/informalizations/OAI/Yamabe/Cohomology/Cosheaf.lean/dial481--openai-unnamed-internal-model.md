---
{
  "module": "OAI/Yamabe/Cohomology/Cosheaf.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/Cosheaf.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/Cosheaf.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Functional gluing over an open-indexed family of subspaces

We consider systems of subspaces indexed by opens and preserving joins and binary meets.
These express how a global vector space is assembled by spanning from local vector spaces.
They have a useful dual gluing operation: compatible linear functionals on the local subspaces
are induced by one linear functional on the global space.


### `SupportCosheaf`

 A system of subspaces indexed by open sets, preserving joins and binary meets. 

### `ext_on`

 Uniqueness on spans. 

### `exists_limit`

 A linear "limit" giving the eventual value on eventually constant nets. 

### `glue`

 Gluing. Compatible functionals on a family of opens are induced by one global functional. 
