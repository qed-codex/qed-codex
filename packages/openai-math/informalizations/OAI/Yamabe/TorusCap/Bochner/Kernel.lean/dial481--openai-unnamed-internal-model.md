---
{
  "module": "OAI/Yamabe/TorusCap/Bochner/Kernel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Bochner/Kernel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Bochner/Kernel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Cigar kernels

We identify the boundary flux by using the cylinder decomposition,
for primal and dual simultaneously. This lets us plug into the Bochner
lemma. The remaining parallel values are eliminated by the intertwining
of world and collar frames.


### `slice_eq`

 Torus derivative in a fixed-time slice. 

### `flux`

 Integration-by-parts sign needed for the Bochner argument. We
also record that if the bulk solution is parallel then its trace is
in the kernel of B. 


# Symbols and boundary injectivity


### `ker_left`

 Massive kernel on the exterior vanishes, provided primal
and dual boundary traces are L²-orthogonal. 

### `capKer_packConfiguration`

 Cigar primal kernel vanishing. 

### `capKer_packEquation`

 Cigar dual kernel vanishing. 
