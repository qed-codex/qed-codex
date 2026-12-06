---
{
  "module": "OAI/Yamabe/Continuation/PuncturedGauges.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PuncturedGauges.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PuncturedGauges.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Evaluation in punctured coordinates, for associated vector bundles. 

### `rotate_fixed`

 Even discontinuously chosen changes of coordinates preserve
continuity at a parameter where the value is fixed by the entire
compact group. 

### `observe`

 Evaluation of an H-field in an arbitrary trivialization. 

### `observe_cont`

 Joint continuity of evaluation in punctured coordinates, also at
the puncture provided the particular field's value there is fixed
by the whole structure group. 


Apply the puncture argument to the actual Sobolev gauge group. `SpinGaugeGroup`
acts on our fields; gauges take values in the vertical subgroup
`GaugeGroup`. `SpinGaugeGroup.vert` recovers the GaugeGroup element from a SpinGaugeGroup element in
that subgroup.


### `changeRep`

 Representation on endomorphisms by conjugation. 

### `gauge_model`

 After evaluating a Sobolev gauge at one point, the kernel has
the homotopy type of the based mapping space, by an actual continuous
group homomorphism. 
