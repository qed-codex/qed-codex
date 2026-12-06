---
{
  "module": "OAI/Yamabe/TorusCap/Marking/MarkedCount.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/MarkedCount.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/MarkedCount.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Proof of the closed-cut count comparison.
The main argument is in namespace `MarkedSolution` (the data at one sector fit).


 ## Radius choice

On the fixed cap, choose the tolerances so the near-reference condition
ensures the marking and (for sliced points) slice smallness.


 ## Disk bundle gauges 

### `component_dG`

 Nullity criterion for the disk bundle gauge component. 

### `trace_dG`

 Trace component criterion. 

### `mark_act`

 Invariance under null gauges (in particular Dirichlet gauges). 

 ## Passing to open subgroups 

 ## Specialize at a sector fit 

### `MarkedSolution`

 Package all data at which the comparison is made.

`e` exterior sector; `p` slope; `t` label; `B`, `v` closed bundle and marking;
`u`, `fr` exterior identification and seam framing, witnessing the fit.


 ### Torus cap restriction and gauges 

### `compress`

 Every class of gauges on the closed cut problem contains a representative
trivial on the cap.

Indeed the restriction is null, hence lies in the identity component;
restriction has surjective derivative, hence we can lift the desired component move.


### `trace_sub`

 Trace on the whole detects the cut (since it detects nullity on the cap). 

 ### Into the transmission guard

By definition of the Sobolev island we can apply an allowed gauge to reach a
smooth marked solution. Capture then moves it into the trace slice and both
guards by a gauge in the identity component — in particular, also allowed.


 ### Back into the closed island

For a Sobolev solution it's enough that it directly passes the marking:
this is invariant under allowed gauges, and one can always reach a smooth
representative.

If the solution splits into a guarded transmission solution, ExteriorConditions gives
the near-reference condition. Thus its cap restriction passes the marking
after a Dirichlet gauge, hence actually passes without gauging (HolonomyBounds.mark_near).
We also get slice smallness here.


 ### Comparison 

### `markedCount_eq_transmissionDegree`

 For sufficiently small radii, the marked closed count equals the transmission
degree and the transmission problem satisfies the orientation reflection test. 
