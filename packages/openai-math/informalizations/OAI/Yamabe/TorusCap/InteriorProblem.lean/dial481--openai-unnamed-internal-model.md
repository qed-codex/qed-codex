---
{
  "module": "OAI/Yamabe/TorusCap/InteriorProblem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/InteriorProblem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/InteriorProblem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Gauge groups act on interior fields and boundary traces. The boundary subgroup specifies
admissible gauge traces, and the boundary target carries the representation used for the boundary
equation.



Middle layer for the relative count. Boundary-value problems are treated as
affine gauge-Fredholm problems. We separate interior data (field, gauge,
equation and trace spaces) from boundary conditions (trace row and subgroup
specifying allowed gauge trace).


### `BoundaryAction`

 Boundary: affine action of boundary gauge group on trace space. 

### `InteriorProblem`

 Interior problem: (affine) action of gauge group on configuration (and
representation on target), equation, and trace maps. 

### `BoundarySubgroup`

 Compact Lie group specifying allowed gauge traces (injectivity not needed here). 

### `BoundaryTarget`

 Target data for boundary condition. 

### `InteriorProblem.IsEquivariantProblem`

 Good interior in the sense of the gauge theory. No ellipticity,
compactness of solutions, nor analytic/geometric conditions. 

### `InteriorProblem.equationWithTrace`

 Equation with boundary condition appended. 
