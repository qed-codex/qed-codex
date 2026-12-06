---
{
  "module": "OAI/Yamabe/Continuation/StratumRemoval.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumRemoval.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StratumRemoval.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Removing a regular stratum by stabilization

Main theorem `InductionData.remove_stratum`. Given a compactly supported cocycle *a* on a non-top
regular stratum *M* at an admissible stage, choose a move making the Gysin image
of *a* vanish in compactly supported cohomology of the enlarged regular stratum
*M'*. Here the cocycle is of the degree equal to the number of parameters.
The theorem is stated flexibly with the Gysin image represented as the cup of
any suitable extension with the pullback of the Thom cocycle of the new parameter
origin (the extension can be chosen **after** choosing the move).

In the nontrivial case (warm stratum, grade *n* nonnegative), choose the move by
dualizing *a* (pair via trace), then transporting the dual class first to a compact
neighborhood of the support and then to the configuration space *Z*. There
degree *n* cohomology vanishes, and already on some compact subset *L* of *Z*
this dual class dies (`detect`). Choose a move lifting *L* to *M'* compatibly.
Then the original dual class transported from *M* to *M'* also dies. But this is
the class dual to the Gysin image we're interested in, by trace compatibility.
By nondegeneracy of the trace pairing the Gysin image vanishes.

This duality argument is implemented directly at cochain level, using
Alexander-Spanier cochains throughout (no need for comparison to homology).


### `pair`

 Cup then trace, factored through a compactum. 

### `select`

 Choose a compactum to lift so all the pairings will vanish. 

### `iMap`

 Insertion of the old stage, as continuous map on regular strata. 

### `fMap`

 Added parameters, as continuous map on a regular stratum. 

### `InductionData.remove_stratum`

 Stabilize so the Gysin image of `a` (formed using any suitable extension `b`)
will be exact in compactly supported cohomology. 
