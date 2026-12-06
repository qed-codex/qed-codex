---
{
  "module": "OAI/Yamabe/Continuation/LayerComparison.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerComparison.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/LayerComparison.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Comparison along a path

Stabilize the equations by adding perturbation parameters. The relative lifting
lemma applies on each stratum. Induction then proves the trace vanishing needed
to compare the endpoint counts.


### `exists_convex_patch`

 At a free point, arbitrarily small convex slices map homeomorphically onto
open subsets of the orbit space. 

### `slc`

 Strong local contractibility on the free locus. 

### `lift`

 Lifting a compactum of the configuration space into a stabilization,
relative to all solutions in that layer over the compactum. 

### `stabilize`

 A compact set in one stratum can thus be made regular in a larger stage. 

### `initial`

 Applying stabilization just once yields an initial stage suitable for
reading the degree: every solution at parameter zero regular. 

### `inductionData`

 Assemble all the states of our stack.
States eligible to play are those coming from some oriented stage;
moves chosen by extending stages. 

### `Comparison.count_eq_zero`

 The middle-layer path comparison theorem, in a form designed for a
comparison from the calibrated endpoint to an ordinary-equations
endpoint which would have empty moduli in every relevant stratum.

Any good stack as in `Comparison` with the second endpoint empty
has vanishing calibrated count at the first endpoint. 
