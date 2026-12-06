---
{
  "module": "OAI/Yamabe/TorusCap/ChamberDegree/ExteriorBasic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/ExteriorBasic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/ExteriorBasic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Relative-degree tests on an abstract exterior

See also Flag for tests with Borel reduction.


### `ExteriorData`

 Interior problem problem with a guard (isolating open set), depending on axial label. 

### `Admitted`

 Envelope of exterior solutions admitted by a test. 

### `DegreeHypotheses`

 Exterior hypotheses in the relative-degree identities.

The compactness and freeness assumption is only on `Supported` traces, not
on general loose solutions or on the whole open set. Gauge group for freeness
may include all parallel boundary gauges in the connected centralizer;
compactness modulo gauges is required even with only diagonal boundary gauges
(which make sense for all axial labels simultaneously).


### `weakDegree`

 Relative (absolute) count with the weak row, defined if index zero and orientable.
Used only at labels t without matter resonance (otherwise the zeros need not
form a compact island). 
