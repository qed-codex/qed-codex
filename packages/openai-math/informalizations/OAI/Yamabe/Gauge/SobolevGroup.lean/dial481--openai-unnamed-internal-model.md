---
{
  "module": "OAI/Yamabe/Gauge/SobolevGroup.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/SobolevGroup.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/SobolevGroup.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Sobolev gauge group

A gauge transformation acts trivially on the oriented frame bundle. Its action
on positive spinors is faithful and realizes the gauge group as a subspace
of the Sobolev sections of the endomorphism bundle.


### `SobolevGauge`

 Sobolev gauge predicate on a raw field. 

### `SobolevGaugeGroup`

 The gauge group of a combined structure, with Sobolev regularity.

The geometric constructions require `B.Regular ⊤`, high Sobolev order, compact
base in the class supported by the global Sobolev theory. 

### `matrix`

 The matrix on positive spinors, as a Sobolev section. 
