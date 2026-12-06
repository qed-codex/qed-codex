---
{
  "module": "OAI/Yamabe/TorusCap/Marking/LabelCore.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/LabelCore.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/LabelCore.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Separation of lifted core conjugacy classes, windows, permitted shifts.


 ## Sp(1) averaging lemma 

### `avg`

 Sum to average a would-be intertwiner (starting with 1). 

### `sp_close_isConj`

 Equal powers and close imply conjugate in Sp(1). 

 ## Metric group lemmas 

### `Near`

 Conjugacy classes within `r`. 

### `eq_of_close_and_map`

 Small distance and projecting equal implies equal, uniformly for
homomorphisms with identity isolated in kernel. 

### `exists_buffer`

 On a compact space, an open containing a fiber contains all nearby fibers. 

 ## Separation 

### `central`

 Lifts of central elements are central. 

### `separationRadius_spec`

 The chosen separation radius works. For nearby lifts satisfying the
core condition, second coordinates are equal by uniform local injectivity.
First coordinates have powers equal by the same argument; hence they are
conjugate by the averaging lemma on Sp(1), together with equality of their
last (ℝ) coordinates. 

### `near_unique`

 Two sep-close classes to the same point must coincide. 

 ## Torus angles and permits 

### `permits_cases`

 A permitted shift has trivial second component. Its first component has
zero last coordinate, so kernel analysis reduces to the B,C sign. 

### `permits_new`

 In the p=3 case the B,C sign is also excluded: take cubes, which are central. 

 ## Deck shifts of a marked class 

### `near_shift_limit`

 Given `x` in the lifted window, the predicate that it is near a given
(deck-shifted) base class is locally constant, uniformly in the deck shift.
If along an ultrafilter converging to `x` we have chosen at each point such
a nearby shift, this shift is eventually constant (only finitely many
ambiguities from permitted shifts). 
