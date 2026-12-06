---
{
  "module": "OAI/Yamabe/TorusCap/DegreeGluing/Compatibility.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/DegreeGluing/Compatibility.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/DegreeGluing/Compatibility.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Producing the exterior and transmission hypotheses

Fix one sector.
We may complete it by a cap for any of the finitely many labels.
This supplies the analytic background required by ellipticity and
regularity of the boundary problems.
For compactness and freeness, appeal directly to localization.
Boundary gauge groups here are larger than in the compactness
hypotheses: instead of only boundary-identity gauges, we allow the
parallel ones from the connected centralizer. This does not affect
the guard; nor does it weaken freeness, since localization gives
freeness with respect to all gauges on the exterior.

At split transmission the guarded cap piece reduces to the reference.
This last step uses the proximity guarantee of localization at sufficiently
small tolerance, chosen in advance among the fixed finite caps.


### `liftDir`

 A boundary-identity gauge is admissible for any window. 

### `freePull`

 Freeness for the full group implies that for the pullback, if the
window is faithfully embedded. 

### `freeTx`

 In transmission it suffices to have exterior freeness and
boundary-identity freeness on the cap. 

### `Isolated`

 Local isolation at scale ε. 

### `capture`

 Proximity may be modulo boundary-identity gauges. 

### `completed`

 Geometric consequences of completing the sector by one cap. 
