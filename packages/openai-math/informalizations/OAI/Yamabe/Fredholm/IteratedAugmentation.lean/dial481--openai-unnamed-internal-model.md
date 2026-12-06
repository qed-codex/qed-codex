---
{
  "module": "OAI/Yamabe/Fredholm/IteratedAugmentation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/IteratedAugmentation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/IteratedAugmentation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Associativity of finite-column augmentation

Construct a single `ColumnSplitting` from two successive such splittings.
On kernels and cokernels we use the two splittings directly. On parameter spaces,
their sum must be corrected by a shear. This is the correction enforcing:

* that a kernel vector in the twice-augmented problem projects to the right
  first-parameter component;
* and that a cokernel class hit by a second column lifts precisely to the class
  specified in the original cokernel, not just modulo classes hit by first columns.

This construction gives `augment_assoc` after accounting for the sign when permuting parameters.
We deduce `augment_swap`, interchanging two batches of columns.


 ### Splittings 

### `up`

 Upper triangular block isomorphism, specifying the upper right entry directly. 

 ### Signs 

### `augment_assoc`

 Adding two batches of columns successively agrees with adding the combined batch. 

 ### Swapping columns 

### `swapColumns`

 Swap two column parameters. 

### `augment_swap`

 Swapping columns incurs the Koszul sign on their dimensions. 
