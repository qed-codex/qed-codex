---
{
  "module": "OAI/Yamabe/Cohomology/CoverInduction.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CoverInduction.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CoverInduction.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Open cover induction
A Mayer–Vietoris induction principle for properties stable under directed unions.


### `CoverInduction`


A property of open subsets that extends to the empty set and along binary unions
(given the property also on the intersection) and arbitrary directed unions.


### `cover`

 Extend from an intersection-stable family of good opens to any union thereof. 

### `preserves_sSup`

 Supremum preservation from bottom, binary sup and directed sup checks. 


## Cosheaf high vanishing

High-degree acyclicity for a cosheaf complex propagates from an
intersection-stable collection of opens by Mayer–Vietoris.


### `Exact`

 Exactness at degree n. 

### `VanishesAbove`

 Exactness in all degrees higher than d. 

### `high_mvStable`

 High-degree vanishing on an intersection-stable basis extends to all opens. 

### `cycles`

 Subspace of cycles in degree n. 

### `topCycles`

 If the next degree is exact over every open set, cycles also form a cosheaf. 
