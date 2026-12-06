---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/DegreeComparisonSlice.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/DegreeComparisonSlice.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/DegreeComparisonSlice.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Closed/seam comparison on an abstract trace port

A slice for the boundary action gives a partial gauge fixing on the closed
problem. With a match to the broken problem, get closed-to-broken comparison.


### `Slice`

 Ingredients of a trace slice at the center, with slice condition
`row u = proj (u - center) = 0`. A boundary gauge in the identity component
relating two small-slice points must come from `w.K`.
And at every point in the small slice, the gauge action is transverse
with gauge redundancy precisely `w.K`. The predicate `small` in the application
means "in the slice and sufficiently close to the center in sup norm".
No smallness of derivatives is required. 

 ### The partial gauge fixing 

### `symbol`

 Infinitesimal gauge trace at `u`, projected. 

### `symbol_split`

 Exact sequence from transversality of the trace slice.
The Lie algebra of gauges preserving the boundary condition (fiber product
Lie algebra) injects as the kernel of the symbol. 

### `partialFixing`

 Imposing the slice condition is a partial gauge fixing with symbol given
at the center. The derivative-summand compactness is supplied by compact
variation of the infinitesimal gauge action on traces. 

### `segment`

 At a small-slice point, a path through exact sequences connects the
symbol to the actual derivative on gauge orbits. 

 ### Slice quotient and compactness 

### `lift_gauge`

 A closed gauge connecting points in the small slice must be a gauge even
for the problem with slice condition imposed. 

### `compact`

 On sets of small-slice points, compactness mod closed gauges implies
compactness mod sliced gauges. 

### `isolatedSolutionLocus`

 Lifting island property to a subset of small-slice solutions. 

 ### Comparison 

### `joint`

 Abstract version of `DegreeComparison.joint`: absolute degree comparison and
orientation reflection. 
